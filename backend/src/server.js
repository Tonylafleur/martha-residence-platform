import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { createEvents } from 'ics';
import { z } from 'zod';
import { query } from './db.js';
import { initializePayment, runSandboxPayment } from './payments.js';
import { buildReservationTicket, sendTicketNotification } from './tickets.js';

const app = express();
const port = process.env.PORT || 4000;

app.use(helmet());
app.use(cors({ origin: true }));
app.use(express.json({ limit: '1mb' }));

const reservationSchema = z.object({
  accommodationId: z.number().int().positive(),
  checkIn: z.string().min(10),
  checkOut: z.string().min(10),
  guests: z.number().int().positive(),
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  whatsapp: z.string().min(8),
  arrivalTime: z.string().optional(),
  origin: z.string().optional(),
  comment: z.string().optional(),
  options: z.object({
    airportShuttle: z.boolean().default(false),
    laundry: z.boolean().default(false),
    specialRequest: z.string().optional(),
  }).default({}),
  paymentMethod: z.enum(['on_arrival', 'mtn_momo', 'orange_money', 'card']),
  paymentDetails: z.object({}).passthrough().default({}),
  ticketDelivery: z.enum(['email', 'whatsapp', 'both']).default('email'),
});

function nightsBetween(checkIn, checkOut) {
  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  return Math.max(1, Math.round((end - start) / 86400000));
}

async function isAvailable(accommodationId, checkIn, checkOut) {
  const existing = await query(
    `SELECT id FROM reservations
     WHERE accommodation_id = $1
       AND status IN ('confirmed', 'paid')
       AND daterange(check_in, check_out, '[)') && daterange($2::date, $3::date, '[)')
     LIMIT 1`,
    [accommodationId, checkIn, checkOut],
  );
  return existing.rowCount === 0;
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'martha-residence-api' });
});

