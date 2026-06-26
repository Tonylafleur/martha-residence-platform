import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Car,
  Check,
  ChevronDown,
  Clock,
  CreditCard,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Wifi,
  X,
} from 'lucide-react';
import './styles.css';

const API_URL = import.meta.env.VITE_API_URL || '';
const IMAGE_BASE = '/images/martha-square';
const IMG_BASE = '/images/img';
const PHONE_NUMBERS = ['(+237) 656 56 33 06', '670 39 41 60', '2 22 31 76 99'];
const WHATSAPP_NUMBER = PHONE_NUMBERS[0].replace(/[^\d]/g, '');
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
const MAP_EMBED_URL = 'https://www.google.com/maps?q=Residence%20Martha%20Borne%2015%20Mbalngon%20Haute%20Tension%20Yaounde%20Cameroon&output=embed';
const BOOKING_PROFILE_URL = 'https://www.booking.com/hotel/cm/residence-martha.fr.html';

const marthaImages = {
  'studio-premium': [
    `${IMG_BASE}/chambre.jpg`,
    `${IMG_BASE}/lit-2-places.jpg`,
    `${IMAGE_BASE}/studio-miko-chambre1.jpg`,
    `${IMAGE_BASE}/studio-miko-chambre2.jpg`,
    `${IMAGE_BASE}/studio-miko-chambre3.jpg`,
    `${IMAGE_BASE}/studio-miko-chambre4.jpg`,
    `${IMAGE_BASE}/studio-miko-chambre5.jpg`,
  ],
  'appartement-1-chambre': [
    `${IMG_BASE}/salon1.jpg`,
    `${IMG_BASE}/cuisine.jpg`,
    `${IMG_BASE}/salle-a-manger.jpg`,
    `${IMAGE_BASE}/Kemlewang-appart1.jpg`,
    `${IMAGE_BASE}/Kemlewang-appart2.jpg`,
    `${IMAGE_BASE}/Kemlewang-appart3.jpg`,
    `${IMAGE_BASE}/Kemlewang-appart-bed.jpeg`,
    `${IMAGE_BASE}/Salon-appMartha.jpg`,
    `${IMAGE_BASE}/Salle-bain-appMartha.jpg`,
  ],
  'appartement-2-chambres': [
    `${IMG_BASE}/salon2.jpg`,
    `${IMG_BASE}/parking.jpg`,
    `${IMG_BASE}/securite-parking.jpg`,
    `${IMAGE_BASE}/NITEWE-Suite.jpg`,
    `${IMAGE_BASE}/Appart-NITEWE1.jpg`,
    `${IMAGE_BASE}/Appart-NITEWE2.jpg`,
    `${IMAGE_BASE}/Appart-NITEWE3.jpg`,
    `${IMAGE_BASE}/Appart-NITEWE4.jpg`,
    `${IMAGE_BASE}/Appart-NITEWE5.jpg`,
    `${IMAGE_BASE}/salon1-appMartha.jpg`,
  ],
};

const galleryImages = [
  { src: `${IMG_BASE}/vue-principale.jpg`, category: { fr: 'Vue extérieure', en: 'Exterior view' }, title: { fr: 'Façade principale', en: 'Main frontage' } },
  { src: `${IMG_BASE}/parking.jpg`, category: { fr: 'Parking sécurisé', en: 'Secure parking' }, title: { fr: 'Parking privé gratuit', en: 'Free private parking' } },
  { src: `${IMG_BASE}/espace-bar.jpg`, category: { fr: 'Bar & détente', en: 'Bar & lounge' }, title: { fr: 'Espace bar', en: 'Bar area' } },
  { src: `${IMG_BASE}/reception-plein-air.jpg`, category: { fr: 'Accueil', en: 'Reception' }, title: { fr: 'Réception en plein air', en: 'Open-air reception' } },
  { src: `${IMG_BASE}/cuisine.jpg`, category: { fr: 'Cuisine', en: 'Kitchen' }, title: { fr: 'Cuisine équipée', en: 'Equipped kitchen' } },
  { src: `${IMG_BASE}/salle-a-manger.jpg`, category: { fr: 'Salle à manger', en: 'Dining room' }, title: { fr: 'Espace repas', en: 'Dining space' } },
  { src: `${IMAGE_BASE}/studio-miko-chambre1.jpg`, category: { fr: 'Studio Miko', en: 'Miko Studio' }, title: { fr: 'Chambre studio', en: 'Studio bedroom' } },
  { src: `${IMAGE_BASE}/studio-miko-chambre2.jpg`, category: { fr: 'Studio Miko', en: 'Miko Studio' }, title: { fr: 'Ambiance nuit', en: 'Night setting' } },
  { src: `${IMAGE_BASE}/NITEWE-Suite.jpg`, category: { fr: 'Suite NITEWE', en: 'NITEWE Suite' }, title: { fr: 'Suite meublée', en: 'Furnished suite' } },
  { src: `${IMAGE_BASE}/Appart-NITEWE1.jpg`, category: { fr: 'Appartement NITEWE', en: 'NITEWE Apartment' }, title: { fr: 'Espace appartement', en: 'Apartment space' } },
  { src: `${IMAGE_BASE}/Appart-NITEWE3.jpg`, category: { fr: 'Appartement NITEWE', en: 'NITEWE Apartment' }, title: { fr: 'Confort familial', en: 'Family comfort' } },
  { src: `${IMAGE_BASE}/Kemlewang-appart1.jpg`, category: { fr: 'Appartement Kemlewang', en: 'Kemlewang Apartment' }, title: { fr: 'Salon et séjour', en: 'Living area' } },
  { src: `${IMAGE_BASE}/Kemlewang-appart-bed.jpeg`, category: { fr: 'Appartement Kemlewang', en: 'Kemlewang Apartment' }, title: { fr: 'Chambre principale', en: 'Main bedroom' } },
  { src: `${IMAGE_BASE}/Salon-appMartha.jpg`, category: { fr: 'Espaces communs Martha', en: 'Martha living spaces' }, title: { fr: 'Salon de la résidence', en: 'Residence lounge' } },
  { src: `${IMAGE_BASE}/Salle-bain-appMartha.jpg`, category: { fr: 'Salle de bain', en: 'Bathroom' }, title: { fr: 'Salle de bain équipée', en: 'Equipped bathroom' } },
];

