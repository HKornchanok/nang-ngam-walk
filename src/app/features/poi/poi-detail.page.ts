import { Component, inject, computed } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { PoiService } from '../../services/poi.service';
import { IconBadge } from '../../ui/icon-badge';
import { t } from '../../utils/i18n.utils';
import { BilingualText } from '../../models/poi.model';

@Component({
  selector: 'app-poi-detail-page',
  imports: [RouterLink, IconBadge],
  template: `
    <div class="max-w-3xl mx-auto px-4 py-6">
      <a
        routerLink="/pois"
        class="text-accent hover:underline text-sm mb-4 inline-block"
        >← กลับไปรายการ</a
      >

      @if (poi(); as poi) {
        <div class="bg-surface rounded-card shadow-card p-6">
          <div
            class="h-48 bg-secondary-light rounded-card mb-4 flex items-center justify-center text-5xl"
          >
            📍
          </div>
          <app-icon-badge [category]="poi.category" />
          <h1 class="text-2xl font-bold text-text mt-3">
            {{ resolve(poi.name) }}
          </h1>
          <p class="text-text-light mt-3 leading-relaxed">
            {{ resolve(poi.description) }}
          </p>

          @if (poi.openingHours) {
            <p class="mt-4 text-sm text-text-muted">
              🕐 {{ poi.openingHours }}
            </p>
          }
          @if (poi.priceRange) {
            <p class="mt-1 text-sm text-text-muted">
              💰 {{ poi.priceRange }}
            </p>
          }
          @if (poi.mustTry) {
            <span
              class="inline-block mt-3 px-3 py-1 bg-primary text-white text-xs rounded-badge font-medium"
            >
              ⭐ Must Try!
            </span>
          }
        </div>
      } @else {
        <p class="text-text-muted">ไม่พบข้อมูลจุดสนใจ</p>
      }
    </div>
  `,
})
export default class PoiDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly poiService = inject(PoiService);

  private readonly poiId = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('id'))),
  );

  readonly poi = computed(() => {
    const id = this.poiId();
    return id ? (this.poiService.getById(id) ?? null) : null;
  });

  resolve(text: BilingualText): string {
    return t(text);
  }
}
