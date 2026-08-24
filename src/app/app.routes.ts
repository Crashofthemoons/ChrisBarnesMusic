import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { EpkComponent } from './pages/epk/epk.component';
import { EventsComponent } from './pages/events/events.component';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
 {
    path: 'home',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
  },
  {
    path: 'epk',
    loadComponent: () => import('./pages/epk/epk.component').then(m => m.EpkComponent),
  },
  {
    path: 'events',
    loadComponent: () => import('./pages/events/events.component').then(m => m.EventsComponent),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  }
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class App {}
