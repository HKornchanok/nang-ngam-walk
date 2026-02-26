import { signal } from '@angular/core';
import { BilingualText } from '../models/poi.model';

export type Language = 'th' | 'en';

export const currentLanguage = signal<Language>('th');

export function t(text: BilingualText): string {
  return text[currentLanguage()];
}

export function tLang(text: BilingualText, lang: Language): string {
  return text[lang];
}
