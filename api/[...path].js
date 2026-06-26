import { initializePayment, runSandboxPayment } from '../backend/src/payments.js';
import { buildReservationTicket, sendTicketNotification } from '../backend/src/tickets.js';

const accommodations = [
  {
    id: 1,
    slug: 'studio-premium',
    name: 'Studio Premium Martha',
    category: 'Studio',
    short_description: 'Un cocon moderne pour séjour professionnel ou court passage à Yaoundé.',
    description: 'Studio lumineux avec cuisine équipée, espace nuit confortable, WiFi haut débit, Smart TV et service de sécurité 24h/7j.',
    nightly_price: 25000,
    max_guests: 2,
    bedrooms: 1,
    amenities: ['WiFi haut débit', 'Smart TV / Netflix', 'Climatisation', 'Cuisine équipée', 'Parking sécurisé'],
    images: ['/images/img/chambre.jpg', '/images/img/lit-2-places.jpg', '/images/martha-square/studio-miko-chambre1.jpg'],
  },
  {
    id: 2,
    slug: 'appartement-1-chambre',
    name: 'Appartement Exécutif 1 Chambre',
    category: 'Appartement 1 chambre',
    short_description: 'Plus d’espace, plus d’intimité, avec le standing d’une résidence hôtelière.',
    description: 'Appartement meublé avec salon, chambre séparée, cuisine fonctionnelle et équipements premium.',
    nightly_price: 40000,
    max_guests: 3,
    bedrooms: 1,
    amenities: ['Salon privé', 'WiFi haut débit', 'Smart TV / Netflix', 'Climatisation', 'Blanchisserie sur demande'],
    images: ['/images/img/salon1.jpg', '/images/img/cuisine.jpg', '/images/img/salle-a-manger.jpg'],
  },
  {
    id: 3,
    slug: 'appartement-2-chambres',
    name: 'Appartement Familial 2 Chambres',
    category: 'Appartement 2 chambres',
    short_description: 'Un espace confortable et sécurisé pour familles, équipes et diaspora.',
    description: 'Appartement spacieux avec deux chambres, salon, cuisine équipée, parking sécurisé et assistance disponible.',
    nightly_price: 60000,
    max_guests: 5,
    bedrooms: 2,
    amenities: ['2 chambres', 'Salon familial', 'WiFi haut débit', 'Cuisine équipée', 'Parking sécurisé', 'Sécurité 24h/7j'],
    images: ['/images/img/salon2.jpg', '/images/img/chambre-2.jpg', '/images/img/vue-appartement.jpg'],
  },
];

const memory = globalThis.__marthaDemoStore || { reservations: [], nextId: 1 };
globalThis.__marthaDemoStore = memory;

function json(res, status, body) {
  res.status(status).setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve) => {
    if (req.body) return resolve(req.body);
    let raw = '';
    req.on('data', (chunk) => { raw += chunk; });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        resolve({});
      }
    });
  });
}

function nightsBetween(checkIn, checkOut) {
  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  return Math.max(1, Math.round((end - start) / 86400000));
}

function isAvailable(accommodationId, checkIn, checkOut) {
  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  return !memory.reservations.some((reservation) => (
    reservation.accommodation_id === accommodationId
    && ['confirmed', 'paid'].includes(reservation.status)
    && new Date(reservation.check_in) < end
    && new Date(reservation.check_out) > start
  ));
}

function getPath(req) {
  const url = new URL(req.url, 'https://martha-demo.local');
  return url.pathname.replace(/^\/api\/?/, '');
}

