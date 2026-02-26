import { Component } from '@angular/core';
import { currentLanguage, Language } from '../utils/i18n.utils';

@Component({
  selector: 'app-language-toggle',
  template: `
    <button
      (click)="toggle()"
      class="px-2 py-1 rounded-button border border-border text-sm font-medium bg-surface hover:bg-secondary transition-colors"
    >
      {{ currentLanguage() === 'th' ? 'EN' : 'TH' }}
    </button>
  `,
})
export class LanguageToggle {
  readonly currentLanguage = currentLanguage;

  toggle(): void {
    const next: Language = currentLanguage() === 'th' ? 'en' : 'th';
    currentLanguage.set(next);
  }
}
