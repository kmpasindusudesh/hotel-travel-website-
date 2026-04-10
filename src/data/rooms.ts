export interface Room {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  pricePerNight: number;
  sqft: number;
  maxGuests: number;
  beds: string;
  view: string;
  image: string;
  gallery: string[];
  amenities: string[];
  highlights: string[];
  category: 'suite' | 'family' | 'standard' | 'presidential';
}

export const rooms: Room[] = [
  {
    id: 'deluxe-suite',
    name: 'Deluxe Suite',
    shortDescription: 'Sweeping ocean views, king bed, and elegant furnishings in 650 sq ft of refined comfort.',
    description: `Escape into sophistication with our Deluxe Suite — a sanctuary of warmth and elegance perched above the azure ocean. Natural light floods the space through floor-to-ceiling windows, offering a breathtaking panorama that changes with every hour. The hand-carved king bed, draped in 600-thread-count Egyptian cotton, promises the most restful sleep. The marble-clad bathroom features a deep soaking tub and rainfall shower, stocked with bespoke amenity collections. A private balcony invites you to linger over your morning coffee as the tide rolls in below.`,
    pricePerNight: 299,
    sqft: 650,
    maxGuests: 2,
    beds: '1 King Bed',
    view: 'Ocean View',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&auto=format&fit=crop&q=80',
    ],
    amenities: [
      'Private Balcony',
      'Ocean View',
      'King Bed',
      'Marble Bathroom',
      'Soaking Tub',
      'Rainfall Shower',
      'Smart TV',
      'Mini Bar',
      'Nespresso Machine',
      'In-Room Safe',
      'High-Speed WiFi',
      'Air Conditioning',
      'Blackout Curtains',
      '24/7 Room Service',
    ],
    highlights: ['Ocean View', 'Private Balcony', 'Soaking Tub'],
    category: 'suite',
  },
  {
    id: 'family-room',
    name: 'Family Room',
    shortDescription: 'Spacious 450 sq ft with 2 queen beds, city views, and thoughtful amenities for the whole family.',
    description: `Designed with families in mind, our Family Room offers ample space and every comfort your loved ones deserve. Two plush queen beds ensure everyone sleeps soundly, while a dedicated workspace and entertainment zone keep all ages happy. The expansive city view from your private balcony gives children something to marvel at, and the spacious bathroom with walk-in shower offers practicality without sacrificing style. A complimentary welcome basket with age-appropriate treats greets every family on arrival.`,
    pricePerNight: 199,
    sqft: 450,
    maxGuests: 4,
    beds: '2 Queen Beds',
    view: 'City View',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=1200&auto=format&fit=crop&q=80',
    ],
    amenities: [
      'City View',
      'Private Balcony',
      '2 Queen Beds',
      'Walk-in Shower',
      'Family Welcome Basket',
      'Smart TV',
      'Board Games',
      'Mini Bar',
      'High-Speed WiFi',
      'Air Conditioning',
      'Interconnecting Door Option',
      '24/7 Room Service',
    ],
    highlights: ['Sleeps 4', 'City Balcony', 'Family Amenities'],
    category: 'family',
  },
  {
    id: 'standard-king',
    name: 'Standard King',
    shortDescription: 'A tranquil garden retreat with king bed, 350 sq ft of refined comfort at exceptional value.',
    description: `The Standard King room is proof that understated elegance never goes out of style. A lush garden view frames your stay in natural beauty, while the generous king bed—dressed in premium linens—ensures you wake refreshed. The streamlined bathroom features a power shower and premium toiletries, while thoughtful touches like blackout drapes and a dedicated workspace make both leisure and business guests feel right at home. An ideal choice for solo travellers and couples seeking quality at a smart price.`,
    pricePerNight: 159,
    sqft: 350,
    maxGuests: 2,
    beds: '1 King Bed',
    view: 'Garden View',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1630699144867-37acec02df98?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?w=1200&auto=format&fit=crop&q=80',
    ],
    amenities: [
      'Garden View',
      'King Bed',
      'Power Shower',
      'Smart TV',
      'Work Desk',
      'Mini Bar',
      'High-Speed WiFi',
      'Air Conditioning',
      'Blackout Curtains',
      'In-Room Safe',
      '24/7 Room Service',
    ],
    highlights: ['Garden View', 'King Bed', 'Great Value'],
    category: 'standard',
  },
  {
    id: 'presidential-suite',
    name: 'Presidential Suite',
    shortDescription: 'The pinnacle of luxury — 1,200 sq ft of ocean-facing opulence with private jacuzzi and butler service.',
    description: `The Presidential Suite is an experience without parallel. Spanning 1,200 square feet across two levels, this crown jewel of the hotel commands the most dramatic ocean panoramas available. A private infinity jacuzzi on the terrace invites stargazing over the sea. Inside, a grand living room with curated art, a fully equipped dining area for private entertaining, and a master bedroom with a bespoke four-poster bed await. A dedicated butler is available around the clock, and the marble bathroom — with steam shower, double vanity, and heated floors — rivals the finest spas. Arrive as a guest; leave as a legend.`,
    pricePerNight: 599,
    sqft: 1200,
    maxGuests: 4,
    beds: '1 King Bed + Living Room Sofa',
    view: 'Panoramic Ocean View',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1560347976-5d9a4a7a8673?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1596701062351-8c2c14d1fdd0?w=1200&auto=format&fit=crop&q=80',
    ],
    amenities: [
      'Panoramic Ocean View',
      'Private Terrace Jacuzzi',
      'Butler Service',
      'King Bed',
      'Separate Living Room',
      'Private Dining Area',
      'Steam Shower',
      'Double Vanity',
      'Heated Bathroom Floors',
      'Premium Mini Bar',
      'Grand Smart TV (75")',
      'Bose Sound System',
      'Pillow Menu',
      'High-Speed WiFi',
      'Air Conditioning',
      'In-Room Dining 24/7',
      'Turndown Service',
      'Complimentary Champagne',
    ],
    highlights: ['Private Jacuzzi', 'Butler Service', 'Ocean Panorama'],
    category: 'presidential',
  },
];

export function getRoomById(id: string): Room | undefined {
  return rooms.find((r) => r.id === id);
}
