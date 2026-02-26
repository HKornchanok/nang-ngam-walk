import { Injectable, signal, computed } from '@angular/core';
import routeData from '../../assets/data/walking-route.json';

@Injectable({ providedIn: 'root' })
export class WalkerService {
  private readonly routeCoordinates: [number, number][] = (
    routeData as any
  ).features[0].geometry.coordinates;

  readonly currentIndex = signal(0);
  readonly isWalking = signal(false);

  readonly currentPosition = computed(
    () =>
      this.routeCoordinates[this.currentIndex()] ?? this.routeCoordinates[0],
  );

  readonly totalSteps = computed(() => this.routeCoordinates.length);

  readonly progress = computed(() =>
    this.totalSteps() > 0
      ? Math.round((this.currentIndex() / (this.totalSteps() - 1)) * 100)
      : 0,
  );

  stepForward(): void {
    this.currentIndex.update((i) =>
      Math.min(i + 1, this.routeCoordinates.length - 1),
    );
  }

  stepBackward(): void {
    this.currentIndex.update((i) => Math.max(i - 1, 0));
  }

  goToStep(index: number): void {
    this.currentIndex.set(
      Math.max(0, Math.min(index, this.routeCoordinates.length - 1)),
    );
  }

  reset(): void {
    this.currentIndex.set(0);
    this.isWalking.set(false);
  }
}
