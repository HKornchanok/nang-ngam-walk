export interface MapCoordinates {
  lng: number;
  lat: number;
}

export interface MapBounds {
  north: number;
  south: number;
  east: number;
  west: number;
}

export interface WalkingRoute {
  type: 'FeatureCollection';
  features: GeoJsonFeature[];
}

export interface GeoJsonFeature {
  type: 'Feature';
  geometry: {
    type: 'LineString' | 'Point';
    coordinates: [number, number][] | [number, number];
  };
  properties: Record<string, unknown>;
}

export const NANG_NGAM_CENTER: MapCoordinates = {
  lng: 100.5930,
  lat: 7.1896,
};

export const NANG_NGAM_BOUNDS: MapBounds = {
  north: 7.1905,
  south: 7.1888,
  east: 100.5935,
  west: 100.5925,
};