const content = {
  fr: {
    locale: 'fr-FR',
    nav: {
      home: 'Accueil',
      apartments: 'Appartements',
      availability: 'Disponibilités',
      booking: 'Réservation',
      contact: 'Contact',
      book: 'Réserver',
      menu: 'Menu',
      language: 'EN',
    },
    home: {
      location: 'Yaoundé, Borne 15 Mbalngon-Haute Tension',
      heroTitle: "Le standing d’un hôtel, l’intimité d’un chez-soi à Yaoundé.",
      heroText: 'Appartements meublés modernes, sécurisés et entièrement équipés pour vos séjours professionnels, familiaux ou de passage à Yaoundé.',
    },
    search: {
      arrival: 'Date d’arrivée',
      departure: 'Date de départ',
      accommodationType: 'Type d’hébergement',
      all: 'Tous les hébergements',
      submit: 'Vérifier la disponibilité',
    },
    pillars: [
      ['Emplacement stratégique', 'Borne 15 Mvan, accès rapide à Nsimalen et aux axes principaux de Yaoundé.'],
      ['Sécurité maximale', 'Gardiennage 24h/7j, vidéosurveillance et environnement rassurant.'],
      ['Équipements modernes', 'WiFi haut débit, Smart TV / Netflix, climatisation, cuisine équipée.'],
      ['Confort & intimité', "L’indépendance d’un appartement avec le standing d’un service hôtelier."],
    ],
    apartments: {
      eyebrow: 'Collection d’appartements',
      title: 'Choisissez le format de séjour qui vous convient',
      pageTitle: 'Studios et appartements meublés à Yaoundé',
      from: 'À partir de',
      perNight: '/ nuit',
      discover: "Découvrir l’appartement",
      selected: 'Sélection Martha',
      hotelService: 'Services hôteliers',
      furnished: 'Meublé équipé',
    },
    brandStory: {
      eyebrow: 'Résidence privée haut standing',
      title: 'Une adresse pensée pour vivre Yaoundé avec calme, service et indépendance.',
      text: 'Martha combine la sélection visuelle d’une location premium, la chaleur d’un boutique-hôtel et la praticité d’un appartement meublé pour les séjours courts, moyens et longs.',
      stats: [
        ['24h/7j', 'Sécurité & assistance'],
        ['3 min', 'Réservation directe'],
        ['MoMo', 'Garantie mobile'],
      ],
    },
    living: {
      eyebrow: 'Bienvenue dans une nouvelle façon de séjourner',
      title: 'Le confort d’un logement prêt à vivre, avec la simplicité d’une réservation hôtelière.',
      text: 'Chaque appartement Martha est pensé pour permettre d’arriver, s’installer et vivre Yaoundé sans friction : mobilier complet, équipements essentiels, paiement local et assistance disponible.',
      features: [
        ['Appartements sélectionnés', 'Des logements meublés, vérifiés et adaptés aux séjours professionnels, familiaux ou de passage.'],
        ['Prêts à vivre', 'Cuisine équipée, WiFi, climatisation, Smart TV, parking et services utiles dès l’arrivée.'],
        ['Durées flexibles', 'Nuitées, séjours moyens ou longs, avec une logique claire pour locaux, diaspora et professionnels.'],
        ['Service attentif', 'Assistance WhatsApp, navette sur demande, sécurité et accompagnement avant l’arrivée.'],
      ],
    },
    propertyInfo: {
      eyebrow: 'L’esprit Résidence Martha',
      title: 'Un cadre luxueux, calme et pensé pour le bien-être.',
      text: 'Située à proximité de Simbock et de Nomayos, Résidence Martha offre un environnement résidentiel paisible, en retrait de la route principale. Les logements associent finitions soignées, espaces confortables, WiFi très haut débit sur fibre optique, sécurité 24h/24 et services pratiques pour les séjours à Yaoundé.',
      awardTitle: 'Traveller Review Awards 2023',
      awardText: 'Une distinction reçue de Booking.com, valorisant la qualité des installations et des services proposés aux voyageurs.',
      neighborhoodTitle: 'Un quartier calme et verdoyant',
      neighborhoodText: 'Le quartier reste faiblement dense, bien tracé, sécurisé par gardiennage et apprécié pour son calme. La résidence bénéficie d’un emplacement en hauteur avec une bonne circulation de l’air et des vues sur les environs.',
    },
    facilities: {
      eyebrow: 'Équipements & services',
      title: 'Tout ce qu’il faut pour un séjour confortable',
      groups: [
        ['Confort intérieur', ['Climatisation', 'Cuisine équipée', 'Salle de bains privative', 'Balcon ou terrasse', 'Lave-linge', 'Télévision écran plat']],
        ['Connectivité & loisirs', ['WiFi gratuit dans tout l’établissement', 'Fibre optique dédiée', 'Smart TV', 'YouTube / Netflix', 'Canal+ en option']],
        ['Services sur place', ['Restaurant africain', 'Bar', 'Snack-bar', 'Petit-déjeuner en chambre', 'Service d’étage', 'Café sur place']],
        ['Sécurité & mobilité', ['Parking privé gratuit', 'Sécurité 24h/24', 'Caméras extérieures', 'Navette aéroport', 'Location de voitures', 'Réception 24h/24']],
      ],
    },
    rules: {
      eyebrow: 'Informations pratiques',
      title: 'Règles de séjour',
      items: [
        ['Arrivée', 'De 06:00 à 23:00, avec heure d’arrivée à communiquer à l’avance.'],
        ['Départ', 'De 08:00 à 11:00.'],
        ['Langues parlées', 'Français et anglais.'],
        ['Animaux', 'Animaux domestiques admis sans supplément.'],
        ['Maison non-fumeurs', 'Fêtes et événements non autorisés.'],
        ['Paiement', 'Espèces acceptées, avec intégration Mobile Money prévue sur la plateforme.'],
      ],
    },
    nearby: {
      eyebrow: 'Autour de la résidence',
      title: 'Repères utiles à Yaoundé',
      items: [
        ['Aéroport international de Yaoundé-Nsimalen', 'environ 11 à 19 km selon l’itinéraire'],
        ['Parc zoo-botanique de Mvog-Betsi', 'environ 10 km'],
        ['Musée national du Cameroun', 'environ 13 km'],
        ['Musée de la Blackitude', 'environ 13 km'],
        ['Restaurant Sanguar, Le Radar, Boulangerie Jouvence', 'environ 5 km'],
        ['Gare centrale de Yaoundé', 'environ 14 km'],
      ],
    },
    lifestyles: {
      eyebrow: 'Trouvez le séjour qui vous ressemble',
      title: 'Une résidence pour chaque rythme de vie',
      cards: [
        ['Séjours professionnels', 'Un cadre calme, équipé et sécurisé pour travailler à Yaoundé sans contrainte.', 'Voir les appartements'],
        ['Familles & diaspora', 'Des espaces plus intimes qu’un hôtel, avec le confort d’un vrai chez-soi.', 'Préparer mon séjour'],
        ['Moyens et longs séjours', 'Une solution meublée plus souple pour s’installer quelques semaines ou davantage.', 'Vérifier les disponibilités'],
      ],
    },
    digital: {
      eyebrow: 'Expérience digitale fluide',
      title: 'Rechercher, réserver et confirmer en quelques minutes.',
      text: 'Le parcours est conçu pour mobile : dates, appartement, options, paiement Mobile Money ou garantie, puis confirmation claire par email ou WhatsApp.',
      steps: ['Choisir les dates', 'Comparer les appartements', 'Ajouter les options', 'Confirmer le séjour'],
    },
    bookingProfile: {
      eyebrow: 'Présence internationale',
      title: 'Résidence Martha est aussi consultable sur Booking.com.',
      text: 'Pour renforcer la confiance des voyageurs locaux et de la diaspora, la résidence peut être présentée avec ses photos, informations pratiques et disponibilités sur les plateformes de voyage. Les réservations directes sur ce site restent plus simples pour les paiements Mobile Money et le suivi WhatsApp.',
      cta: 'Voir la fiche Booking.com',
      directCta: 'Réserver directement',
      highlights: ['Photos de la résidence', 'Adresse à Yaoundé', 'Appartements meublés', 'Parcours adapté aux voyageurs'],
    },
    stayLogic: {
      eyebrow: 'Conçu pour vos séjours',
      title: 'Le confort d’un appartement, la fluidité d’un service hôtelier',
      items: [
        ['Arrivée simple', 'Dates, options, paiement et confirmation sans création de compte.'],
        ['Séjours flexibles', 'Adapté aux professionnels, familles, expatriés et diaspora.'],
        ['Confiance locale', 'Mobile Money, assistance WhatsApp, parking et sécurité sur place.'],
      ],
    },
    trust: {
      eyebrow: 'Confiance',
      title: 'Une réservation claire, un séjour rassurant',
      quote: 'Appartement très propre, arrivée simple, paiement facile et quartier rassurant. Idéal pour un séjour en famille à Yaoundé.',
      author: 'Client diaspora - séjour long',
      badges: ['Parking sécurisé gratuit', 'WiFi haut débit', 'Paiement Mobile Money', 'Assistance disponible', 'Sécurité 24h/7j'],
    },
    gallery: {
      eyebrow: 'Galerie MarthaSquare',
      title: 'Découvrez les espaces de la résidence',
      intro: 'Images classées à partir des noms de fichiers : studios Miko, appartements NITEWE, appartement Kemlewang, salon et salle de bain Martha.',
      previous: 'Image précédente',
      next: 'Image suivante',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Questions fréquentes',
      items: [
        ['Quelles sont les heures de check-in et check-out ?', 'Le check-in est généralement possible à partir de 14h et le check-out jusqu’à 11h. Une flexibilité peut être proposée selon disponibilité.'],
        ['Le parking est-il gratuit et sécurisé ?', 'Oui, le parking est sécurisé et gratuit pour les clients de la résidence.'],
        ['Peut-on payer par MTN Mobile Money ou Orange Money ?', 'Oui, la plateforme prévoit MTN Mobile Money, Orange Money, carte bancaire et paiement sur place.'],
        ['Quelles sont les conditions d’annulation ?', 'Les conditions dépendent du tarif et de la durée du séjour. Elles sont affichées avant confirmation.'],
        ['Proposez-vous une navette depuis l’aéroport ?', 'Oui, une navette depuis l’aéroport international de Nsimalen peut être ajoutée comme option.'],
        ['Les appartements sont-ils adaptés aux longs séjours ?', 'Oui, les appartements sont équipés pour des séjours courts, moyens ou longs.'],
      ],
    },
    detail: {
      practical: 'Informations pratiques',
      practicalText: 'Adresse : Borne 15 Mbalngon-Haute Tension, Yaoundé. Accès rapide aux axes principaux, à Mvan et à l’aéroport de Nsimalen.',
      bookStay: 'Réserver mon séjour',
      from: 'À partir de',
      arrival: 'Date d’arrivée',
      departure: 'Date de départ',
      guests: 'Voyageurs',
      nights: 'Nuitées',
      selectDates: 'Sélectionnez vos dates pour calculer le séjour.',
      estimatedTotal: 'Total estimé :',
    },
    availability: {
      eyebrow: 'Disponibilités',
      title: 'Vérifiez rapidement les hébergements disponibles',
      available: 'Disponible',
      unavailable: 'Indisponible',
      reserve: 'Réserver ces dates',
      chooseDates: 'Saisissez vos dates pour vérifier les disponibilités réelles.',
    },
    booking: {
      eyebrow: 'Réservation',
      title: 'Réservez sans créer de compte',
      intro: 'Choisissez vos dates, ajoutez vos options et confirmez votre séjour en quelques étapes.',
      options: '1. Vos options',
      info: '2. Vos informations',
      payment: '3. Garantie & paiement',
      summary: 'Récapitulatif du séjour',
      apartment: 'Appartement',
      arrival: 'Arrivée',
      departure: 'Départ',
      guests: 'Voyageurs',
      shuttle: 'Navette aéroport +15 000 FCFA',
      laundry: 'Service de blanchisserie +5 000 FCFA',
      specialRequest: 'Demande spéciale',
      lastName: 'Nom',
      firstName: 'Prénom',
      email: 'Email',
      whatsapp: 'Téléphone WhatsApp',
      arrivalTime: 'Heure d’arrivée prévue',
      origin: 'Pays ou ville de provenance',
      comment: 'Commentaire facultatif',
      card: 'Carte bancaire',
      onArrival: 'Sur place',
      ticketDelivery: 'Envoi du ticket',
      sendByEmail: 'Email',
      sendByWhatsapp: 'WhatsApp',
      sendByBoth: 'Email + WhatsApp',
      sandboxPayment: 'API de paiement test',
      notificationEndpoint: 'Endpoint d’envoi',
      ticketPreview: 'Aperçu du ticket',
      paymentFormTitle: 'Informations de paiement',
      momoPhone: 'Numéro Mobile Money',
      momoName: 'Nom du titulaire',
      cardholder: 'Nom sur la carte',
      cardNumber: 'Numéro de carte test',
      cardExpiry: 'Expiration',
      cardCvv: 'CVV test',
      onArrivalGuarantee: 'Nom de la personne qui garantit la réservation',
      onArrivalNote: 'Note pour le paiement à l’arrivée',
      total: 'Total estimé :',
      nights: 'Nuitées',
      nightlyRate: 'Prix par nuitée',
      optionsTotal: 'Options',
      invalidDates: 'La date de départ doit être postérieure à la date d’arrivée.',
      confirm: 'Confirmer ma réservation',
      received: 'Réservation reçue',
      confirmation: 'Confirmation envoyée par email et WhatsApp. Reçu PDF disponible après validation.',
    },
    pages: {
      aboutTitle: 'À propos',
      aboutText: 'Résidence Martha accompagne les voyageurs locaux, professionnels, familles et membres de la diaspora avec des appartements meublés sécurisés à Borne 15 Mbalngon-Haute Tension, Yaoundé.',
      privacyTitle: 'Politique de confidentialité',
      privacyText: 'Les données collectées servent uniquement à traiter les réservations, confirmer les séjours et assurer le suivi client par email ou WhatsApp.',
      termsTitle: 'Conditions de réservation',
      termsText: 'Les réservations sont confirmées selon disponibilité. Les conditions d’annulation et garanties de paiement sont communiquées avant validation finale.',
      contactTitle: 'Résidence Martha, Yaoundé',
      address: 'Borne 15 Mbalngon-Haute Tension, Yaoundé, Cameroun',
      shuttle: 'Navette aéroport disponible sur demande depuis Nsimalen.',
      phoneTitle: 'Téléphones',
      whatsappTitle: 'WhatsApp',
      callNow: 'Appeler maintenant',
      writeWhatsapp: 'Écrire sur WhatsApp',
      itinerary: 'Voir l’itinéraire',
      mapTitle: 'Localisation Google Maps',
      mapText: 'Résidence Martha, Borne 15 Mbalngon-Haute Tension, Yaoundé.',
    },
    footer: {
      tagline: 'Appartements meublés haut standing à Yaoundé.',
      privacy: 'Politique de confidentialité',
      terms: 'Conditions de réservation',
      payments: 'Paiements prévus : MTN Mobile Money, Orange Money, carte bancaire, paiement sur place.',
      phones: 'Téléphones',
      booking: 'Fiche Booking.com',
    },
    cookies: {
      title: 'Gestion des cookies',
      text: 'Nous utilisons des cookies essentiels pour mémoriser vos préférences de langue et améliorer votre expérience de navigation.',
      accept: 'Accepter',
      reject: 'Refuser',
      settings: 'Préférences',
    },
    whatsappFloat: 'Discuter sur WhatsApp',
    apartmentCopy: {
      'studio-premium': {
        name: 'Studio Premium Martha',
        category: 'Studio',
        short_description: 'Un cocon moderne pour séjour professionnel ou court passage à Yaoundé.',
        description: 'Studio lumineux avec cuisine équipée, espace nuit confortable, WiFi haut débit, Smart TV et sécurité 24h/7j.',
        amenities: ['WiFi haut débit', 'Smart TV / Netflix', 'Climatisation', 'Cuisine équipée', 'Parking sécurisé'],
      },
      'appartement-1-chambre': {
        name: 'Appartement Exécutif 1 Chambre',
        category: 'Appartement 1 chambre',
        short_description: 'Plus d’espace, plus d’intimité, avec le standing d’une résidence hôtelière.',
        description: 'Appartement meublé avec salon, chambre séparée, cuisine fonctionnelle et équipements premium.',
        amenities: ['Salon privé', 'WiFi haut débit', 'Smart TV / Netflix', 'Climatisation', 'Blanchisserie sur demande'],
      },
      'appartement-2-chambres': {
        name: 'Appartement Familial 2 Chambres',
        category: 'Appartement 2 chambres',
        short_description: 'Un espace confortable et sécurisé pour familles, équipes et diaspora.',
        description: 'Appartement spacieux avec deux chambres, salon, cuisine équipée, parking sécurisé et assistance.',
        amenities: ['2 chambres', 'Salon familial', 'WiFi haut débit', 'Cuisine équipée', 'Sécurité 24h/7j'],
      },
    },
  },
  en: {
    locale: 'en-US',
    nav: {
      home: 'Home',
      apartments: 'Apartments',
      availability: 'Availability',
      booking: 'Booking',
      contact: 'Contact',
      book: 'Book now',
      menu: 'Menu',
      language: 'FR',
    },
    home: {
      location: 'Yaoundé, Borne 15 Mbalngon-Haute Tension',
      heroTitle: 'Hotel-level comfort, the privacy of home in Yaoundé.',
      heroText: 'Modern, secure and fully equipped furnished apartments for business trips, family stays or short visits in Yaoundé.',
    },
    search: {
      arrival: 'Check-in date',
      departure: 'Check-out date',
      accommodationType: 'Accommodation type',
      all: 'All accommodations',
      submit: 'Check availability',
    },
    pillars: [
      ['Strategic location', 'Borne 15 Mvan, quick access to Nsimalen airport and Yaoundé’s main roads.'],
      ['Maximum security', '24/7 security, video surveillance and a reassuring environment.'],
      ['Modern amenities', 'High-speed WiFi, Smart TV / Netflix, air conditioning and equipped kitchen.'],
      ['Comfort & privacy', 'The independence of an apartment with the standards of hotel service.'],
    ],
    apartments: {
      eyebrow: 'Apartment collection',
      title: 'Choose the stay format that suits you',
      pageTitle: 'Studios and furnished apartments in Yaoundé',
      from: 'From',
      perNight: '/ night',
      discover: 'View apartment',
      selected: 'Martha selection',
      hotelService: 'Hotel services',
      furnished: 'Fully furnished',
    },
    brandStory: {
      eyebrow: 'Premium private residence',
      title: 'An address designed to experience Yaoundé with calm, service and independence.',
      text: 'Martha blends the visual curation of a premium rental, the warmth of a boutique hotel and the practicality of a furnished apartment for short, medium and long stays.',
      stats: [
        ['24/7', 'Security & assistance'],
        ['3 min', 'Direct booking'],
        ['MoMo', 'Mobile guarantee'],
      ],
    },
    living: {
      eyebrow: 'Welcome to a new way to stay',
      title: 'The comfort of a move-in-ready home with the simplicity of hotel-style booking.',
      text: 'Each Martha apartment is designed so guests can arrive, settle in and experience Yaoundé without friction: complete furniture, essential amenities, local payments and available assistance.',
      features: [
        ['Selected apartments', 'Furnished, verified homes suited for business trips, family stays or short visits.'],
        ['Move-in ready', 'Equipped kitchen, WiFi, air conditioning, Smart TV, parking and useful services from day one.'],
        ['Flexible durations', 'Nightly, medium or long stays with a clear flow for locals, diaspora and professionals.'],
        ['Attentive service', 'WhatsApp support, airport transfer on request, security and pre-arrival guidance.'],
      ],
    },
    propertyInfo: {
      eyebrow: 'The Residence Martha spirit',
      title: 'A luxurious, quiet setting designed around wellbeing.',
      text: 'Located near Simbock and Nomayos, Residence Martha offers a peaceful residential environment set back from the main road. The accommodations combine refined finishes, comfortable spaces, high-speed fiber WiFi, 24/7 security and practical services for stays in Yaoundé.',
      awardTitle: 'Traveller Review Awards 2023',
      awardText: 'A distinction received from Booking.com, recognizing the quality of the facilities and services offered to travelers.',
      neighborhoodTitle: 'A calm and green neighborhood',
      neighborhoodText: 'The area remains low-density, well laid out, secured by guards and appreciated for its calm atmosphere. The residence sits on elevated ground with good airflow and views over the surroundings.',
    },
    facilities: {
      eyebrow: 'Facilities & services',
      title: 'Everything needed for a comfortable stay',
      groups: [
        ['Indoor comfort', ['Air conditioning', 'Equipped kitchen', 'Private bathroom', 'Balcony or terrace', 'Washing machine', 'Flat-screen TV']],
        ['Connectivity & entertainment', ['Free WiFi throughout the property', 'Dedicated fiber internet', 'Smart TV', 'YouTube / Netflix', 'Optional Canal+']],
        ['On-site services', ['African restaurant', 'Bar', 'Snack bar', 'In-room breakfast', 'Room service', 'On-site coffee']],
        ['Security & mobility', ['Free private parking', '24/7 security', 'Outdoor cameras', 'Airport shuttle', 'Car rental', '24-hour reception']],
      ],
    },
    rules: {
      eyebrow: 'Practical information',
      title: 'House rules',
      items: [
        ['Check-in', 'From 06:00 to 23:00, with arrival time shared in advance.'],
        ['Check-out', 'From 08:00 to 11:00.'],
        ['Languages', 'French and English.'],
        ['Pets', 'Pets are allowed at no extra charge.'],
        ['Non-smoking property', 'Parties and events are not allowed.'],
        ['Payment', 'Cash accepted, with Mobile Money integration planned on the platform.'],
      ],
    },
    nearby: {
      eyebrow: 'Around the residence',
      title: 'Useful landmarks in Yaoundé',
      items: [
        ['Yaoundé-Nsimalen International Airport', 'about 11 to 19 km depending on route'],
        ['Mvog-Betsi Zoo-Botanical Park', 'about 10 km'],
        ['National Museum of Cameroon', 'about 13 km'],
        ['Blackitude Museum', 'about 13 km'],
        ['Restaurant Sanguar, Le Radar, Boulangerie Jouvence', 'about 5 km'],
        ['Yaoundé Central Station', 'about 14 km'],
      ],
    },
    lifestyles: {
      eyebrow: 'Find the stay that fits your lifestyle',
      title: 'A residence for every rhythm of life',
      cards: [
        ['Business stays', 'A calm, equipped and secure base to work in Yaoundé with less friction.', 'View apartments'],
        ['Families & diaspora', 'More privacy than a hotel, with the comfort of a real home.', 'Plan my stay'],
        ['Medium and long stays', 'A more flexible furnished solution for a few weeks or longer.', 'Check availability'],
      ],
    },
    digital: {
      eyebrow: 'Streamlined digital experience',
      title: 'Search, book and confirm in a few minutes.',
      text: 'The flow is built for mobile: dates, apartment, options, Mobile Money payment or guarantee, then clear confirmation by email or WhatsApp.',
      steps: ['Choose dates', 'Compare apartments', 'Add options', 'Confirm stay'],
    },
    bookingProfile: {
      eyebrow: 'International presence',
      title: 'Residence Martha can also be viewed on Booking.com.',
      text: 'To strengthen trust with local travelers and diaspora guests, the residence can be presented with photos, practical information and availability on travel platforms. Direct booking on this site remains simpler for Mobile Money payments and WhatsApp follow-up.',
      cta: 'View Booking.com listing',
      directCta: 'Book directly',
      highlights: ['Residence photos', 'Yaoundé address', 'Furnished apartments', 'Traveler-friendly flow'],
    },
    stayLogic: {
      eyebrow: 'Built around your stay',
      title: 'Apartment comfort with hotel-service flow',
      items: [
        ['Simple arrival', 'Dates, options, payment and confirmation without creating an account.'],
        ['Flexible stays', 'Made for professionals, families, expats and diaspora guests.'],
        ['Local trust', 'Mobile Money, WhatsApp assistance, parking and on-site security.'],
      ],
    },
    trust: {
      eyebrow: 'Trust',
      title: 'A clear booking, a reassuring stay',
      quote: 'Very clean apartment, easy arrival, simple payment and a reassuring neighborhood. Ideal for a family stay in Yaoundé.',
      author: 'Diaspora guest - long stay',
      badges: ['Free secure parking', 'High-speed WiFi', 'Mobile Money payment', 'Assistance available', '24/7 security'],
    },
    gallery: {
      eyebrow: 'MarthaSquare gallery',
      title: 'Explore the residence spaces',
      intro: 'Images categorized from file names: Miko studios, NITEWE apartments, Kemlewang apartment, Martha living room and bathroom.',
      previous: 'Previous image',
      next: 'Next image',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Frequently asked questions',
      items: [
        ['What are the check-in and check-out times?', 'Check-in is generally available from 2:00 PM and check-out until 11:00 AM. Flexibility may be offered depending on availability.'],
        ['Is parking free and secure?', 'Yes, parking is secure and free for residence guests.'],
        ['Can I pay by MTN Mobile Money or Orange Money?', 'Yes, the platform supports MTN Mobile Money, Orange Money, bank card and payment on arrival.'],
        ['What are the cancellation conditions?', 'Conditions depend on the rate and length of stay. They are displayed before confirmation.'],
        ['Do you offer airport transfers?', 'Yes, a transfer from Nsimalen International Airport can be added as an option.'],
        ['Are the apartments suitable for long stays?', 'Yes, the apartments are equipped for short, medium and long stays.'],
      ],
    },
    detail: {
      practical: 'Practical information',
      practicalText: 'Address: Borne 15 Mbalngon-Haute Tension, Yaoundé. Quick access to main roads, Mvan and Nsimalen airport.',
      bookStay: 'Book my stay',
      from: 'From',
      arrival: 'Check-in date',
      departure: 'Check-out date',
      guests: 'Guests',
      nights: 'Nights',
      selectDates: 'Select your dates to calculate the stay.',
      estimatedTotal: 'Estimated total:',
    },
    availability: {
      eyebrow: 'Availability',
      title: 'Quickly check available accommodations',
      available: 'Available',
      unavailable: 'Unavailable',
      reserve: 'Book these dates',
      chooseDates: 'Enter your dates to check real availability.',
    },
    booking: {
      eyebrow: 'Booking',
      title: 'Book without creating an account',
      intro: 'Choose your dates, add options and confirm your stay in a few steps.',
      options: '1. Your options',
      info: '2. Your information',
      payment: '3. Guarantee & payment',
      summary: 'Stay summary',
      apartment: 'Apartment',
      arrival: 'Check-in',
      departure: 'Check-out',
      guests: 'Guests',
      shuttle: 'Airport transfer +15,000 FCFA',
      laundry: 'Laundry service +5,000 FCFA',
      specialRequest: 'Special request',
      lastName: 'Last name',
      firstName: 'First name',
      email: 'Email',
      whatsapp: 'WhatsApp phone',
      arrivalTime: 'Expected arrival time',
      origin: 'Country or city of origin',
      comment: 'Optional comment',
      card: 'Bank card',
      onArrival: 'On arrival',
      ticketDelivery: 'Ticket delivery',
      sendByEmail: 'Email',
      sendByWhatsapp: 'WhatsApp',
      sendByBoth: 'Email + WhatsApp',
      sandboxPayment: 'Test payment API',
      notificationEndpoint: 'Delivery endpoint',
      ticketPreview: 'Ticket preview',
      paymentFormTitle: 'Payment information',
      momoPhone: 'Mobile Money number',
      momoName: 'Account holder name',
      cardholder: 'Name on card',
      cardNumber: 'Test card number',
      cardExpiry: 'Expiry',
      cardCvv: 'Test CVV',
      onArrivalGuarantee: 'Name of the person guaranteeing the booking',
      onArrivalNote: 'Note for payment on arrival',
      total: 'Estimated total:',
      nights: 'Nights',
      nightlyRate: 'Nightly rate',
      optionsTotal: 'Options',
      invalidDates: 'The check-out date must be after the check-in date.',
      confirm: 'Confirm my booking',
      received: 'Booking received',
      confirmation: 'Confirmation sent by email and WhatsApp. PDF receipt available after validation.',
    },
    pages: {
      aboutTitle: 'About',
      aboutText: 'Residence Martha supports local travelers, business guests, families and diaspora visitors with secure furnished apartments at Borne 15 Mbalngon-Haute Tension, Yaoundé.',
      privacyTitle: 'Privacy policy',
      privacyText: 'Collected data is used only to process bookings, confirm stays and follow up with guests by email or WhatsApp.',
      termsTitle: 'Booking conditions',
      termsText: 'Bookings are confirmed according to availability. Cancellation conditions and payment guarantees are shared before final validation.',
      contactTitle: 'Residence Martha, Yaoundé',
      address: 'Borne 15 Mbalngon-Haute Tension, Yaoundé, Cameroon',
      shuttle: 'Airport transfer available on request from Nsimalen.',
      phoneTitle: 'Phone numbers',
      whatsappTitle: 'WhatsApp',
      callNow: 'Call now',
      writeWhatsapp: 'Message on WhatsApp',
      itinerary: 'Get directions',
      mapTitle: 'Google Maps location',
      mapText: 'Residence Martha, Borne 15 Mbalngon-Haute Tension, Yaoundé.',
    },
    footer: {
      tagline: 'Premium furnished apartments in Yaoundé.',
      privacy: 'Privacy policy',
      terms: 'Booking conditions',
      payments: 'Supported payments: MTN Mobile Money, Orange Money, bank card, payment on arrival.',
      phones: 'Phone',
      booking: 'Booking.com listing',
    },
    cookies: {
      title: 'Cookie management',
      text: 'We use essential cookies to remember your language preferences and improve your browsing experience.',
      accept: 'Accept',
      reject: 'Reject',
      settings: 'Preferences',
    },
    whatsappFloat: 'Chat on WhatsApp',
    apartmentCopy: {
      'studio-premium': {
        name: 'Martha Premium Studio',
        category: 'Studio',
        short_description: 'A modern cocoon for a business stay or short visit in Yaoundé.',
        description: 'Bright studio with equipped kitchen, comfortable sleeping area, high-speed WiFi, Smart TV and 24/7 security.',
        amenities: ['High-speed WiFi', 'Smart TV / Netflix', 'Air conditioning', 'Equipped kitchen', 'Secure parking'],
      },
      'appartement-1-chambre': {
        name: 'Executive 1-Bedroom Apartment',
        category: '1-bedroom apartment',
        short_description: 'More space, more privacy, with the standards of a serviced residence.',
        description: 'Furnished apartment with living room, separate bedroom, functional kitchen and premium amenities.',
        amenities: ['Private living room', 'High-speed WiFi', 'Smart TV / Netflix', 'Air conditioning', 'Laundry on request'],
      },
      'appartement-2-chambres': {
        name: 'Family 2-Bedroom Apartment',
        category: '2-bedroom apartment',
        short_description: 'A comfortable and secure space for families, teams and diaspora guests.',
        description: 'Spacious apartment with two bedrooms, living room, equipped kitchen, secure parking and assistance.',
        amenities: ['2 bedrooms', 'Family living room', 'High-speed WiFi', 'Equipped kitchen', '24/7 security'],
      },
    },
  },
};

