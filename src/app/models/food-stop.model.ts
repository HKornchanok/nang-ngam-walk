import { BilingualText, PriceRange } from './poi.model';

export interface FoodStop {
  id: string;
  name: BilingualText;
  description: BilingualText;
  dishName: BilingualText;
  photo: string;
  price: string;
  priceRange: PriceRange;
  recommendation: BilingualText;
  rating: number;
  mustTry: boolean;
  coordinates: [number, number];
  openingHours?: string;
  order: number;
  tags: string[];
}

export interface FoodTrail {
  name: BilingualText;
  description: BilingualText;
  estimatedTime: string;
  estimatedBudget: BilingualText;
  stops: FoodStop[];
}
