import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then(m => m.Home), title: 'AdexOrbit | AI-Powered Marketing Platform', data: { description: 'AdexOrbit delivers AI-powered programmatic advertising, precision marketing, and cutting-edge digital solutions.' } },
  { path: 'services', loadComponent: () => import('./pages/services/services').then(m => m.Services), title: 'Services | AdexOrbit' },
  { path: 'about', loadComponent: () => import('./pages/about/about').then(m => m.About), title: 'About | AdexOrbit' },
  { path: 'portfolio', loadComponent: () => import('./pages/portfolio/portfolio').then(m => m.Portfolio), title: 'Case Studies | AdexOrbit' },
  { path: 'contact', loadComponent: () => import('./pages/contact/contact').then(m => m.Contact), title: 'Contact | AdexOrbit' },
  { path: '**', redirectTo: '' }
];
