import { BilingualText } from './poi.model';

export interface Mural {
  id: string;
  name: BilingualText;
  description: BilingualText;
  artist?: BilingualText;
  story: BilingualText;
  coordinates: [number, number];
  photos: string[];
  beforePhoto?: string;
  afterPhoto?: string;
  year?: number;
  tags: string[];
}
