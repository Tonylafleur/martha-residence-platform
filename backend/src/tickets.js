const brand = {
  name: 'Résidence Martha',
  location: 'Borne 15 Mbalngon-Haute Tension, Yaoundé',
  phone: '(+237) 656 56 33 06',
  color: '#1B3B2B',
  gold: '#D4AF37',
};

function formatDate(value) {
  return new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium' }).format(new Date(value));
}

function formatPrice(value) {
  return `${new Intl.NumberFormat('fr-FR').format(value)} FCFA`;
}

export function buildReservationTicket({ reservation, accommodation, payment }) {
  const nights = Math.max(1, Math.round((new Date(reservation.check_out) - new Date(reservation.check_in)) / 86400000));
  const optionTotal = (reservation.options?.airportShuttle ? 15000 : 0) + (reservation.options?.laundry ? 5000 : 0);
  const stayTotal = accommodation.nightly_price * nights;
  const guestName = `${reservation.first_name} ${reservation.last_name}`;
  const reference = `MAR-${String(reservation.id).padStart(5, '0')}`;

  const text = [
    `${brand.name} - Ticket de réservation ${reference}`,
    `Client: ${guestName}`,
    `Hébergement: ${accommodation.name}`,
    `Arrivée: ${formatDate(reservation.check_in)} | Départ: ${formatDate(reservation.check_out)}`,
    `Nuitées: ${nights} | Voyageurs: ${reservation.guests}`,
    `Séjour: ${formatPrice(stayTotal)} | Options: ${formatPrice(optionTotal)} | Total: ${formatPrice(reservation.total_amount)}`,
    `Paiement: ${payment.provider} (${payment.status})`,
    `Contact: ${reservation.email} / ${reservation.whatsapp}`,
  ].join('\n');

  const html = `
  <article style="max-width:720px;margin:0 auto;background:#FDFBF7;border:1px solid rgba(27,59,43,.12);border-radius:18px;overflow:hidden;font-family:Inter,Arial,sans-serif;color:#18211B">
    <header style="background:${brand.color};color:white;padding:28px;display:flex;gap:16px;align-items:center">
      <div style="width:56px;height:56px;border-radius:16px;background:white;color:${brand.color};display:flex;align-items:center;justify-content:center;font-family:Georgia,serif;font-size:34px;font-weight:700">M</div>
      <div>
        <div style="font-size:26px;font-family:Georgia,serif;font-weight:700">${brand.name}</div>
        <div style="color:rgba(255,255,255,.72);font-size:14px">${brand.location}</div>
      </div>
    </header>
    <section style="padding:26px">
      <p style="margin:0 0 8px;color:${brand.gold};font-weight:800;letter-spacing:.16em;text-transform:uppercase;font-size:12px">Ticket de réservation</p>
      <h1 style="margin:0 0 18px;color:${brand.color};font-family:Georgia,serif;font-size:34px">Référence ${reference}</h1>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:18px">
        <div style="background:white;border-radius:14px;padding:16px"><strong>Client</strong><br>${guestName}<br>${reservation.email}<br>${reservation.whatsapp}</div>
        <div style="background:white;border-radius:14px;padding:16px"><strong>Hébergement</strong><br>${accommodation.name}<br>${reservation.guests} voyageur(s)</div>
        <div style="background:white;border-radius:14px;padding:16px"><strong>Arrivée</strong><br>${formatDate(reservation.check_in)}</div>
        <div style="background:white;border-radius:14px;padding:16px"><strong>Départ</strong><br>${formatDate(reservation.check_out)}</div>
      </div>
      <div style="background:white;border-radius:14px;padding:18px;margin-bottom:18px">
        <div style="display:flex;justify-content:space-between;margin-bottom:10px"><span>${formatPrice(accommodation.nightly_price)} x ${nights} nuitée(s)</span><strong>${formatPrice(stayTotal)}</strong></div>
        <div style="display:flex;justify-content:space-between;margin-bottom:10px"><span>Options</span><strong>${formatPrice(optionTotal)}</strong></div>
        <div style="display:flex;justify-content:space-between;border-top:1px solid rgba(27,59,43,.12);padding-top:12px;font-size:20px;color:${brand.color}"><span>Total</span><strong>${formatPrice(reservation.total_amount)}</strong></div>
      </div>
      <div style="background:${brand.color};color:white;border-radius:14px;padding:18px">
        <strong>Garantie & paiement</strong><br>
        ${payment.provider} - ${payment.status}<br>
        <span style="color:rgba(255,255,255,.72)">Ce ticket confirme la prise en compte de votre demande. L'équipe Martha vous contactera pour finaliser les détails si nécessaire.</span>
      </div>
    </section>
    <footer style="padding:18px 26px;background:white;color:#5F6B63;font-size:13px">${brand.phone} - ${brand.location}</footer>
  </article>`;

  return { reference, text, html };
}

export function sendTicketNotification({ channel, ticket, reservation }) {
  const endpoints = {
    email: '/api/notifications/test/email',
    whatsapp: '/api/notifications/test/whatsapp',
    both: '/api/notifications/test/both',
  };

  return {
    ok: true,
    mode: 'sandbox',
    channel,
    endpoint: endpoints[channel] || endpoints.email,
    recipients: {
      email: reservation.email,
      whatsapp: reservation.whatsapp,
    },
    ticketReference: ticket.reference,
    status: 'queued_in_sandbox',
    message: channel === 'whatsapp'
      ? 'Ticket de réservation simulé et préparé pour envoi WhatsApp.'
      : channel === 'both'
        ? 'Ticket de réservation simulé et préparé pour envoi email et WhatsApp.'
        : 'Ticket de réservation simulé et préparé pour envoi email.',
  };
}
