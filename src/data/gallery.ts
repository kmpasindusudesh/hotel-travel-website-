export interface GalleryImage {
  id: string;
  src: string;
  thumb: string;
  alt: string;
  category: GalleryCategory;
  width: number;
  height: number;
}

export type GalleryCategory =
  | 'all'
  | 'exterior'
  | 'rooms'
  | 'restaurant'
  | 'pool'
  | 'spa'
  | 'attractions';

export const galleryCategories: { value: GalleryCategory; label: string }[] = [
  { value: 'all', label: 'All Photos' },
  { value: 'exterior', label: 'Hotel Exterior' },
  { value: 'rooms', label: 'Rooms & Suites' },
  { value: 'restaurant', label: 'Restaurant' },
  { value: 'pool', label: 'Pool & Beach' },
  { value: 'spa', label: 'Spa & Wellness' },
  { value: 'attractions', label: 'Local Attractions' },
];

export const galleryImages: GalleryImage[] = [
  // Exterior
  {
    id: 'ext-1',
    src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&auto=format&fit=crop&q=70',
    alt: 'Grand Luxe Hotel facade at golden hour',
    category: 'exterior',
    width: 1200,
    height: 800,
  },
  {
    id: 'ext-2',
    src: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&auto=format&fit=crop&q=70',
    alt: 'Hotel entrance with palm trees and fountain',
    category: 'exterior',
    width: 1200,
    height: 900,
  },
  {
    id: 'ext-3',
    src: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&auto=format&fit=crop&q=70',
    alt: 'Aerial view of the resort at sunset',
    category: 'exterior',
    width: 1200,
    height: 750,
  },
  // Rooms
  {
    id: 'room-1',
    src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&auto=format&fit=crop&q=70',
    alt: 'Deluxe Suite with ocean view',
    category: 'rooms',
    width: 1200,
    height: 800,
  },
  {
    id: 'room-2',
    src: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&auto=format&fit=crop&q=70',
    alt: 'Presidential Suite living room',
    category: 'rooms',
    width: 1200,
    height: 900,
  },
  {
    id: 'room-3',
    src: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&auto=format&fit=crop&q=70',
    alt: 'Family Room with city view',
    category: 'rooms',
    width: 1200,
    height: 800,
  },
  {
    id: 'room-4',
    src: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&auto=format&fit=crop&q=70',
    alt: 'Standard King room',
    category: 'rooms',
    width: 1200,
    height: 750,
  },
  {
    id: 'room-5',
    src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&auto=format&fit=crop&q=70',
    alt: 'Luxury bathroom with soaking tub',
    category: 'rooms',
    width: 1200,
    height: 900,
  },
  // Restaurant
  {
    id: 'rest-1',
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&auto=format&fit=crop&q=70',
    alt: 'Fine dining restaurant interior',
    category: 'restaurant',
    width: 1200,
    height: 800,
  },
  {
    id: 'rest-2',
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&auto=format&fit=crop&q=70',
    alt: 'Restaurant terrace with ocean views',
    category: 'restaurant',
    width: 1200,
    height: 800,
  },
  {
    id: 'rest-3',
    src: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&auto=format&fit=crop&q=70',
    alt: 'Gourmet cuisine by Chef Lucas',
    category: 'restaurant',
    width: 1200,
    height: 900,
  },
  // Pool
  {
    id: 'pool-1',
    src: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&auto=format&fit=crop&q=70',
    alt: 'Infinity pool overlooking the ocean',
    category: 'pool',
    width: 1200,
    height: 800,
  },
  {
    id: 'pool-2',
    src: 'https://images.unsplash.com/photo-1561501900-3701fa6a0864?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1561501900-3701fa6a0864?w=600&auto=format&fit=crop&q=70',
    alt: 'Pool bar and lounge area',
    category: 'pool',
    width: 1200,
    height: 750,
  },
  {
    id: 'pool-3',
    src: 'https://images.unsplash.com/photo-1540202403-b7abd6747a18?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1540202403-b7abd6747a18?w=600&auto=format&fit=crop&q=70',
    alt: 'Private beach access at sunset',
    category: 'pool',
    width: 1200,
    height: 900,
  },
  // Spa
  {
    id: 'spa-1',
    src: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&auto=format&fit=crop&q=70',
    alt: 'Serene spa treatment room',
    category: 'spa',
    width: 1200,
    height: 800,
  },
  {
    id: 'spa-2',
    src: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600&auto=format&fit=crop&q=70',
    alt: 'Wellness center and yoga studio',
    category: 'spa',
    width: 1200,
    height: 900,
  },
  // Attractions
  {
    id: 'attr-1',
    src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=70',
    alt: 'Local beach paradise',
    category: 'attractions',
    width: 1200,
    height: 800,
  },
  {
    id: 'attr-2',
    src: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=600&auto=format&fit=crop&q=70',
    alt: 'City skyline at night',
    category: 'attractions',
    width: 1200,
    height: 900,
  },
  {
    id: 'attr-3',
    src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&auto=format&fit=crop&q=70',
    alt: 'Scenic hiking trails nearby',
    category: 'attractions',
    width: 1200,
    height: 800,
  },
];
