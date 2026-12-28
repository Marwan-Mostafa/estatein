/** Estatein is fictional, so the map opens the city, not the address. */
export const OFFICES = [
  {
    id: 'headquarters',
    region: 'regional',
    email: 'info@estatein.com',
    phone: '+1 (123) 456-7890',
    map: 'Metropolis, Illinois',
  },
  {
    id: 'regional',
    region: 'regional',
    email: 'regional@estatein.com',
    phone: '+1 (123) 628-7890',
    map: 'Metropolis, Illinois',
  },
  {
    id: 'cairo',
    region: 'international',
    email: 'cairo@estatein.com',
    phone: '+20 (2) 1234-5678',
    map: 'New Cairo, Egypt',
  },
  {
    id: 'dubai',
    region: 'international',
    email: 'dubai@estatein.com',
    phone: '+971 (4) 123-4567',
    map: 'Dubai Marina, Dubai',
  },
];

export const phoneLink = (phone) => `tel:${phone.replace(/[^+\d]/g, '')}`;

export const mapLink = (place) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
