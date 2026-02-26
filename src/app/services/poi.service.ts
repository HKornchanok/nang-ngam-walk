import { Injectable, computed, signal } from '@angular/core';
import { Poi, PoiCategory } from '../models/poi.model';
import { currentLanguage } from '../utils/i18n.utils';
import pois from '../../assets/data/pois.json';

@Injectable({ providedIn: 'root' })
export class PoiService {
  private readonly allPois = signal<Poi[]>(pois as unknown as Poi[]);
  readonly selectedPoiId = signal<string | null>(null);
  readonly filterCategory = signal<PoiCategory | null>(null);
  readonly searchQuery = signal('');

  readonly filteredPois = computed(() => {
    let result = this.allPois();
    const category = this.filterCategory();
    const query = this.searchQuery().toLowerCase();

    if (category) {
      result = result.filter((p) => p.category === category);
    }
    if (query) {
      const lang = currentLanguage();
      result = result.filter(
        (p) =>
          p.name[lang].toLowerCase().includes(query) ||
          p.tags.some((tag) => tag.includes(query)),
      );
    }
    return result;
  });

  readonly selectedPoi = computed(() => {
    const id = this.selectedPoiId();
    return id ? (this.allPois().find((p) => p.id === id) ?? null) : null;
  });

  getById(id: string): Poi | undefined {
    return this.allPois().find((p) => p.id === id);
  }

  selectPoi(id: string | null): void {
    this.selectedPoiId.set(id);
  }

  setFilter(category: PoiCategory | null): void {
    this.filterCategory.set(category);
  }

  setSearch(query: string): void {
    this.searchQuery.set(query);
  }
}
