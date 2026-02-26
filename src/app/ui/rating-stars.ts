import { Component, input, computed } from '@angular/core';

@Component({
  selector: 'app-rating-stars',
  template: `
    <span
      class="inline-flex text-sm"
      [attr.aria-label]="'Rating: ' + rating() + ' out of 5'"
    >
      @for (star of stars(); track $index) {
        <span [class]="star === 'empty' ? 'text-border' : 'text-cat-temple'">
          {{ star === 'empty' ? '☆' : '★' }}
        </span>
      }
    </span>
  `,
})
export class RatingStars {
  rating = input(0);

  stars = computed(() => {
    const r = this.rating();
    const result: ('full' | 'half' | 'empty')[] = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(r)) result.push('full');
      else if (i - 0.5 <= r) result.push('half');
      else result.push('empty');
    }
    return result;
  });
}
