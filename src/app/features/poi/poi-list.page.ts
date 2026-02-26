import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PoiService } from '../../services/poi.service';
import { IconBadge } from '../../ui/icon-badge';
import { t } from '../../utils/i18n.utils';
import { BilingualText, PoiCategory } from '../../models/poi.model';

@Component({
  selector: 'app-poi-list-page',
  imports: [RouterLink, IconBadge],
  template: `
    <div class="max-w-7xl mx-auto px-4 py-6">
      <h1 class="text-2xl font-bold text-text mb-6">
        จุดสนใจบนถนนนางงาม
      </h1>

      <div class="flex gap-2 mb-6 overflow-x-auto pb-2">
        <button
          (click)="poiService.setFilter(null)"
          class="px-3 py-1 rounded-badge text-sm bg-primary text-white"
        >
          ทั้งหมด
        </button>
        @for (cat of categories; track cat) {
          <button
            (click)="poiService.setFilter(cat)"
            class="px-3 py-1 rounded-badge text-sm bg-secondary text-text hover:bg-secondary-dark"
          >
            {{ cat }}
          </button>
        }
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        @for (poi of poiService.filteredPois(); track poi.id) {
          <a
            [routerLink]="['/pois', poi.id]"
            class="block bg-surface rounded-card shadow-card p-4 hover:shadow-panel transition-shadow"
          >
            <div
              class="h-32 bg-secondary-light rounded mb-3 flex items-center justify-center text-3xl"
            >
              📍
            </div>
            <app-icon-badge [category]="poi.category" />
            <h3 class="mt-2 font-bold text-text">
              {{ resolve(poi.name) }}
            </h3>
            <p class="text-sm text-text-muted mt-1 line-clamp-2">
              {{ resolve(poi.description) }}
            </p>
          </a>
        }
      </div>
    </div>
  `,
})
export default class PoiListPage {
  readonly poiService = inject(PoiService);
  readonly categories: PoiCategory[] = [
    'food',
    'art',
    'temple',
    'history',
    'cafe',
    'shop',
  ];

  resolve(text: BilingualText): string {
    return t(text);
  }
}