function formatPrice(value, lang) {
  return `${new Intl.NumberFormat(content[lang].locale).format(value)} FCFA`;
}

function calculateNights(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const diff = Math.round((end - start) / 86400000);
  return diff > 0 ? diff : 0;
}

const BOOKING_DRAFT_KEY = 'martha-booking-draft';
const AVAILABILITY_SEARCH_KEY = 'martha-availability-search';

function readStoredJson(key, fallback = {}) {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null') || fallback;
  } catch {
    return fallback;
  }
}

function saveBookingDraft(draft) {
  localStorage.setItem(BOOKING_DRAFT_KEY, JSON.stringify(draft));
}

function saveAvailabilitySearch(criteria) {
  localStorage.setItem(AVAILABILITY_SEARCH_KEY, JSON.stringify(criteria));
}

function goToBooking(draft) {
  saveBookingDraft(draft);
  window.location.hash = '/reservation';
}

const fallbackApartments = [
  {
    id: 1,
    slug: 'studio-premium',
    nightly_price: 25000,
    max_guests: 2,
    bedrooms: 1,
    images: marthaImages['studio-premium'],
  },
  {
    id: 2,
    slug: 'appartement-1-chambre',
    nightly_price: 40000,
    max_guests: 3,
    bedrooms: 1,
    images: marthaImages['appartement-1-chambre'],
  },
  {
    id: 3,
    slug: 'appartement-2-chambres',
    nightly_price: 60000,
    max_guests: 5,
    bedrooms: 2,
    images: marthaImages['appartement-2-chambres'],
  },
];