export default async function handler(req, res) {
  const url = new URL(req.url, 'https://martha-demo.local');
  const path = getPath(req);

  if (req.method === 'GET' && path === 'health') {
    return json(res, 200, { ok: true, service: 'martha-residence-vercel-api', mode: 'demo' });
  }

  if (req.method === 'GET' && path === 'accommodations') {
    return json(res, 200, accommodations);
  }

  if (req.method === 'GET' && path.startsWith('accommodations/')) {
    const slug = decodeURIComponent(path.split('/')[1] || '');
    const accommodation = accommodations.find((item) => item.slug === slug);
    return accommodation
      ? json(res, 200, accommodation)
      : json(res, 404, { message: 'Hébergement introuvable' });
  }

  if (req.method === 'GET' && path === 'availability') {
    const checkIn = url.searchParams.get('checkIn');
    const checkOut = url.searchParams.get('checkOut');
    const accommodationId = Number(url.searchParams.get('accommodationId') || 0);
    if (!checkIn || !checkOut) return json(res, 400, { message: 'Dates requises' });
    const rows = accommodations
      .filter((item) => !accommodationId || item.id === accommodationId)
      .map((item) => ({
        ...item,
        available: isAvailable(item.id, checkIn, checkOut),
        nights: nightsBetween(checkIn, checkOut),
        estimatedTotal: item.nightly_price * nightsBetween(checkIn, checkOut),
      }));
    return json(res, 200, rows);
  }

  if (req.method === 'POST' && path === 'reservations') {
    const data = await readBody(req);
    const accommodation = accommodations.find((item) => item.id === Number(data.accommodationId));
    if (!accommodation) return json(res, 404, { message: 'Hébergement introuvable' });
    if (!isAvailable(accommodation.id, data.checkIn, data.checkOut)) {
      return json(res, 409, { message: 'Ces dates ne sont plus disponibles.' });
    }

    const optionTotal = (data.options?.airportShuttle ? 15000 : 0) + (data.options?.laundry ? 5000 : 0);
    const total = accommodation.nightly_price * nightsBetween(data.checkIn, data.checkOut) + optionTotal;
    const reservation = {
      id: memory.nextId++,
      accommodation_id: accommodation.id,
      check_in: `${data.checkIn}T00:00:00.000Z`,
      check_out: `${data.checkOut}T00:00:00.000Z`,
      guests: Number(data.guests || 1),
      first_name: data.firstName,
      last_name: data.lastName,
      email: data.email,
      whatsapp: data.whatsapp,
      arrival_time: data.arrivalTime,
      origin: data.origin,
      comment: data.comment,
      options: data.options || {},
      payment_method: data.paymentMethod,
      payment_status: 'pending',
      total_amount: total,
      status: 'confirmed',
      created_at: new Date().toISOString(),
    };
    memory.reservations.push(reservation);

    const payment = initializePayment({
      reservationId: reservation.id,
      amount: total,
      method: data.paymentMethod,
      customer: { email: data.email, whatsapp: data.whatsapp },
      paymentDetails: data.paymentDetails || {},
    });
    const ticket = buildReservationTicket({ reservation, accommodation, payment });
    const notification = sendTicketNotification({
      channel: data.ticketDelivery || 'email',
      ticket,
      reservation,
    });

    return json(res, 201, {
      reservation,
      payment,
      ticket,
      notification,
      confirmation: {
        email: data.email,
        whatsapp: data.whatsapp,
        ticket: `/api/reservations/${reservation.id}/ticket`,
        endpoint: notification.endpoint,
      },
    });
  }

  if (req.method === 'POST' && path.startsWith('payments/test/')) {
    const body = await readBody(req);
    const [, , provider, method] = path.split('/');
    return json(res, 200, runSandboxPayment({
      provider,
      method,
      reservationId: body.reservationId,
      amount: body.amount,
      customer: body.customer,
      paymentDetails: body.paymentDetails || {},
    }));
  }

  if (req.method === 'POST' && path.startsWith('notifications/test/')) {
    const body = await readBody(req);
    const channel = path.split('/')[2] || 'email';
    return json(res, 200, {
      ok: true,
      mode: 'sandbox',
      channel,
      endpoint: `/api/notifications/test/${channel}`,
      queuedAt: new Date().toISOString(),
      payload: body,
    });
  }

  if (req.method === 'GET' && /^reservations\/\d+\/ticket$/.test(path)) {
    const id = Number(path.split('/')[1]);
    const reservation = memory.reservations.find((item) => item.id === id);
    if (!reservation) {
      res.status(404).send('Ticket introuvable ou session de démonstration expirée.');
      return;
    }
    const accommodation = accommodations.find((item) => item.id === reservation.accommodation_id);
    const payment = initializePayment({
      reservationId: reservation.id,
      amount: reservation.total_amount,
      method: reservation.payment_method,
      customer: { email: reservation.email, whatsapp: reservation.whatsapp },
    });
    const ticket = buildReservationTicket({ reservation, accommodation, payment });
    res.status(200).setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end(ticket.html);
    return;
  }

  return json(res, 404, { message: 'Endpoint introuvable', path });
}
