import { Injectable, signal } from '@angular/core';
import {
  MapCoordinates,
  NANG_NGAM_CENTER,
  NANG_NGAM_BOUNDS,
} from '../models/map.model';

@Injectable({ providedIn: 'root' })
export class MapService {
  readonly center = signal<MapCoordinates>(NANG_NGAM_CENTER);
  readonly zoom = signal(17);
  readonly mapReady = signal(false);

  readonly bounds = NANG_NGAM_BOUNDS;

  private mapInstance: unknown = null;

  setMapInstance(map: unknown): void {
    this.mapInstance = map;
    this.mapReady.set(true);
  }

  flyTo(coordinates: MapCoordinates, zoom?: number): void {
    this.center.set(coordinates);
    if (zoom) this.zoom.set(zoom);
  }

  resetView(): void {
    this.center.set(NANG_NGAM_CENTER);
    this.zoom.set(17);
  }
}
