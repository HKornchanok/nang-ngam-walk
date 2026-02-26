import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBar } from './ui/nav-bar';
import { ChatPanel } from './features/guide/chat-panel';
import { LanguageToggle } from './ui/language-toggle';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavBar, ChatPanel, LanguageToggle],
  template: `
    <div class="min-h-screen bg-surface-warm">
      <app-nav-bar />

      <div class="fixed top-16 right-4 z-30">
        <app-language-toggle />
      </div>

      <main>
        <router-outlet />
      </main>

      @defer (on idle) {
        <app-chat-panel />
      }
    </div>
  `,
})
export class App {
  title = 'nang-ngam-walk';
}
