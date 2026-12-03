import { inject } from '@angular/core';
import { CanActivateFn, CanMatchFn, Router, Routes, UrlSegment } from '@angular/router';
import { I18n, detectLang, isLang } from './i18n/i18n.service';

/** The first URL segment must be a supported language (fr, en, ar, it). */
const langMatch: CanMatchFn = (_route, segments: UrlSegment[]) => isLang(segments[0]?.path);

/** Keeps the language service in sync with the URL. */
const langActivate: CanActivateFn = (route) => {
  inject(I18n).lang.set(route.paramMap.get('lang') as never);
  return true;
};

/** Old / unprefixed URLs → same page in the visitor's language. */
const OLD: Record<string, string> = {
  'garment-manufacturing': 'subcontracting',
  boutique: 'subcontracting',
  'a-propos': '',
  panier: 'contact',
};
const toLocalized: CanActivateFn = (_route, state) => {
  const [path, rest = ''] = state.url.split(/(?=[?#])/);
  const first = path.replace(/^\//, '').split('/')[0];
  const target = first in OLD ? OLD[first] : path.replace(/^\//, '');
  return inject(Router).parseUrl(`/${detectLang()}${target ? '/' + target : ''}${rest}`);
};

export const routes: Routes = [
  {
    path: ':lang',
    canMatch: [langMatch],
    canActivate: [langActivate],
    runGuardsAndResolvers: 'paramsChange',
    children: [
      { path: '', loadComponent: () => import('./pages/home/home').then((m) => m.Home) },
      { path: 'textile-printing', redirectTo: 'expertise', pathMatch: 'full' },
      {
        path: 'subcontracting',
        loadComponent: () => import('./pages/manufacturing/manufacturing').then((m) => m.Manufacturing),
      },
      { path: 'garment-manufacturing', redirectTo: 'subcontracting' },
      {
        path: 'expertise',
        loadComponent: () => import('./pages/expertise/expertise').then((m) => m.Expertise),
      },
      { path: 'process', loadComponent: () => import('./pages/process/process').then((m) => m.Process) },
      { path: 'gallery', loadComponent: () => import('./pages/gallery/gallery').then((m) => m.Gallery) },
      { path: 'contact', loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact) },
      { path: '**', loadComponent: () => import('./pages/not-found').then((m) => m.NotFound) },
    ],
  },
  // Anything without a language prefix: redirect to the localized URL.
  { path: '**', canActivate: [toLocalized], children: [] },
];
