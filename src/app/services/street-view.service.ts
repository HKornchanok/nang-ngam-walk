import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class StreetViewService {
  readonly heading = signal(0);
  readonly pitch = signal(0);
  readonly zoom = signal(1);
  readonly isActive = signal(false);

  setHeading(heading: number): void {
    this.heading.set(heading);
  }

  setPitch(pitch: number): void {
    this.pitch.set(pitch);
  }

  activate(): void {
    this.isActive.set(true);
  }

  deactivate(): void {
    this.isActive.set(false);
  }

  lookAtPoi(heading: number): void {
    this.heading.set(heading);
  }
}