function localizeApartment(item, lang) {
  return { ...item, ...(content[lang].apartmentCopy[item.slug] || {}), images: marthaImages[item.slug] || item.images };
}

function useApartments(lang) {
  const [apartments, setApartments] = useState(fallbackApartments);
  useEffect(() => {
    fetch(`${API_URL}/api/accommodations`)
      .then((response) => response.ok ? response.json() : fallbackApartments)
      .then(setApartments)
      .catch(() => setApartments(fallbackApartments));
  }, []);
  return apartments.map((item) => localizeApartment(item, lang));
}

function App() {
  const [lang, setLang] = useState(localStorage.getItem('martha-lang') || 'fr');
  const t = content[lang];
  const apartments = useApartments(lang);
  const [route, setRoute] = useState(window.location.hash.replace('#', '') || '/');
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('martha-lang', lang);
  }, [lang]);

  useEffect(() => {
    const onHash = () => setRoute(window.location.hash.replace('#', '') || '/');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const selectedSlug = route.startsWith('/appartements/') ? route.split('/').pop() : null;
  const selectedApartment = apartments.find((item) => item.slug === selectedSlug) || apartments[0];

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Header t={t} lang={lang} setLang={setLang} mobileMenu={mobileMenu} setMobileMenu={setMobileMenu} />
      {route === '/' && <Home t={t} lang={lang} apartments={apartments} />}
      {route === '/appartements' && <ApartmentsPage t={t} lang={lang} apartments={apartments} />}
      {route.startsWith('/appartements/') && <ApartmentDetail t={t} lang={lang} apartment={selectedApartment} />}
      {route === '/disponibilites' && <Availability t={t} lang={lang} apartments={apartments} />}
      {route === '/reservation' && <Booking t={t} lang={lang} apartments={apartments} />}
      {route === '/a-propos' && <SimplePage title={t.pages.aboutTitle} text={t.pages.aboutText} />}
      {route === '/contact' && <Contact t={t} />}
      {route === '/faq' && <FaqSection t={t} standalone />}
      {route === '/confidentialite' && <SimplePage title={t.pages.privacyTitle} text={t.pages.privacyText} />}
      {route === '/conditions' && <SimplePage title={t.pages.termsTitle} text={t.pages.termsText} />}
      <Footer t={t} />
      <FloatingWhatsApp label={t.whatsappFloat} />
      <CookieConsent t={t} />
    </div>
  );
}

function FloatingWhatsApp({ label }) {
  return (
    <a
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-soft transition hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#25D366]/25 md:bottom-6 md:right-6"
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
    >
      <MessageCircle size={28} strokeWidth={2.4} />
    </a>
  );
}

function CookieConsent({ t }) {
  const [choice, setChoice] = useState(() => localStorage.getItem('martha-cookie-consent'));

  function saveChoice(value) {
    localStorage.setItem('martha-cookie-consent', value);
    setChoice(value);
  }

  if (choice) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 rounded-xl border border-forest/10 bg-white p-4 shadow-soft md:bottom-6 md:left-6 md:right-auto md:max-w-lg md:p-5">
      <div className="grid gap-3 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="font-display text-xl font-bold text-forest">{t.cookies.title}</p>
          <p className="mt-2 text-sm leading-6 text-ink/70">{t.cookies.text}</p>
        </div>
        <div className="flex gap-2">
          <button className="rounded-xl border border-forest/20 px-4 py-3 text-sm font-semibold text-forest" onClick={() => saveChoice('rejected')}>{t.cookies.reject}</button>
          <button className="rounded-xl bg-forest px-4 py-3 text-sm font-semibold text-white" onClick={() => saveChoice('accepted')}>{t.cookies.accept}</button>
        </div>
      </div>
    </div>
  );
}

function Header({ t, lang, setLang, mobileMenu, setMobileMenu }) {
  const links = [
    ['/', t.nav.home],
    ['/appartements', t.nav.apartments],
    ['/disponibilites', t.nav.availability],
    ['/reservation', t.nav.booking],
    ['/contact', t.nav.contact],
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-cream/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        <a href="#/" aria-label="Résidence Martha">
          <BrandLogo />
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {links.map(([href, label]) => <a key={href} className="text-sm font-medium hover:text-forest" href={`#${href}`}>{label}</a>)}
          <button className="rounded-xl border border-forest/20 px-4 py-3 text-sm font-semibold text-forest" onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}>{t.nav.language}</button>
          <a className="rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-white" href="#/reservation" onClick={() => localStorage.removeItem(BOOKING_DRAFT_KEY)}>{t.nav.book}</a>
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <button className="rounded-xl border border-forest/20 px-3 py-3 text-sm font-semibold text-forest" onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}>{t.nav.language}</button>
          <button className="rounded-xl border border-forest/20 p-3" onClick={() => setMobileMenu(!mobileMenu)} aria-label={t.nav.menu}>
            {mobileMenu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {mobileMenu && (
        <div className="grid gap-2 border-t border-forest/10 px-4 py-4 md:hidden">
          {links.map(([href, label]) => <a key={href} className="rounded-xl px-3 py-3 font-medium hover:bg-white" href={`#${href}`} onClick={() => setMobileMenu(false)}>{label}</a>)}
        </div>
      )}
    </header>
  );
}

