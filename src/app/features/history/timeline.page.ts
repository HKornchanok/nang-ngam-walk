import { Component } from '@angular/core';
import { t, currentLanguage } from '../../utils/i18n.utils';
import { formatYear } from '../../utils/date.utils';
import { BilingualText } from '../../models/poi.model';
import { TimelineEvent } from '../../models/timeline-event.model';
import timelineData from '../../../assets/data/timeline.json';

@Component({
  selector: 'app-timeline-page',
  template: `
    <div class="max-w-3xl mx-auto px-4 py-6">
      <h1 class="text-2xl font-bold text-text mb-6">
        เส้นเวลาถนนนางงาม
      </h1>

      <div class="relative border-l-2 border-primary ml-4 space-y-8">
        @for (event of timeline; track event.id) {
          <div class="relative pl-8">
            <div
              class="absolute -left-2.5 w-5 h-5 rounded-full bg-primary border-2 border-surface"
            ></div>
            <span class="text-sm font-bold text-primary">{{
              formatEventYear(event)
            }}</span>
            <h3 class="font-bold text-text mt-1">
              {{ resolve(event.title) }}
            </h3>
            <p class="text-text-muted text-sm mt-1">
              {{ resolve(event.description) }}
            </p>
          </div>
        }
      </div>
    </div>
  `,
})
export default class TimelinePage {
  readonly timeline = timelineData as unknown as TimelineEvent[];

  resolve(text: BilingualText): string {
    return t(text);
  }

  formatEventYear(event: TimelineEvent): string {
    return formatYear(event.yearCE, currentLanguage());
  }
}
