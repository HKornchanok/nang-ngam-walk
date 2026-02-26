import { Component } from '@angular/core';
import { t } from '../../utils/i18n.utils';
import { BilingualText } from '../../models/poi.model';
import { RatingStars } from '../../ui/rating-stars';
import foodTrailData from '../../../assets/data/food-trail.json';

@Component({
  selector: 'app-food-trail-page',
  imports: [RatingStars],
  template: `
    <div class="max-w-3xl mx-auto px-4 py-6">
      <h1 class="text-2xl font-bold text-text mb-2">
        {{ resolve(foodTrail.name) }}
      </h1>
      <p class="text-text-muted mb-1">
        {{ resolve(foodTrail.description) }}
      </p>
      <div class="flex gap-4 text-sm text-text-muted mb-6">
        <span>⏱ {{ foodTrail.estimatedTime }}</span>
        <span>💰 {{ resolve(foodTrail.estimatedBudget) }}</span>
      </div>

      <div class="space-y-4">
        @for (stop of foodTrail.stops; track stop.id) {
          <div class="bg-surface rounded-card shadow-card p-4 flex gap-4">
            <div
              class="w-16 h-16 bg-secondary-light rounded-card shrink-0 flex items-center justify-center text-2xl"
            >
              🍜
            </div>
            <div class="flex-1">
              <div class="flex items-center gap-2">
                <span
                  class="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-badge"
                >
                  #{{ stop.order }}
                </span>
                <h3 class="font-bold text-text">
                  {{ resolve(stop.name) }}
                </h3>
              </div>
              <p class="text-sm text-text-muted mt-1">
                {{ resolve(stop.dishName) }} — {{ stop.price }}
              </p>
              <div class="flex items-center gap-2 mt-1">
                <app-rating-stars [rating]="stop.rating" />
                @if (stop.mustTry) {
                  <span class="text-xs text-primary font-medium"
                    >⭐ Must Try</span
                  >
                }
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `,
})
export default class FoodTrailPage {
  readonly foodTrail = foodTrailData as any;

  resolve(text: BilingualText): string {
    return t(text);
  }
}
