import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-bottom-sheet',
  template: `
    @if (isOpen()) {
      <div
        class="fixed inset-0 z-40 bg-black/30"
        (click)="closed.emit()"
      ></div>
      <div
        class="fixed bottom-0 left-0 right-0 z-50 bg-surface rounded-t-2xl shadow-elevated max-h-[80vh] overflow-y-auto animate-slide-up"
      >
        <div class="flex justify-center pt-2 pb-1">
          <div class="w-10 h-1 bg-border rounded-badge"></div>
        </div>
        <div class="px-4 pb-6">
          <ng-content />
        </div>
      </div>
    }
  `,
})
export class BottomSheet {
  isOpen = input(false);
  closed = output<void>();
}
