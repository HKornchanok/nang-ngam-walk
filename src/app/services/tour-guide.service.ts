import { Injectable, signal } from '@angular/core';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

@Injectable({ providedIn: 'root' })
export class TourGuideService {
  readonly messages = signal<ChatMessage[]>([]);
  readonly isLoading = signal(false);
  readonly isPanelOpen = signal(false);

  readonly suggestedQuestions = signal<string[]>([
    'ถนนนางงามมีประวัติอย่างไร?',
    'แนะนำอาหารอร่อยบนถนนนางงาม',
    'Street art มีกี่จุดบนถนนนางงาม?',
  ]);

  togglePanel(): void {
    this.isPanelOpen.update((v) => !v);
  }

  async sendMessage(content: string): Promise<void> {
    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: new Date(),
    };
    this.messages.update((msgs) => [...msgs, userMsg]);
    this.isLoading.set(true);

    // Placeholder response — Gemini integration later
    const assistantMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content:
        'ขอบคุณสำหรับคำถาม! ฟีเจอร์ AI tour guide กำลังพัฒนาอยู่ครับ',
      timestamp: new Date(),
    };

    this.messages.update((msgs) => [...msgs, assistantMsg]);
    this.isLoading.set(false);
  }

  clearMessages(): void {
    this.messages.set([]);
  }
}
