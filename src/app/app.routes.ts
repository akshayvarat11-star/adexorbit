import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then(m => m.Home),
    title: 'AdExOrbit │ Programmatic Advertising & Ad Exchange Solutions',
    data: {
      description: 'Discover AdExOrbit, a programmatic advertising technology company connecting DSP and SSP partners and building an integrated ecosystem for creative production and campaign distribution.'
    }
  },
  {
    path: 'creative-engine',
    loadComponent: () => import('./pages/creative-engine/creative-engine').then(m => m.CreativeEngine),
    title: 'Creative Engine │ Dynamic Ad Creative Platform — AdExOrbit',
    data: {
      description: 'Explore the AdExOrbit Creative Engine, an upcoming workflow for preparing digital ad creatives across web and mobile placements, with flexible formats and previews.'
    }
  },
  {
    path: 'future',
    loadComponent: () => import('./pages/future/future').then(m => m.Future),
    title: 'AdExOrbit Roadmap │ AI Creative, Mobile & Email Marketing',
    data: {
      description: "See what's next at AdExOrbit: an AI-assisted creative experience, mobile-first creative tools, a dynamic ad creative engine and integrated email campaign workflows."
    }
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found').then(m => m.NotFound),
    title: 'Page Not Found | AdExOrbit',
    data: { description: 'The page you are looking for could not be found.' }
  }
];
