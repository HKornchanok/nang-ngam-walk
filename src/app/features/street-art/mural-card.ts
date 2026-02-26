import { Component, input } from '@angular/core';
import { Mural } from '../../models/mural.model';

@Component({
  selector: 'app-mural-card',
  template: `<div class="bg-surface rounded-card shadow-card p-4">{{ mural().name.th }}</div>`,
})
export class MuralCard {
  mural = input.required<Mural>();
}
