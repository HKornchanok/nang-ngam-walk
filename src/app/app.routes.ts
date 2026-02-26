import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'map', pathMatch: 'full' },
  {
    path: 'map',
    loadComponent: () => import('./features/map/map.page'),
  },
  {
    path: 'pois',
    loadComponent: () => import('./features/poi/poi-list.page'),
  },
  {
    path: 'pois/:id',
    loadComponent: () => import('./features/poi/poi-detail.page'),
  },
  {
    path: 'street-art',
    loadComponent: () => import('./features/street-art/gallery.page'),
  },
  {
    path: 'food-trail',
    loadComponent: () => import('./features/food-trail/food-trail.page'),
  },
  {
    path: 'history',
    loadComponent: () => import('./features/history/timeline.page'),
  },
  { path: '**', redirectTo: 'map' },
];
