import { Component, input } from '@angular/core';
import { Poi } from '../../models/poi.model';

@Component({
  selector: 'app-poi-card',
  template: `<div class="bg-surface rounded-card shadow-card p-4">{{ poi().name.th }}</div>`,
})
export class PoiCard {
  poi = input.required<Poi>();
}
