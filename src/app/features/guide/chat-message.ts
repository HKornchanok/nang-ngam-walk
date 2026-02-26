import { Component, input } from '@angular/core';
import { ChatMessage } from '../../services/tour-guide.service';

@Component({
  selector: 'app-chat-message',
  template: `
    <div [class]="message().role === 'user' ? 'text-right' : 'text-left'">
      <span
        [class]="
          message().role === 'user'
            ? 'inline-block bg-primary text-white rounded-card px-3 py-2 text-sm'
            : 'inline-block bg-secondary rounded-card px-3 py-2 text-sm text-text'
        "
      >
        {{ message().content }}
      </span>
    </div>
  `,
})
export class ChatMessageComponent {
  message = input.required<ChatMessage>();
}