function BrandLogo({ footer = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${footer ? 'border-white/25 bg-white text-forest' : 'border-forest/15 bg-forest text-white'} shadow-sm`}>
        <span className="font-display text-2xl font-bold">M</span>
      </div>
      <div className="leading-tight">
        <p className={`font-display text-xl font-bold ${footer ? 'text-white' : 'text-forest'}`}>Résidence Martha</p>
        <p className={`text-[11px] font-bold uppercase tracking-[0.18em] ${footer ? 'text-white/60' : 'text-forest/55'}`}>Yaoundé</p>
      </div>
    </div>
  );
}

function Home({ t, lang, apartments }) {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <HeroCarousel lang={lang} />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-forest/85" />
        </div>
        <div className="relative mx-auto flex min-h-[720px] max-w-7xl flex-col justify-center px-4 pb-8 pt-28 md:px-6">
          <div className="mx-auto max-w-4xl text-center text-white">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm backdrop-blur"><Sparkles size={16} /> {t.home.location}</p>
            <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">{t.home.heroTitle}</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/90">{t.home.heroText}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm font-semibold text-white/90">
              {t.trust.badges.slice(0, 3).map((badge) => <span key={badge} className="rounded-full border border-white/25 bg-white/10 px-4 py-2 backdrop-blur">{badge}</span>)}
            </div>
          </div>
          <div className="mx-auto mt-8 w-full max-w-5xl">
            <SearchBar t={t} apartments={apartments} />
          </div>
        </div>
      </section>
      <BrandStory t={t} />
      <PropertyInfo t={t} />
      <MoveInReady t={t} />
      <Pillars t={t} />
      <FacilitiesSection t={t} />
      <LifestyleCards t={t} />
      <ApartmentCards t={t} lang={lang} apartments={apartments} />
      <DigitalExperience t={t} />
      <BookingProfile t={t} />
      <GalleryCarousel t={t} lang={lang} />
      <PracticalAndNearby t={t} />
      <StayLogic t={t} />
      <Trust t={t} />
      <FaqSection t={t} />
    </>
  );
}

function BrandStory({ t }) {
  return (
    <section className="border-y border-forest/10 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 md:px-6 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-gold">{t.brandStory.eyebrow}</p>
          <h2 className="max-w-4xl font-display text-3xl font-bold leading-tight text-forest md:text-5xl">{t.brandStory.title}</h2>
        </div>
        <div>
          <p className="text-lg leading-8 text-ink/75">{t.brandStory.text}</p>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {t.brandStory.stats.map(([value, label]) => (
              <div key={label} className="rounded-xl bg-cream p-4">
                <p className="font-display text-2xl font-bold text-forest">{value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-ink/60">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PropertyInfo({ t }) {
  return (
    <section className="bg-forest py-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 md:px-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-gold">{t.propertyInfo.eyebrow}</p>
          <h2 className="font-display text-3xl font-bold leading-tight md:text-5xl">{t.propertyInfo.title}</h2>
          <p className="mt-5 text-lg leading-8 text-white/76">{t.propertyInfo.text}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-white/12 bg-white/8 p-5">
              <Star className="mb-4 text-gold" fill="currentColor" />
              <h3 className="font-display text-2xl font-bold">{t.propertyInfo.awardTitle}</h3>
              <p className="mt-3 text-sm leading-6 text-white/72">{t.propertyInfo.awardText}</p>
            </div>
            <div className="rounded-xl border border-white/12 bg-white/8 p-5">
              <MapPin className="mb-4 text-gold" />
              <h3 className="font-display text-2xl font-bold">{t.propertyInfo.neighborhoodTitle}</h3>
              <p className="mt-3 text-sm leading-6 text-white/72">{t.propertyInfo.neighborhoodText}</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <img className="h-56 w-full rounded-xl object-cover md:h-72" src={`${IMG_BASE}/vue-principale.jpg`} alt={t.propertyInfo.title} loading="lazy" />
          <img className="mt-8 h-56 w-full rounded-xl object-cover md:h-72" src={`${IMG_BASE}/reception-plein-air.jpg`} alt={t.propertyInfo.neighborhoodTitle} loading="lazy" />
        </div>
      </div>
    </section>
  );
}

function MoveInReady({ t }) {
  return (
    <section className="bg-cream py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 md:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-gold">{t.living.eyebrow}</p>
          <h2 className="font-display text-3xl font-bold leading-tight text-forest md:text-5xl">{t.living.title}</h2>
          <p className="mt-5 text-lg leading-8 text-ink/75">{t.living.text}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {t.living.features.map(([title, text], index) => (
            <div key={title} className={`rounded-xl border border-forest/10 bg-white p-5 shadow-sm ${index === 0 ? 'sm:row-span-2' : ''}`}>
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-forest text-white">
                <Check size={20} />
              </div>
              <h3 className="font-display text-2xl font-bold text-forest">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink/75">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FacilitiesSection({ t }) {
  const images = [`${IMG_BASE}/cuisine.jpg`, `${IMG_BASE}/espace-bar.jpg`, `${IMG_BASE}/parking.jpg`, `${IMG_BASE}/securite-parking.jpg`];
  return (
    <section className="bg-cream py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionTitle eyebrow={t.facilities.eyebrow} title={t.facilities.title} />
        <div className="grid gap-5 md:grid-cols-2">
          {t.facilities.groups.map(([title, items], index) => (
            <article key={title} className="overflow-hidden rounded-xl bg-white shadow-sm">
              <img className="h-52 w-full object-cover" src={images[index]} alt={title} loading="lazy" />
              <div className="p-5">
                <h3 className="font-display text-2xl font-bold text-forest">{title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {items.map((item) => <span key={item} className="rounded-full bg-cream px-3 py-2 text-xs font-semibold text-forest">{item}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function LifestyleCards({ t }) {
  const images = [
    `${IMAGE_BASE}/Kemlewang-appart1.jpg`,
    `${IMAGE_BASE}/Appart-NITEWE3.jpg`,
    `${IMAGE_BASE}/Salon-appMartha.jpg`,
  ];

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionTitle eyebrow={t.lifestyles.eyebrow} title={t.lifestyles.title} />
        <div className="grid gap-5 md:grid-cols-3">
          {t.lifestyles.cards.map(([title, text, cta], index) => (
            <article key={title} className="group overflow-hidden rounded-xl bg-forest text-white shadow-sm">
              <div className="relative h-72">
                <img className="h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-[1.03]" src={images[index]} alt={title} loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/35 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-display text-3xl font-bold">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/78">{text}</p>
                  <a className="mt-5 inline-flex rounded-xl bg-white px-4 py-3 text-sm font-semibold text-forest" href={index === 2 ? '#/disponibilites' : '#/appartements'}>{cta}</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function DigitalExperience({ t }) {
  return (
    <section className="bg-forest py-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 md:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-gold">{t.digital.eyebrow}</p>
          <h2 className="font-display text-3xl font-bold leading-tight md:text-5xl">{t.digital.title}</h2>
          <p className="mt-5 text-lg leading-8 text-white/75">{t.digital.text}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-4">
          {t.digital.steps.map((step, index) => (
            <div key={step} className="rounded-xl border border-white/12 bg-white/8 p-4 backdrop-blur">
              <p className="font-display text-3xl font-bold text-gold">{index + 1}</p>
              <p className="mt-3 text-sm font-semibold leading-6">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PracticalAndNearby({ t }) {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 md:px-6 lg:grid-cols-2">
        <div>
          <SectionTitle eyebrow={t.rules.eyebrow} title={t.rules.title} />
          <div className="grid gap-3">
            {t.rules.items.map(([title, text]) => (
              <div key={title} className="rounded-xl border border-forest/10 bg-cream p-4">
                <p className="font-display text-xl font-bold text-forest">{title}</p>
                <p className="mt-1 text-sm leading-6 text-ink/72">{text}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <SectionTitle eyebrow={t.nearby.eyebrow} title={t.nearby.title} />
          <div className="overflow-hidden rounded-xl bg-forest text-white shadow-soft">
            <img className="h-56 w-full object-cover opacity-85" src={`${IMG_BASE}/vue3.jpg`} alt={t.nearby.title} loading="lazy" />
            <div className="grid gap-3 p-5">
              {t.nearby.items.map(([name, distance]) => (
                <div key={name} className="flex justify-between gap-4 border-b border-white/10 pb-3 last:border-0 last:pb-0">
                  <span className="font-semibold">{name}</span>
                  <span className="text-right text-sm text-white/70">{distance}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BookingProfile({ t }) {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 md:px-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
        <div className="overflow-hidden rounded-xl bg-cream shadow-sm">
          <div className="grid grid-cols-2 gap-2 p-2">
            <img className="h-56 w-full rounded-lg object-cover md:h-72" src={`${IMAGE_BASE}/Salon-appMartha.jpg`} alt="Salon Résidence Martha" loading="lazy" />
            <img className="h-56 w-full rounded-lg object-cover md:h-72" src={`${IMAGE_BASE}/Kemlewang-appart-bed.jpeg`} alt="Chambre Résidence Martha" loading="lazy" />
          </div>
        </div>
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-gold">{t.bookingProfile.eyebrow}</p>
          <h2 className="font-display text-3xl font-bold leading-tight text-forest md:text-5xl">{t.bookingProfile.title}</h2>
          <p className="mt-5 text-lg leading-8 text-ink/75">{t.bookingProfile.text}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {t.bookingProfile.highlights.map((highlight) => (
              <div key={highlight} className="flex items-center gap-3 rounded-xl border border-forest/10 bg-cream p-4">
                <Check className="text-gold" size={20} />
                <span className="font-semibold text-forest">{highlight}</span>
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a className="inline-flex justify-center rounded-xl border border-forest/20 px-5 py-4 font-semibold text-forest" href={BOOKING_PROFILE_URL} target="_blank" rel="noreferrer">{t.bookingProfile.cta}</a>
            <a className="inline-flex justify-center rounded-xl bg-forest px-5 py-4 font-semibold text-white" href="#/reservation">{t.bookingProfile.directCta}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroCarousel({ lang }) {
  const [index, setIndex] = useState(0);
  const slides = galleryImages.slice(0, 6);

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % slides.length), 4500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="h-full w-full">
      {slides.map((slide, slideIndex) => (
        <img
          key={slide.src}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${slideIndex === index ? 'opacity-100' : 'opacity-0'}`}
          src={slide.src}
          alt={slide.title[lang]}
        />
      ))}
    </div>
  );
}

function SearchBar({ t, apartments, initialCriteria = {}, onSearch }) {
  const [criteria, setCriteria] = useState({
    checkIn: initialCriteria.checkIn || '',
    checkOut: initialCriteria.checkOut || '',
    accommodationId: initialCriteria.accommodationId || '',
  });

  function updateCriteria(key, value) {
    setCriteria((current) => ({ ...current, [key]: value }));
  }

  function submitSearch(event) {
    event.preventDefault();
    saveAvailabilitySearch(criteria);
    if (onSearch) onSearch(criteria);
    window.location.hash = '/disponibilites';
  }

  return (
    <form className="grid gap-3 rounded-2xl bg-white p-4 shadow-soft md:grid-cols-[1fr_1fr_1.2fr_auto] md:items-end" onSubmit={submitSearch}>
      <Field label={t.search.arrival} type="date" value={criteria.checkIn} onChange={(event) => updateCriteria('checkIn', event.target.value)} />
      <Field label={t.search.departure} type="date" value={criteria.checkOut} onChange={(event) => updateCriteria('checkOut', event.target.value)} />
      <label className="grid gap-2 text-sm font-semibold text-forest">{t.search.accommodationType}
        <select className="h-12 rounded-xl border border-forest/15 bg-white px-3 text-ink" value={criteria.accommodationId} onChange={(event) => updateCriteria('accommodationId', event.target.value)}>
          <option value="">{t.search.all}</option>
          {apartments.map((item) => <option key={item.id} value={item.id}>{item.category}</option>)}
        </select>
      </label>
      <button className="h-12 rounded-xl bg-forest px-6 font-semibold text-white">{t.search.submit}</button>
    </form>
  );
}

