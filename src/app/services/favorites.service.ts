import { Injectable, signal, computed } from '@angular/core';

const STORAGE_KEY = 'nang-ngam-favorites';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  readonly favoriteIds = signal<string[]>(this.loadFromStorage());

  readonly count = computed(() => this.favoriteIds().length);

  isFavorite(poiId: string): boolean {
    return this.favoriteIds().includes(poiId);
  }

  toggle(poiId: string): void {
    this.favoriteIds.update((ids) =>
      ids.includes(poiId)
        ? ids.filter((id) => id !== poiId)
        : [...ids, poiId],
    );
    this.saveToStorage();
  }

  private loadFromStorage(): string[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.favoriteIds()));
  }
}
