import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-nav-bar',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="bg-primary text-white shadow-panel">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex items-center justify-between h-14">
          <a routerLink="/map" class="font-bold text-lg">นางงาม Walk</a>
          <div class="hidden md:flex space-x-4">
            @for (link of navLinks; track link.path) {
              <a
                [routerLink]="link.path"
                routerLinkActive="bg-primary-dark"
                class="px-3 py-1 rounded-button text-sm hover:bg-primary-dark transition-colors"
              >
                {{ link.label }}
              </a>
            }
          </div>
          <button class="md:hidden" (click)="toggleMobile()">
            <span class="text-xl">&#9776;</span>
          </button>
        </div>
      </div>
      @if (mobileOpen) {
        <div class="md:hidden px-4 pb-3 space-y-2">
          @for (link of navLinks; track link.path) {
            <a
              [routerLink]="link.path"
              routerLinkActive="bg-primary-dark"
              (click)="mobileOpen = false"
              class="block px-3 py-2 rounded-button text-sm hover:bg-primary-dark transition-colors"
            >
              {{ link.label }}
            </a>
          }
        </div>
      }
    </nav>
  `,
})
export class NavBar {
  mobileOpen = false;

  navLinks = [
    { path: '/map', label: 'แผนที่' },
    { path: '/pois', label: 'จุดสนใจ' },
    { path: '/street-art', label: 'Street Art' },
    { path: '/food-trail', label: 'เส้นทางอาหาร' },
    { path: '/history', label: 'เส้นเวลา' },
  ];

  toggleMobile(): void {
    this.mobileOpen = !this.mobileOpen;
  }
}