function Field({ label, type = 'text', value, onChange, required = false }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-forest">{label}
      <input required={required} type={type} value={value} onChange={onChange} className="h-12 rounded-xl border border-forest/15 bg-white px-3 text-ink outline-none focus:border-gold" />
    </label>
  );
}

function Pillars({ t }) {
  const icons = [MapPin, ShieldCheck, Wifi, Sparkles];
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
      <div className="grid gap-4 md:grid-cols-4">
        {t.pillars.map(([title, text], index) => {
          const Icon = icons[index];
          return (
            <div key={title} className="rounded-xl border border-forest/10 bg-white p-5 shadow-sm">
              <Icon className="mb-5 text-gold" />
              <h3 className="font-display text-xl font-bold text-forest">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink/75">{text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function ApartmentCards({ t, lang, apartments }) {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionTitle eyebrow={t.apartments.eyebrow} title={t.apartments.title} />
        <div className="grid gap-6 md:grid-cols-3">
          {apartments.map((item) => <ApartmentCard key={item.id} t={t} lang={lang} item={item} />)}
        </div>
      </div>
    </section>
  );
}

function StayLogic({ t }) {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-start">
          <SectionTitle eyebrow={t.stayLogic.eyebrow} title={t.stayLogic.title} />
          <div className="grid gap-4 md:grid-cols-3">
            {t.stayLogic.items.map(([title, text]) => (
              <div key={title} className="rounded-xl border border-forest/10 bg-cream p-5">
                <div className="mb-5 h-1 w-12 rounded-full bg-gold" />
                <h3 className="font-display text-2xl font-bold text-forest">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/75">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function GalleryCarousel({ t, lang }) {
  const [index, setIndex] = useState(0);
  const current = galleryImages[index];

  function move(step) {
    setIndex((currentIndex) => (currentIndex + step + galleryImages.length) % galleryImages.length);
  }

  return (
    <section className="bg-cream py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <SectionTitle eyebrow={t.gallery.eyebrow} title={t.gallery.title} />
            <p className="max-w-xl leading-7 text-ink/75">{t.gallery.intro}</p>
            <div className="mt-6 flex gap-3">
              <button className="rounded-xl border border-forest/20 px-4 py-3 font-semibold text-forest" onClick={() => move(-1)}>{t.gallery.previous}</button>
              <button className="rounded-xl bg-forest px-4 py-3 font-semibold text-white" onClick={() => move(1)}>{t.gallery.next}</button>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl bg-white shadow-soft">
            <div className="relative aspect-[4/3] md:aspect-[16/9]">
              <img className="h-full w-full object-cover" src={current.src} alt={current.title[lang]} loading="lazy" />
              <div className="absolute bottom-4 left-4 right-4 max-w-md rounded-xl bg-white/92 p-4 backdrop-blur">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">{current.category[lang]}</p>
                <h3 className="mt-1 font-display text-2xl font-bold text-forest">{current.title[lang]}</h3>
              </div>
            </div>
            <div className="flex gap-2 overflow-x-auto p-3">
              {galleryImages.map((image, imageIndex) => (
                <button key={image.src} className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition ${imageIndex === index ? 'border-gold opacity-100' : 'border-transparent opacity-70 hover:opacity-100'}`} onClick={() => setIndex(imageIndex)} aria-label={image.title[lang]}>
                  <img className="h-full w-full object-cover" src={image.src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ApartmentCard({ t, lang, item }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-forest/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <div className="relative">
        <img className="h-72 w-full object-cover transition duration-500 group-hover:scale-[1.03]" src={item.images?.[0]} alt={item.name} loading="lazy" />
        <div className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-forest shadow-sm">{t.apartments.selected}</div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/55 to-transparent p-4 pt-16">
          <p className="inline-flex rounded-full bg-gold px-3 py-1 text-xs font-bold text-forest">{t.apartments.furnished}</p>
        </div>
      </div>
      <div className="grid gap-4 p-5">
        <div>
          <h3 className="font-display text-2xl font-bold text-forest">{item.category}</h3>
          <p className="mt-3 min-h-14 text-sm leading-6 text-ink/75">{item.short_description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(item.amenities || []).slice(0, 3).map((amenity) => <span key={amenity} className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-forest">{amenity}</span>)}
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-forest/10 pt-4">
          <p className="text-sm text-ink/60">{t.apartments.from}<br /><strong className="text-lg text-forest">{formatPrice(item.nightly_price, lang)}</strong></p>
          <a className="inline-flex shrink-0 justify-center rounded-xl bg-forest px-5 py-3 font-semibold text-white" href={`#/appartements/${item.slug}`}>{t.apartments.discover}</a>
        </div>
      </div>
    </article>
  );
}

function Trust({ t }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
      <SectionTitle eyebrow={t.trust.eyebrow} title={t.trust.title} />
      <div className="grid gap-6 md:grid-cols-[1.2fr_.8fr]">
        <div className="rounded-xl bg-forest p-6 text-white md:p-8">
          <div className="mb-4 flex gap-1 text-gold">{Array.from({ length: 5 }).map((_, index) => <Star key={index} fill="currentColor" size={20} />)}</div>
          <p className="font-display text-2xl leading-9">“{t.trust.quote}”</p>
          <p className="mt-5 text-white/70">{t.trust.author}</p>
        </div>
        <div className="grid gap-3">
          {t.trust.badges.map((badge) => <div key={badge} className="flex items-center gap-3 rounded-xl border border-forest/10 bg-white p-4"><Check className="text-gold" /> <span className="font-semibold text-forest">{badge}</span></div>)}
        </div>
      </div>
    </section>
  );
}

function FaqSection({ t, standalone = false }) {
  return (
    <section className={`mx-auto max-w-4xl px-4 ${standalone ? 'py-16' : 'pb-16'} md:px-6`}>
      <SectionTitle eyebrow={t.faq.eyebrow} title={t.faq.title} />
      <div className="grid gap-3">
        {t.faq.items.map(([question, answer]) => <Accordion key={question} question={question} answer={answer} />)}
      </div>
    </section>
  );
}

function Accordion({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-forest/10 bg-white">
      <button className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold text-forest" onClick={() => setOpen(!open)}>
        {question}<ChevronDown className={open ? 'rotate-180 transition' : 'transition'} />
      </button>
      {open && <p className="px-5 pb-5 leading-7 text-ink/75">{answer}</p>}
    </div>
  );
}

function ApartmentsPage({ t, lang, apartments }) {
  return <main className="mx-auto max-w-7xl px-4 py-12 md:px-6"><SectionTitle eyebrow={t.nav.apartments} title={t.apartments.pageTitle} /><div className="grid gap-6 md:grid-cols-3">{apartments.map((item) => <ApartmentCard key={item.id} t={t} lang={lang} item={item} />)}</div></main>;
}

function ApartmentDetail({ t, lang, apartment }) {
  function reserveApartment() {
    goToBooking({ accommodationId: apartment.id, accommodationSlug: apartment.slug, guests: 1 });
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 pb-28 md:px-6 md:pb-12">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_.8fr]">
        <div>
          <img className="h-[300px] w-full rounded-xl object-cover md:h-[460px]" src={apartment.images?.[0]} alt={apartment.name} />
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4">
            {(apartment.images || []).slice(1, 7).map((image) => <img key={image} className="h-32 w-full rounded-xl object-cover md:h-44" src={image} alt="" loading="lazy" />)}
          </div>
          <h1 className="mt-8 font-display text-4xl font-bold text-forest">{apartment.name}</h1>
          <p className="mt-4 text-lg leading-8 text-ink/75">{apartment.description}</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {(apartment.amenities || []).map((amenity) => <div key={amenity} className="flex items-center gap-3 rounded-xl bg-white p-4"><Check className="text-gold" /> {amenity}</div>)}
          </div>
          <div className="mt-8 rounded-xl bg-white p-6">
            <h2 className="font-display text-2xl font-bold text-forest">{t.detail.practical}</h2>
            <p className="mt-3 leading-7 text-ink/75">{t.detail.practicalText}</p>
          </div>
        </div>
        <BookingCard t={t} lang={lang} apartment={apartment} />
      </div>
      <button onClick={reserveApartment} className="fixed bottom-4 left-4 right-4 z-40 rounded-xl bg-forest px-5 py-4 text-center font-semibold text-white shadow-soft md:hidden">{t.detail.bookStay}</button>
    </main>
  );
}

function BookingCard({ t, lang, apartment }) {
  const [quote, setQuote] = useState({ checkIn: '', checkOut: '', guests: 1 });
  const nights = calculateNights(quote.checkIn, quote.checkOut);
  const hasInvalidDates = quote.checkIn && quote.checkOut && nights === 0;
  const stayTotal = apartment.nightly_price * nights;

  function updateQuote(key, value) {
    setQuote((current) => ({ ...current, [key]: value }));
  }

  function reserveWithQuote() {
    goToBooking({
      accommodationId: apartment.id,
      accommodationSlug: apartment.slug,
      checkIn: quote.checkIn,
      checkOut: quote.checkOut,
      guests: quote.guests,
    });
  }

  return (
    <aside className="h-fit rounded-xl bg-white p-5 shadow-soft lg:sticky lg:top-24">
      <p className="text-sm text-ink/60">{t.detail.from}</p>
      <p className="font-display text-3xl font-bold text-forest">{formatPrice(apartment.nightly_price, lang)} <span className="font-sans text-sm font-medium">{t.apartments.perNight}</span></p>
      <div className="mt-5 grid gap-3">
        <Field label={t.detail.arrival} type="date" value={quote.checkIn} onChange={(event) => updateQuote('checkIn', event.target.value)} />
        <Field label={t.detail.departure} type="date" value={quote.checkOut} onChange={(event) => updateQuote('checkOut', event.target.value)} />
        <Field label={t.detail.guests} type="number" value={quote.guests} onChange={(event) => updateQuote('guests', event.target.value)} />
      </div>
      <div className="mt-5 rounded-xl bg-cream p-4 text-sm text-ink/75">
        {nights > 0 ? (
          <div className="grid gap-2">
            <div className="flex justify-between gap-3"><span>{t.detail.nights}</span><strong className="text-forest">{nights}</strong></div>
            <div className="flex justify-between gap-3"><span>{formatPrice(apartment.nightly_price, lang)} x {nights}</span><strong className="text-forest">{formatPrice(stayTotal, lang)}</strong></div>
            <div className="border-t border-forest/10 pt-2 font-semibold text-forest">{t.detail.estimatedTotal} {formatPrice(stayTotal, lang)}</div>
          </div>
        ) : (
          <p className={hasInvalidDates ? 'font-semibold text-red-700' : ''}>{hasInvalidDates ? t.booking.invalidDates : t.detail.selectDates}</p>
        )}
      </div>
      <button onClick={reserveWithQuote} className="mt-5 inline-flex w-full justify-center rounded-xl bg-forest px-5 py-3 font-semibold text-white">{t.detail.bookStay}</button>
    </aside>
  );
}

function Availability({ t, lang, apartments }) {
  const [criteria, setCriteria] = useState(() => readStoredJson(AVAILABILITY_SEARCH_KEY, {}));
  const [availability, setAvailability] = useState([]);
  const canCheck = Boolean(criteria.checkIn && criteria.checkOut && calculateNights(criteria.checkIn, criteria.checkOut) > 0);

  useEffect(() => {
    if (!canCheck) {
      setAvailability([]);
      return;
    }
    const params = new URLSearchParams({ checkIn: criteria.checkIn, checkOut: criteria.checkOut });
    if (criteria.accommodationId) params.set('accommodationId', criteria.accommodationId);
    fetch(`${API_URL}/api/availability?${params.toString()}`)
      .then((response) => response.ok ? response.json() : [])
      .then((rows) => setAvailability(rows.map((item) => localizeApartment(item, lang))))
      .catch(() => setAvailability([]));
  }, [criteria, canCheck, lang]);

  const displayedApartments = canCheck ? availability : apartments;

  function reserveAvailable(item) {
    goToBooking({
      accommodationId: item.id,
      accommodationSlug: item.slug,
      checkIn: criteria.checkIn || '',
      checkOut: criteria.checkOut || '',
      guests: 1,
    });
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <SectionTitle eyebrow={t.availability.eyebrow} title={t.availability.title} />
      <SearchBar t={t} apartments={apartments} initialCriteria={criteria} onSearch={setCriteria} />
      {!canCheck && <p className="mt-5 rounded-xl bg-white p-4 text-ink/75">{t.availability.chooseDates}</p>}
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {displayedApartments.map((item) => (
          <AvailabilityCard key={item.id} t={t} lang={lang} item={item} canCheck={canCheck} onReserve={() => reserveAvailable(item)} />
        ))}
      </div>
    </main>
  );
}

function AvailabilityCard({ t, lang, item, canCheck, onReserve }) {
  const isAvailable = !canCheck || item.available;
  return (
    <article className="overflow-hidden rounded-xl border border-forest/10 bg-white shadow-sm">
      <img className="h-64 w-full object-cover" src={item.images?.[0]} alt={item.name} loading="lazy" />
      <div className="grid gap-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl font-bold text-forest">{item.category}</h3>
          {canCheck && <span className={`rounded-full px-3 py-1 text-xs font-bold ${isAvailable ? 'bg-forest text-white' : 'bg-red-100 text-red-800'}`}>{isAvailable ? t.availability.available : t.availability.unavailable}</span>}
        </div>
        <p className="text-sm leading-6 text-ink/75">{item.short_description}</p>
        <p className="font-semibold text-forest">{t.apartments.from} {formatPrice(item.nightly_price, lang)} {t.apartments.perNight}</p>
        {canCheck && item.estimatedTotal && <p className="rounded-xl bg-cream p-3 text-sm text-ink/75">{t.booking.total} <strong className="text-forest">{formatPrice(item.estimatedTotal, lang)}</strong></p>}
        <div className="grid gap-2">
          <a className="inline-flex justify-center rounded-xl border border-forest/20 px-5 py-3 font-semibold text-forest" href={`#/appartements/${item.slug}`}>{t.apartments.discover}</a>
          {canCheck && <button disabled={!isAvailable} className="rounded-xl bg-forest px-5 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:bg-forest/45" onClick={onReserve}>{t.availability.reserve}</button>}
        </div>
      </div>
    </article>
  );
}

function PaymentLogo({ method }) {
  if (method === 'orange_money') {
    return (
      <div className="mb-3 flex h-12 w-full items-center justify-center rounded-xl bg-[#ff7900] px-3 text-center text-sm font-black leading-tight text-white shadow-sm">
        Orange<br />Money
      </div>
    );
  }

  if (method === 'mtn_momo') {
    return (
      <div className="mb-3 flex h-12 w-full items-center justify-center rounded-xl bg-[#ffcc00] px-3 text-center text-sm font-black leading-tight text-[#1f1f1f] shadow-sm">
        MTN<br />MoMo
      </div>
    );
  }

  if (method === 'card') {
    return (
      <div className="mb-3 flex h-12 w-full items-center justify-center rounded-xl bg-[#1a1f71] px-3 text-center text-lg font-black italic tracking-wide text-white shadow-sm">
        VISA
      </div>
    );
  }

  return (
    <div className="mb-3 flex h-12 w-full items-center justify-center rounded-xl bg-cream text-forest">
      <Clock size={22} />
    </div>
  );
}

function Booking({ t, lang, apartments }) {
  const initialDraft = readStoredJson(BOOKING_DRAFT_KEY, {});
  const [form, setForm] = useState({
    accommodationId: initialDraft.accommodationId || apartments[0]?.id || 1,
    checkIn: initialDraft.checkIn || '',
    checkOut: initialDraft.checkOut || '',
    guests: initialDraft.guests || 1,
    firstName: '',
    lastName: '',
    email: '',
    whatsapp: '',
    arrivalTime: '',
    origin: '',
    comment: '',
    paymentMethod: 'mtn_momo',
    ticketDelivery: 'email',
    momoPhone: '',
    momoName: '',
    cardholder: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    onArrivalGuarantee: '',
    onArrivalNote: '',
    airportShuttle: false,
    laundry: false,
    specialRequest: '',
  });
  const [result, setResult] = useState(null);
  const selected = apartments.find((item) => item.id === Number(form.accommodationId)) || apartments[0];
  const nights = useMemo(() => calculateNights(form.checkIn, form.checkOut), [form.checkIn, form.checkOut]);
  const hasInvalidDates = form.checkIn && form.checkOut && nights === 0;
  const stayTotal = (selected?.nightly_price || 0) * nights;
  const optionsTotal = (form.airportShuttle ? 15000 : 0) + (form.laundry ? 5000 : 0);
  const total = stayTotal + optionsTotal;

  function update(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function buildPaymentDetails(values) {
    if (values.paymentMethod === 'mtn_momo' || values.paymentMethod === 'orange_money') {
      return {
        operator: values.paymentMethod === 'mtn_momo' ? 'MTN Mobile Money' : 'Orange Money',
        phone: values.momoPhone || values.whatsapp,
        accountName: values.momoName,
      };
    }
    if (values.paymentMethod === 'card') {
      const compactNumber = values.cardNumber.replace(/\s/g, '');
      return {
        cardholder: values.cardholder,
        last4: compactNumber.slice(-4),
        expiry: values.cardExpiry,
        testToken: `card_test_${compactNumber.slice(-4) || '0000'}`,
      };
    }
    return {
      guaranteeName: values.onArrivalGuarantee,
      note: values.onArrivalNote,
    };
  }

  useEffect(() => {
    const draft = readStoredJson(BOOKING_DRAFT_KEY, {});
    if (!draft.accommodationSlug) return;
    const draftedApartment = apartments.find((item) => item.slug === draft.accommodationSlug);
    if (!draftedApartment) return;
    setForm((current) => ({
      ...current,
      accommodationId: draftedApartment.id,
      checkIn: current.checkIn || draft.checkIn || '',
      checkOut: current.checkOut || draft.checkOut || '',
      guests: current.guests || draft.guests || 1,
    }));
  }, [apartments]);

  async function submit(event) {
    event.preventDefault();
    if (hasInvalidDates || nights === 0) {
      setResult({ message: t.booking.invalidDates });
      return;
    }
    const payload = {
      accommodationId: Number(form.accommodationId),
      checkIn: form.checkIn,
      checkOut: form.checkOut,
      guests: Number(form.guests),
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      whatsapp: form.whatsapp,
      arrivalTime: form.arrivalTime,
      origin: form.origin,
      comment: form.comment,
      paymentMethod: form.paymentMethod,
      paymentDetails: buildPaymentDetails(form),
      ticketDelivery: form.ticketDelivery,
      options: { airportShuttle: form.airportShuttle, laundry: form.laundry, specialRequest: form.specialRequest },
    };
    const response = await fetch(`${API_URL}/api/reservations`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const responseBody = await response.json();
    if (response.ok) localStorage.removeItem(BOOKING_DRAFT_KEY);
    setResult(responseBody);
  }

  return (
    <main className="bg-cream">
      <section className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
        <div className="mb-8 grid gap-5 lg:grid-cols-[1fr_.55fr] lg:items-end">
          <div>
            <SectionTitle eyebrow={t.booking.eyebrow} title={t.booking.title} />
            <p className="-mt-4 max-w-2xl text-lg leading-8 text-ink/75">{t.booking.intro}</p>
          </div>
          <div className="rounded-xl bg-forest p-5 text-white">
            <p className="text-sm text-white/65">{t.booking.summary}</p>
            <p className="mt-1 font-display text-2xl font-bold">{selected?.name}</p>
          </div>
        </div>

        <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[1fr_380px] lg:items-start">
          <div className="grid gap-6">
            <Panel title={t.booking.options}>
          <label className="grid gap-2 text-sm font-semibold text-forest">{t.booking.apartment}
            <select className="h-12 rounded-xl border border-forest/15 bg-white px-3" value={form.accommodationId} onChange={(event) => update('accommodationId', event.target.value)}>
              {apartments.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </label>
          <div className="grid gap-3 md:grid-cols-3"><Field required label={t.booking.arrival} type="date" value={form.checkIn} onChange={(e) => update('checkIn', e.target.value)} /><Field required label={t.booking.departure} type="date" value={form.checkOut} onChange={(e) => update('checkOut', e.target.value)} /><Field required label={t.booking.guests} type="number" value={form.guests} onChange={(e) => update('guests', e.target.value)} /></div>
          <label className="flex items-center gap-3 rounded-xl bg-cream p-4"><input type="checkbox" checked={form.airportShuttle} onChange={(e) => update('airportShuttle', e.target.checked)} /> {t.booking.shuttle}</label>
          <label className="flex items-center gap-3 rounded-xl bg-cream p-4"><input type="checkbox" checked={form.laundry} onChange={(e) => update('laundry', e.target.checked)} /> {t.booking.laundry}</label>
          <textarea className="min-h-24 rounded-xl border border-forest/15 p-3" placeholder={t.booking.specialRequest} value={form.specialRequest} onChange={(e) => update('specialRequest', e.target.value)} />
            </Panel>
            <Panel title={t.booking.info}>
          <div className="grid gap-3 md:grid-cols-2">
            <Field required label={t.booking.lastName} value={form.lastName} onChange={(e) => update('lastName', e.target.value)} />
            <Field required label={t.booking.firstName} value={form.firstName} onChange={(e) => update('firstName', e.target.value)} />
            <Field required label={t.booking.email} type="email" value={form.email} onChange={(e) => update('email', e.target.value)} />
            <Field required label={t.booking.whatsapp} value={form.whatsapp} onChange={(e) => update('whatsapp', e.target.value)} />
            <Field label={t.booking.arrivalTime} type="time" value={form.arrivalTime} onChange={(e) => update('arrivalTime', e.target.value)} />
            <Field label={t.booking.origin} value={form.origin} onChange={(e) => update('origin', e.target.value)} />
          </div>
          <textarea className="min-h-24 rounded-xl border border-forest/15 p-3" placeholder={t.booking.comment} value={form.comment} onChange={(e) => update('comment', e.target.value)} />
            </Panel>
            <Panel title={t.booking.payment}>
          <div className="grid gap-3 md:grid-cols-4">
            {[
              ['mtn_momo', 'MTN MoMo', MessageCircle],
              ['orange_money', 'Orange Money', MessageCircle],
              ['card', t.booking.card, CreditCard],
              ['on_arrival', t.booking.onArrival, Clock],
            ].map(([key, label, Icon]) => (
              <label key={key} className={`rounded-xl border p-4 ${form.paymentMethod === key ? 'border-gold bg-cream' : 'border-forest/10 bg-white'}`}>
                <input className="sr-only" type="radio" name="payment" checked={form.paymentMethod === key} onChange={() => update('paymentMethod', key)} />
                {key === 'on_arrival' ? <Icon className="mb-3 text-forest" /> : <PaymentLogo method={key} />}
                <span className="font-semibold">{label}</span>
              </label>
            ))}
          </div>
          <div className="rounded-xl border border-forest/10 bg-cream p-4">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-gold">{t.booking.paymentFormTitle}</p>
            {(form.paymentMethod === 'mtn_momo' || form.paymentMethod === 'orange_money') && (
              <div className="grid gap-3 md:grid-cols-2">
                <Field required label={t.booking.momoPhone} value={form.momoPhone} onChange={(e) => update('momoPhone', e.target.value)} />
                <Field required label={t.booking.momoName} value={form.momoName} onChange={(e) => update('momoName', e.target.value)} />
              </div>
            )}
            {form.paymentMethod === 'card' && (
              <div className="grid gap-3 md:grid-cols-2">
                <Field required label={t.booking.cardholder} value={form.cardholder} onChange={(e) => update('cardholder', e.target.value)} />
                <Field required label={t.booking.cardNumber} value={form.cardNumber} onChange={(e) => update('cardNumber', e.target.value)} />
                <Field required label={t.booking.cardExpiry} value={form.cardExpiry} onChange={(e) => update('cardExpiry', e.target.value)} />
                <Field required label={t.booking.cardCvv} value={form.cardCvv} onChange={(e) => update('cardCvv', e.target.value)} />
              </div>
            )}
            {form.paymentMethod === 'on_arrival' && (
              <div className="grid gap-3">
                <Field required label={t.booking.onArrivalGuarantee} value={form.onArrivalGuarantee} onChange={(e) => update('onArrivalGuarantee', e.target.value)} />
                <textarea className="min-h-24 rounded-xl border border-forest/15 bg-white p-3" placeholder={t.booking.onArrivalNote} value={form.onArrivalNote} onChange={(e) => update('onArrivalNote', e.target.value)} />
              </div>
            )}
          </div>
          <div className="grid gap-3">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-gold">{t.booking.ticketDelivery}</p>
            <div className="grid gap-3 md:grid-cols-3">
              {[
                ['email', t.booking.sendByEmail, Mail],
                ['whatsapp', t.booking.sendByWhatsapp, MessageCircle],
                ['both', t.booking.sendByBoth, Check],
              ].map(([key, label, Icon]) => (
                <label key={key} className={`flex items-center gap-3 rounded-xl border p-4 ${form.ticketDelivery === key ? 'border-gold bg-cream text-forest' : 'border-forest/10 bg-white text-ink/75'}`}>
                  <input className="sr-only" type="radio" name="ticketDelivery" checked={form.ticketDelivery === key} onChange={() => update('ticketDelivery', key)} />
                  <Icon size={20} className="text-forest" />
                  <span className="font-semibold">{label}</span>
                </label>
              ))}
            </div>
          </div>
            </Panel>
          </div>

          <aside className="grid gap-4 lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-xl bg-white shadow-soft">
              <img className="h-48 w-full object-cover" src={selected?.images?.[0]} alt={selected?.name} />
              <div className="grid gap-4 p-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">{t.booking.summary}</p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-forest">{selected?.name}</h2>
                </div>
                <div className="grid gap-3 rounded-xl bg-cream p-5 text-sm text-ink/75">
            {hasInvalidDates && <p className="font-semibold text-red-700">{t.booking.invalidDates}</p>}
            <div className="flex justify-between gap-3"><span>{t.booking.nightlyRate}</span><strong className="text-forest">{formatPrice(selected?.nightly_price || 0, lang)}</strong></div>
            <div className="flex justify-between gap-3"><span>{t.booking.nights}</span><strong className="text-forest">{nights}</strong></div>
            <div className="flex justify-between gap-3"><span>{t.booking.nightlyRate} x {nights}</span><strong className="text-forest">{formatPrice(stayTotal, lang)}</strong></div>
            <div className="flex justify-between gap-3"><span>{t.booking.optionsTotal}</span><strong className="text-forest">{formatPrice(optionsTotal, lang)}</strong></div>
                </div>
                <div className="rounded-xl bg-forest p-5 text-white">{t.booking.total} <strong className="block text-2xl">{formatPrice(total, lang)}</strong></div>
                <button disabled={hasInvalidDates || nights === 0} className="w-full rounded-xl bg-forest px-5 py-4 font-semibold text-white disabled:cursor-not-allowed disabled:bg-forest/50">{t.booking.confirm}</button>
              </div>
            </div>
            {result && (
              <div className="grid gap-4 rounded-xl border border-gold bg-white p-5">
                <div>
                  <h3 className="font-display text-2xl font-bold text-forest">{t.booking.received}</h3>
                  <p className="mt-2 text-ink/75">{result.notification?.message || result.message || t.booking.confirmation}</p>
                </div>
                {result.payment?.testEndpoint && (
                  <div className="rounded-xl bg-cream p-4 text-sm text-ink/75">
                    <p className="font-bold text-forest">{t.booking.sandboxPayment}</p>
                    <p className="mt-1 break-all">{result.payment.testEndpoint}</p>
                  </div>
                )}
                {result.notification?.endpoint && (
                  <div className="rounded-xl bg-cream p-4 text-sm text-ink/75">
                    <p className="font-bold text-forest">{t.booking.notificationEndpoint}</p>
                    <p className="mt-1 break-all">{result.notification.endpoint}</p>
                  </div>
                )}
                {result.ticket?.html && (
                  <details className="rounded-xl bg-cream p-4">
                    <summary className="cursor-pointer font-bold text-forest">{t.booking.ticketPreview}</summary>
                    <div className="mt-4 overflow-x-auto" dangerouslySetInnerHTML={{ __html: result.ticket.html }} />
                  </details>
                )}
              </div>
            )}
          </aside>
        </form>
      </section>
    </main>
  );
}

function Panel({ title, children }) {
  return <section className="grid gap-5 rounded-xl border border-forest/10 bg-white p-5 shadow-sm md:p-6"><h2 className="font-display text-2xl font-bold text-forest">{title}</h2>{children}</section>;
}

function Contact({ t }) {
  const primaryPhone = PHONE_NUMBERS[0];
  const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Residence%20Martha%20Borne%2015%20Mbalngon%20Haute%20Tension%20Yaounde%20Cameroon';

  return (
    <main className="bg-cream">
      <section className="relative overflow-hidden">
        <img className="absolute inset-0 h-full w-full object-cover" src={`${IMAGE_BASE}/Salon-appMartha.jpg`} alt={t.pages.contactTitle} />
        <div className="absolute inset-0 bg-gradient-to-r from-forest/90 via-forest/65 to-forest/20" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 text-white md:px-6 md:py-28">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-gold">{t.nav.contact}</p>
          <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight md:text-6xl">{t.pages.contactTitle}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/85">{t.pages.mapText}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a className="inline-flex justify-center rounded-xl bg-white px-5 py-4 font-semibold text-forest" href={`tel:${primaryPhone.replace(/[^\d+]/g, '')}`}>{t.pages.callNow}</a>
            <a className="inline-flex justify-center rounded-xl border border-white/25 bg-white/10 px-5 py-4 font-semibold text-white backdrop-blur" href={WHATSAPP_URL} target="_blank" rel="noreferrer">{t.pages.writeWhatsapp}</a>
            <a className="inline-flex justify-center rounded-xl border border-white/25 bg-white/10 px-5 py-4 font-semibold text-white backdrop-blur" href={mapsUrl} target="_blank" rel="noreferrer">{t.pages.itinerary}</a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="grid gap-4">
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <MapPin className="mb-4 text-gold" />
              <h2 className="font-display text-2xl font-bold text-forest">{t.pages.mapTitle}</h2>
              <p className="mt-3 leading-7 text-ink/75">{t.pages.address}</p>
            </div>
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <MessageCircle className="mb-4 text-gold" />
              <h2 className="font-display text-2xl font-bold text-forest">{t.pages.phoneTitle}</h2>
              <div className="mt-4 grid gap-2">
                {PHONE_NUMBERS.map((phone) => <a key={phone} className="rounded-xl bg-cream px-4 py-3 font-semibold text-forest underline-offset-4 hover:underline" href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</a>)}
              </div>
            </div>
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <Car className="mb-4 text-gold" />
              <h2 className="font-display text-2xl font-bold text-forest">{t.pages.whatsappTitle}</h2>
              <p className="mt-3 leading-7 text-ink/75">{t.pages.shuttle}</p>
              <a className="mt-5 inline-flex w-full justify-center rounded-xl bg-forest px-5 py-4 font-semibold text-white" href={WHATSAPP_URL} target="_blank" rel="noreferrer">{t.pages.writeWhatsapp}</a>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl bg-white shadow-soft">
            <div className="p-5 md:p-6">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">{t.pages.itinerary}</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-forest">{t.pages.mapTitle}</h2>
              <p className="mt-2 text-ink/75">{t.pages.mapText}</p>
            </div>
            <iframe
              className="h-[380px] w-full border-0 md:h-[560px]"
              title={t.pages.mapTitle}
              src={MAP_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

function SimplePage({ title, text }) {
  return <main className="mx-auto max-w-3xl px-4 py-16 md:px-6"><h1 className="font-display text-4xl font-bold text-forest">{title}</h1><p className="mt-5 text-lg leading-8 text-ink/75">{text}</p></main>;
}

function SectionTitle({ eyebrow, title }) {
  return <div className="mb-8"><p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-gold">{eyebrow}</p><h2 className="font-display text-3xl font-bold text-forest md:text-4xl">{title}</h2></div>;
}

function Footer({ t }) {
  return (
    <footer className="bg-forest px-4 py-10 text-white md:px-6">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-4">
        <div><BrandLogo footer /><p className="mt-4 text-white/70">{t.footer.tagline}</p></div>
        <div className="grid gap-2 text-white/80"><a href="#/faq">FAQ</a><a href="#/confidentialite">{t.footer.privacy}</a><a href="#/conditions">{t.footer.terms}</a><a href={BOOKING_PROFILE_URL} target="_blank" rel="noreferrer">{t.footer.booking}</a></div>
        <div className="grid gap-2 text-white/80">
          <p className="font-semibold text-white">{t.footer.phones}</p>
          {PHONE_NUMBERS.map((phone) => <a key={phone} href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</a>)}
        </div>
        <div className="text-white/80">{t.footer.payments}</div>
      </div>
    </footer>
  );
}

createRoot(document.getElementById('root')).render(<App />);
