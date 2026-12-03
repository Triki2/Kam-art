import { RenderMode, ServerRoute } from '@angular/ssr';
import { LANGS } from './i18n/i18n.service';

/** One static HTML file per page and per language: /fr, /fr/expertise, /en/contact… */
const langParams = async () => LANGS.map((l) => ({ lang: l.code }));
const PAGES = ['', 'subcontracting', 'expertise', 'process', 'gallery', 'contact'];

export const serverRoutes: ServerRoute[] = [
  ...PAGES.map(
    (p): ServerRoute => ({
      path: p ? `:lang/${p}` : ':lang',
      renderMode: RenderMode.Prerender,
      getPrerenderParams: langParams,
    }),
  ),
  // Redirects, unknown pages and URLs without a language: handled in the browser.
  { path: '**', renderMode: RenderMode.Client },
];
