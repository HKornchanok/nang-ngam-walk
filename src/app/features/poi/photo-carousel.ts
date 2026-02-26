import { Component, input } from '@angular/core';

@Component({
  selector: 'app-photo-carousel',
  template: `
    <div class="relative overflow-hidden rounded-card bg-secondary-light">
      @if (photos().length > 0) {
        <img [src]="photos()[0]" class="w-full h-48 object-cover" />
      } @else {
        <div class="h-48 flex items-center justify-center text-3xl">📷</div>
      }
    </div>
  `,
})
export class PhotoCarousel {
  photos = input<string[]>([]);
}
