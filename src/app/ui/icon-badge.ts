import { Component, input, computed } from '@angular/core';
import { PoiCategory } from '../models/poi.model';

@Component({
  selector: 'app-icon-badge',
  template: `
    <span
      class="inline-flex items-center gap-1 px-2 py-0.5 rounded-badge text-xs font-medium text-white"
      [style.background-color]="bgColor()"
    >
      {{ icon() }} {{ label() }}
    </span>
  `,
})
export class IconBadge {
  category = input.required<PoiCategory>();

  private readonly categoryConfig: Record<
    PoiCategory,
    { icon: string; label: string; color: string }
  > = {
    food: { icon: '🍜', label: 'อาหาร', color: 'var(--color-cat-food)' },
    art: { icon: '🎨', label: 'ศิลปะ', color: 'var(--color-cat-art)' },
    temple: { icon: '🛕', label: 'วัด', color: 'var(--color-cat-temple)' },
    history: {
      icon: '🏛',
      label: 'ประวัติศาสตร์',
      color: 'var(--color-cat-history)',
    },
    cafe: { icon: '☕', label: 'คาเฟ่', color: 'var(--color-cat-cafe)' },
    shop: { icon: '🛍', label: 'ร้านค้า', color: 'var(--color-cat-shop)' },
  };

  icon = computed(() => this.categoryConfig[this.category()].icon);
  label = computed(() => this.categoryConfig[this.category()].label);
  bgColor = computed(() => this.categoryConfig[this.category()].color);
}
