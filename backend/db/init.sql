CREATE TABLE IF NOT EXISTS accommodations (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  short_description TEXT NOT NULL,
  description TEXT NOT NULL,
  nightly_price INTEGER NOT NULL,
  max_guests INTEGER NOT NULL,
  bedrooms INTEGER NOT NULL,
  amenities TEXT[] NOT NULL DEFAULT '{}',
  images TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reservations (
  id SERIAL PRIMARY KEY,
  accommodation_id INTEGER NOT NULL REFERENCES accommodations(id),
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  guests INTEGER NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  arrival_time TEXT,
  origin TEXT,
  comment TEXT,
  options JSONB NOT NULL DEFAULT '{}'::jsonb,
  payment_method TEXT NOT NULL,
  payment_status TEXT NOT NULL DEFAULT 'pending',
  total_amount INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'confirmed',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS channel_links (
  id SERIAL PRIMARY KEY,
  accommodation_id INTEGER NOT NULL REFERENCES accommodations(id),
  channel_name TEXT NOT NULL,
  ical_url TEXT NOT NULL,
  sync_direction TEXT NOT NULL DEFAULT 'two_way',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO accommodations (slug, name, category, short_description, description, nightly_price, max_guests, bedrooms, amenities, images)
VALUES
('studio-premium', 'Studio Premium Martha', 'Studio', 'Un cocon moderne pour séjour professionnel ou court passage à Yaoundé.', 'Studio lumineux avec cuisine équipée, espace nuit confortable, WiFi haut débit, Smart TV et service de sécurité 24h/7j. Idéal pour voyageurs solo, couples et missions courtes.', 25000, 2, 1, ARRAY['WiFi haut débit','Smart TV / Netflix','Climatisation','Cuisine équipée','Parking sécurisé','Ménage'], ARRAY['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80','https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80','https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1400&q=80'])
ON CONFLICT (slug) DO NOTHING;

INSERT INTO accommodations (slug, name, category, short_description, description, nightly_price, max_guests, bedrooms, amenities, images)
VALUES
('appartement-1-chambre', 'Appartement Exécutif 1 Chambre', 'Appartement 1 chambre', 'Plus d''espace, plus d''intimité, avec le standing d''une résidence hôtelière.', 'Appartement entièrement meublé avec salon, chambre séparée, cuisine fonctionnelle et équipements premium. Conçu pour les séjours d''affaires, couples et longs séjours.', 40000, 3, 1, ARRAY['Salon privé','WiFi haut débit','Smart TV / Netflix','Climatisation','Cuisine équipée','Blanchisserie sur demande'], ARRAY['https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1400&q=80','https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=1400&q=80','https://images.unsplash.com/photo-1560448075-bb485b067938?auto=format&fit=crop&w=1400&q=80'])
ON CONFLICT (slug) DO NOTHING;

INSERT INTO accommodations (slug, name, category, short_description, description, nightly_price, max_guests, bedrooms, amenities, images)
VALUES
('appartement-2-chambres', 'Appartement Familial 2 Chambres', 'Appartement 2 chambres', 'Un espace confortable et sécurisé pour familles, équipes et diaspora.', 'Appartement spacieux avec deux chambres, salon, cuisine équipée, parking sécurisé et assistance disponible. Parfait pour les familles, déplacements collectifs et séjours prolongés.', 60000, 5, 2, ARRAY['2 chambres','Salon familial','WiFi haut débit','Smart TV / Netflix','Cuisine équipée','Parking sécurisé','Sécurité 24h/7j'], ARRAY['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80','https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80','https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80'])
ON CONFLICT (slug) DO NOTHING;
