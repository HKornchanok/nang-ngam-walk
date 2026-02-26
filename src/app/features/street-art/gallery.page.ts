import { Component } from '@angular/core';
import { t } from '../../utils/i18n.utils';
import { BilingualText } from '../../models/poi.model';
import { Mural } from '../../models/mural.model';
import murals from '../../../assets/data/murals.json';

@Component({
  selector: 'app-gallery-page',
  template: `
    <div class="max-w-7xl mx-auto px-4 py-6">
      <h1 class="text-2xl font-bold text-text mb-2">
        แกลเลอรี Street Art
      </h1>
      <p class="text-text-muted mb-6">
        ผลงานศิลปะบนผนังตึกถนนนางงาม
      </p>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
        @for (mural of muralList; track mural.id) {
          <div class="bg-surface rounded-card shadow-card overflow-hidden">
            <div
              class="h-48 bg-accent/10 flex items-center justify-center text-5xl"
            >
              🎨
            </div>
            <div class="p-4">
              <h3 class="font-bold text-text text-lg">
                {{ resolve(mural.name) }}
              </h3>
              <p class="text-text-muted text-sm mt-2">
                {{ resolve(mural.description) }}
              </p>
              @if (mural.year) {
                <p class="text-xs text-text-muted mt-2">
                  ปี {{ mural.year }}
                </p>
              }
            </div>
          </div>
        }
      </div>
    </div>
  `,
})
export default class GalleryPage {
  readonly muralList = murals as unknown as Mural[];

  resolve(text: BilingualText): string {
    return t(text);
  }
}
