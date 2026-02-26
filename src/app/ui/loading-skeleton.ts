import { Component, input } from '@angular/core';

@Component({
  selector: 'app-loading-skeleton',
  template: `
    <div class="animate-pulse space-y-3">
      @for (line of lines(); track $index) {
        <div class="h-4 bg-border rounded" [style.width]="line + '%'"></div>
      }
    </div>
  `,
})
export class LoadingSkeleton {
  lines = input<number[]>([100, 80, 60]);
}
