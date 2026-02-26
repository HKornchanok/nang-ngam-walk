import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-suggested-questions',
  template: `
    <div class="space-y-1">
      @for (q of questions(); track q) {
        <button
          (click)="selected.emit(q)"
          class="block w-full text-left text-xs px-3 py-1.5 rounded bg-secondary-light text-text hover:bg-secondary transition-colors"
        >
          {{ q }}
        </button>
      }
    </div>
  `,
})
export class SuggestedQuestions {
  questions = input<string[]>([]);
  selected = output<string>();
}
