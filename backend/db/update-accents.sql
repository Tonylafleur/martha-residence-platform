UPDATE accommodations
SET short_description = 'Un cocon moderne pour séjour professionnel ou court passage à Yaoundé.',
    description = 'Studio lumineux avec cuisine équipée, espace nuit confortable, WiFi haut débit, Smart TV et service de sécurité 24h/7j. Idéal pour voyageurs solo, couples et missions courtes.',
    amenities = ARRAY['WiFi haut débit','Smart TV / Netflix','Climatisation','Cuisine équipée','Parking sécurisé','Ménage']
WHERE slug = 'studio-premium';

UPDATE accommodations
SET name = 'Appartement Exécutif 1 Chambre',
    short_description = 'Plus d''espace, plus d''intimité, avec le standing d''une résidence hôtelière.',
    description = 'Appartement entièrement meublé avec salon, chambre séparée, cuisine fonctionnelle et équipements premium. Conçu pour les séjours d''affaires, couples et longs séjours.',
    amenities = ARRAY['Salon privé','WiFi haut débit','Smart TV / Netflix','Climatisation','Cuisine équipée','Blanchisserie sur demande']
WHERE slug = 'appartement-1-chambre';

UPDATE accommodations
SET short_description = 'Un espace confortable et sécurisé pour familles, équipes et diaspora.',
    description = 'Appartement spacieux avec deux chambres, salon, cuisine équipée, parking sécurisé et assistance disponible. Parfait pour les familles, déplacements collectifs et séjours prolongés.',
    amenities = ARRAY['2 chambres','Salon familial','WiFi haut débit','Smart TV / Netflix','Cuisine équipée','Parking sécurisé','Sécurité 24h/7j']
WHERE slug = 'appartement-2-chambres';
