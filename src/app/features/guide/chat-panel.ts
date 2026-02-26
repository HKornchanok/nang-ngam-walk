import { Component, inject } from '@angular/core';
import { TourGuideService } from '../../services/tour-guide.service';

@Component({
  selector: 'app-chat-panel',
  template: `
    @if (guideService.isPanelOpen()) {
      <div
        class="fixed bottom-20 right-4 w-80 max-h-[60vh] bg-surface rounded-card shadow-elevated flex flex-col z-50 animate-slide-up"
      >
        <div
          class="flex items-center justify-between px-4 py-3 border-b border-border"
        >
          <h3 class="font-bold text-text">🤖 ไกด์ AI</h3>
          <button
            (click)="guideService.togglePanel()"
            class="text-text-muted hover:text-text"
          >
            ✕
          </button>
        </div>

        <div class="flex-1 overflow-y-auto p-4 space-y-3">
          @for (msg of guideService.messages(); track msg.id) {
            <div [class]="msg.role === 'user' ? 'text-right' : 'text-left'">
              <span
                [class]="
                  msg.role === 'user'
                    ? 'inline-block bg-primary text-white rounded-card px-3 py-2 text-sm'
                    : 'inline-block bg-secondary rounded-card px-3 py-2 text-sm text-text'
                "
              >
                {{ msg.content }}
              </span>
            </div>
          }
          @if (guideService.isLoading()) {
            <div class="text-left">
              <span
                class="inline-block bg-secondary rounded-card px-3 py-2 text-sm text-text-muted"
              >
                กำลังคิด...
              </span>
            </div>
          }
        </div>

        @if (guideService.messages().length === 0) {
          <div class="px-4 pb-2 space-y-1">
            @for (q of guideService.suggestedQuestions(); track q) {
              <button
                (click)="send(q)"
                class="block w-full text-left text-xs px-3 py-1.5 rounded bg-secondary-light text-text hover:bg-secondary transition-colors"
              >
                {{ q }}
              </button>
            }
          </div>
        }

        <div class="border-t border-border p-3 flex gap-2">
          <input
            #input
            type="text"
            placeholder="ถามอะไรก็ได้..."
            class="flex-1 px-3 py-2 border border-border rounded-button text-sm focus:outline-none focus:ring-1 focus:ring-accent"
            (keydown.enter)="send(input.value); input.value = ''"
          />
          <button
            (click)="send(input.value); input.value = ''"
            class="px-3 py-2 bg-accent text-white rounded-button text-sm hover:bg-accent-dark"
          >
            ส่ง
          </button>
        </div>
      </div>
    }

    <button
      (click)="guideService.togglePanel()"
      class="fixed bottom-4 right-4 w-14 h-14 bg-accent text-white rounded-full shadow-elevated flex items-center justify-center text-2xl hover:bg-accent-dark transition-colors z-50"
    >
      🤖
    </button>
  `,
})
export class ChatPanel {
  readonly guideService = inject(TourGuideService);

  send(text: string): void {
    if (text.trim()) {
      this.guideService.sendMessage(text.trim());
    }
  }
}
