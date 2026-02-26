import { Component } from '@angular/core';

@Component({
  selector: 'app-map-page',
  template: `
    <div class="h-[calc(100vh-3.5rem)] flex flex-col md:flex-row">
      <div
        class="flex-1 bg-secondary-light flex items-center justify-center"
      >
        <div class="text-center p-8">
          <p class="text-4xl mb-4">🗺️</p>
          <h2 class="text-xl font-bold text-text">แผนที่ถนนนางงาม</h2>
          <p class="text-text-muted mt-2">
            Mapbox GL JS จะถูกเชื่อมต่อที่นี่
          </p>
          <p class="text-sm text-text-muted mt-1">
            Map integration will be connected here
          </p>
        </div>
      </div>

      <div
        class="hidden md:flex w-96 bg-surface border-l border-border items-center justify-center"
      >
        <div class="text-center p-8">
          <p class="text-4xl mb-4">📷</p>
          <h3 class="text-lg font-bold text-text">Street View</h3>
          <p class="text-text-muted text-sm mt-2">
            Google Street View จะแสดงที่นี่
          </p>
        </div>
      </div>
    </div>
  `,
})
export default class MapPage {}
