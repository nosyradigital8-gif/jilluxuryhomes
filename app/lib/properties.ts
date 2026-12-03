export type Property = {
  slug: string;
  name: string;
  location: string;
  area: string;
  rating: string;
  rate: string;
  priceNote: string;
  image: string;
  description: string;
  bedrooms: number;
  bathrooms: number;
  guests: number;
  highlights: string[];
  amenities: string[];
  availability: string[];
};

export const properties: Property[] = [
  {
    slug: '3-bedroom-luxury-home-oyarifa', name: '3-Bedroom Luxury Home', location: 'Rehoboth Courts, Oyarifa', area: 'Oyarifa, Accra', rating: '4.8 stars · 20 reviews', rate: 'Enquire for rate', priceNote: 'Rate confirmed for your dates', bedrooms: 3, bathrooms: 3, guests: 6,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    description: 'A spacious furnished home for families, groups and longer Accra stays, set within the calm and secure Rehoboth Courts community.',
    highlights: ['Spacious three-bedroom layout', 'Secure gated community', 'Ideal for families and groups', 'Direct host support on WhatsApp'],
    amenities: ['Fully furnished living room', 'Equipped kitchen', 'Fresh linen', 'Wi-Fi available on request', 'Self check-in support', 'Airport pickup on request'], availability: ['12–15 Dec 2026', '18–22 Dec 2026'],
  },
  {
    slug: '2-bedroom-apartment-oyarifa', name: '2-Bedroom Apartment', location: 'Oyarifa', area: 'Oyarifa, Accra', rating: '5.0 stars · 4 reviews', rate: 'From $40/night', priceNote: 'Final rate depends on dates', bedrooms: 2, bathrooms: 2, guests: 4,
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85',
    description: 'A comfortable two-bedroom base for couples, small families and business travellers who want a relaxed stay in Oyarifa.',
    highlights: ['Two private bedrooms', 'Comfortable furnished lounge', 'Convenient Oyarifa location', 'Flexible short and long stays'],
    amenities: ['Fully furnished living room', 'Equipped kitchen', 'Fresh linen', 'Parking available', 'Self check-in support', 'Housekeeping on request'], availability: ['Available most weekends', 'Ask about December dates'],
  },
  {
    slug: 'ground-floor-apartment-spintex', name: 'Ground Floor Apartment', location: 'Spintex', area: 'Spintex, Accra', rating: '4.79 stars · 24 reviews', rate: 'From $50/night', priceNote: 'Final rate depends on dates', bedrooms: 2, bathrooms: 2, guests: 4,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=85',
    description: 'An easy-access ground floor apartment in Spintex, designed for guests who value convenience, comfort and responsive hosting.',
    highlights: ['Easy ground floor access', 'Two-bedroom comfort', 'Well-connected Spintex location', 'Good fit for short stays'],
    amenities: ['Fully furnished living room', 'Equipped kitchen', 'Fresh linen', 'Parking available', 'Fast WhatsApp support', 'Airport pickup on request'], availability: ['04–07 Jan 2027', 'Ask about December dates'],
  },
  {
    slug: 'top-floor-apartment-spintex', name: 'Top Floor Apartment', location: 'Spintex', area: 'Spintex, Accra', rating: '4.47 stars · 19 reviews', rate: 'From $55/night', priceNote: 'Final rate depends on dates', bedrooms: 2, bathrooms: 2, guests: 4,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
    description: 'A bright top floor apartment in Spintex for guests who want a polished, fully furnished space with room to settle in.',
    highlights: ['Bright top floor setting', 'Two-bedroom layout', 'Convenient Spintex base', 'Great for couples or small groups'],
    amenities: ['Fully furnished living room', 'Equipped kitchen', 'Fresh linen', 'Parking available', 'Self check-in support', 'Long-stay rates on request'], availability: ['Available from 10 Dec 2026', 'Ask about January dates'],
  },
];

export function getProperty(slug: string) { return properties.find((property) => property.slug === slug); }
