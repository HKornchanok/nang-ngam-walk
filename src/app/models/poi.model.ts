export type PoiCategory = 'food' | 'art' | 'temple' | 'history' | 'cafe' | 'shop';
export type PriceRange = '฿' | '฿฿' | '฿฿฿';

export interface BilingualText {
  th: string;
  en: string;
}

export interface Poi {
  id: string;
  name: BilingualText;
  description: BilingualText;
  category: PoiCategory;
  coordinates: [number, number]; // [lng, lat]
  photos: string[];
  streetViewHeading?: number;
  openingHours?: string;
  priceRange?: PriceRange;
  mustTry?: boolean;
  tags: string[];
}
