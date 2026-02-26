import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AudioService {
  readonly isMuted = signal(true);
  readonly isNarrating = signal(false);

  toggleMute(): void {
    this.isMuted.update((v) => !v);
  }

  playAmbient(): void {
    // TODO: load and play /assets/audio/ambient-street.mp3
  }

  narrate(text: string, lang: 'th' | 'en'): void {
    this.isNarrating.set(true);
    // TODO: Web Speech API synthesis
    this.isNarrating.set(false);
  }

  stopNarration(): void {
    this.isNarrating.set(false);
  }
}
