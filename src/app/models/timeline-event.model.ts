import { BilingualText } from './poi.model';

export interface TimelineEvent {
  id: string;
  year: number;       // Buddhist era (พ.ศ.)
  yearCE: number;     // Common era
  title: BilingualText;
  description: BilingualText;
  photo?: string;
  photoThen?: string;
  photoNow?: string;
  era: 'early' | 'colonial' | 'modern' | 'revival';
  tags: string[];
}