app.get('/api/accommodations', async (_req, res, next) => {
  try {
    const result = await query('SELECT * FROM accommodations ORDER BY nightly_price ASC');
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

app.get('/api/accommodations/:slug', async (req, res, next) => {
  try {
    const result = await query('SELECT * FROM accommodations WHERE slug = $1', [req.params.slug]);
    if (!result.rowCount) return res.status(404).json({ message: 'Hebergement introuvable' });
    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

app.get('/api/availability', async (req, res, next) => {
  try {
    const { checkIn, checkOut, accommodationId } = req.query;
    if (!checkIn || !checkOut) return res.status(400).json({ message: 'Dates requises' });
    const rows = await query('SELECT * FROM accommodations ORDER BY nightly_price ASC');
    const availability = [];
    for (const accommodation of rows.rows) {
      if (accommodationId && Number(accommodationId) !== accommodation.id) continue;
      availability.push({
        ...accommodation,
        available: await isAvailable(accommodation.id, checkIn, checkOut),
        nights: nightsBetween(checkIn, checkOut),
        estimatedTotal: accommodation.nightly_price * nightsBetween(checkIn, checkOut),
      });
    }
    res.json(availability);
  } catch (error) {
    next(error);
  }
});

app.post('/api/reservations', async (req, res, next) => {
  try {
    const data = reservationSchema.parse(req.body);
    const accommodation = await query('SELECT * FROM accommodations WHERE id = $1', [data.accommodationId]);
    if (!accommodation.rowCount) return res.status(404).json({ message: 'Hebergement introuvable' });
    if (!(await isAvailable(data.accommodationId, data.checkIn, data.checkOut))) {
      return res.status(409).json({ message: 'Ces dates ne sont plus disponibles.' });
    }

    const optionTotal = (data.options.airportShuttle ? 15000 : 0) + (data.options.laundry ? 5000 : 0);
    const total = accommodation.rows[0].nightly_price * nightsBetween(data.checkIn, data.checkOut) + optionTotal;
    const result = await query(
      `INSERT INTO reservations
       (accommodation_id, check_in, check_out, guests, first_name, last_name, email, whatsapp, arrival_time, origin, comment, options, payment_method, total_amount)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
       RETURNING *`,
      [data.accommodationId, data.checkIn, data.checkOut, data.guests, data.firstName, data.lastName, data.email, data.whatsapp, data.arrivalTime, data.origin, data.comment, data.options, data.paymentMethod, total],
    );

    const payment = initializePayment({
      reservationId: result.rows[0].id,
      amount: total,
      method: data.paymentMethod,
      customer: { email: data.email, whatsapp: data.whatsapp },
      paymentDetails: data.paymentDetails,
    });
    const ticket = buildReservationTicket({
      reservation: result.rows[0],
      accommodation: accommodation.rows[0],
      payment,
    });
    const notification = sendTicketNotification({
      channel: data.ticketDelivery,
      ticket,
      reservation: result.rows[0],
    });

    res.status(201).json({
      reservation: result.rows[0],
      payment,
      ticket,
      notification,
      confirmation: {
        email: data.email,
        whatsapp: data.whatsapp,
        ticket: `/api/reservations/${result.rows[0].id}/ticket`,
        endpoint: notification.endpoint,
      },
    });
  } catch (error) {
    next(error);
  }
});

app.post('/api/payments/test/:provider/:method', (req, res) => {
  const result = runSandboxPayment({
    provider: req.params.provider,
    method: req.params.method,
    reservationId: req.body?.reservationId,
    amount: req.body?.amount,
    customer: req.body?.customer,
    paymentDetails: req.body?.paymentDetails,
  });
  res.json(result);
});

function sandboxNotification(channel, req, res) {
  res.json({
    ok: true,
    mode: 'sandbox',
    channel,
    endpoint: `/api/notifications/test/${channel}`,
    queuedAt: new Date().toISOString(),
    payload: req.body,
  });
}

app.post('/api/notifications/test/email', (req, res) => sandboxNotification('email', req, res));
app.post('/api/notifications/test/whatsapp', (req, res) => sandboxNotification('whatsapp', req, res));
app.post('/api/notifications/test/both', (req, res) => sandboxNotification('both', req, res));

app.get('/api/reservations/:id/ticket', async (req, res, next) => {
  try {
    const result = await query(
      `SELECT reservations.*, accommodations.name, accommodations.nightly_price
       FROM reservations
       JOIN accommodations ON accommodations.id = reservations.accommodation_id
       WHERE reservations.id = $1`,
      [req.params.id],
    );
    if (!result.rowCount) return res.status(404).send('Ticket introuvable');
    const row = result.rows[0];
    const ticket = buildReservationTicket({
      reservation: row,
      accommodation: { name: row.name, nightly_price: row.nightly_price },
      payment: initializePayment({
        reservationId: row.id,
        amount: row.total_amount,
        method: row.payment_method,
        customer: { email: row.email, whatsapp: row.whatsapp },
      }),
    });
    res.type('html').send(ticket.html);
  } catch (error) {
    next(error);
  }
});

app.get('/api/ical/:slug.ics', async (req, res, next) => {
  try {
    const accommodation = await query('SELECT id, name FROM accommodations WHERE slug = $1', [req.params.slug]);
    if (!accommodation.rowCount) return res.status(404).send('Not found');
    const reservations = await query('SELECT * FROM reservations WHERE accommodation_id = $1', [accommodation.rows[0].id]);
    const events = reservations.rows.map((reservation) => ({
      title: `Reserve - ${accommodation.rows[0].name}`,
      start: reservation.check_in.toISOString().slice(0, 10).split('-').map(Number),
      end: reservation.check_out.toISOString().slice(0, 10).split('-').map(Number),
      description: `Reservation #${reservation.id}`,
    }));
    createEvents(events, (error, value) => {
      if (error) return next(error);
      res.type('text/calendar').send(value);
    });
  } catch (error) {
    next(error);
  }
});

app.use((error, _req, res, _next) => {
  const status = error.name === 'ZodError' ? 422 : 500;
  res.status(status).json({ message: error.message, issues: error.issues });
});

app.listen(port, () => {
  console.log(`Martha Residence API listening on ${port}`);
});
