const providers = {
  mtn_momo: {
    label: 'MTN Mobile Money',
    gateway: 'Campay Sandbox',
    testEndpoint: '/api/payments/test/campay/mtn-momo',
  },
  orange_money: {
    label: 'Orange Money',
    gateway: 'Monetbil Sandbox',
    testEndpoint: '/api/payments/test/monetbil/orange-money',
  },
  card: {
    label: 'Carte bancaire Visa',
    gateway: 'CinetPay Sandbox',
    testEndpoint: '/api/payments/test/cinetpay/card',
  },
  on_arrival: {
    label: 'Paiement sur place',
    gateway: 'Reception',
    testEndpoint: '/api/payments/test/reception/on-arrival',
  },
};

export function initializePayment({ reservationId, amount, method, customer, paymentDetails = {} }) {
  const provider = providers[method] || providers.on_arrival;

  if (method === 'on_arrival') {
    return {
      status: 'pending',
      provider: provider.gateway,
      testEndpoint: provider.testEndpoint,
      message: 'Reservation garantie sans paiement immediat.',
    };
  }

  return {
    status: 'initialized',
    provider: provider.gateway,
    testEndpoint: provider.testEndpoint,
    testPayload: {
      reservationId,
      amount,
      currency: 'XAF',
      customer,
      paymentDetails,
      mode: 'sandbox',
    },
    paymentUrl: `https://payments.example.local/martha/${reservationId}?method=${method}`,
    message: `${provider.label} initialise pour ${customer.whatsapp}. Branchez ici les cles API ${provider.gateway}.`,
  };
}

export function runSandboxPayment({ provider, method, reservationId, amount, customer, paymentDetails = {} }) {
  return {
    ok: true,
    mode: 'sandbox',
    provider,
    method,
    transactionId: `TEST-${provider.toUpperCase()}-${Date.now()}`,
    reservationId,
    amount,
    currency: 'XAF',
    customer,
    paymentDetails,
    status: method === 'on_arrival' ? 'pending_on_arrival' : 'payment_initialized',
  };
}
