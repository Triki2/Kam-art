import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE_CONFIG } from '../config/site.config';
import type { Dict } from '../i18n/en';
import { I18n, LANGS } from '../i18n/i18n.service';

type PageKey = Exclude<keyof Dict['seo'], 'defaultTitle'>;

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);
  private readonly i18n = inject(I18n);

  /**
   * Call from a page constructor: keeps title, description, canonical and
   * hreflang links up to date, including when the language changes.
   * `path` is the language-neutral path, e.g. '/contact'.
   */
  page(key: PageKey, path: string): void {
    effect(() => {
      const t = this.i18n.t();
      const lang = this.i18n.lang();
      const s = t.seo[key];
      const brand = SITE_CONFIG.brand.name;
      const fullTitle = s.title ? `${s.title} | ${brand}` : `${brand} — ${t.seo.defaultTitle}`;
      const description = s.description || t.brand.description;
      const clean = path === '/' ? '' : path;
      const url = `${SITE_CONFIG.brand.siteUrl}/${lang}${clean}`;

      this.title.setTitle(fullTitle);
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ property: 'og:title', content: fullTitle });
      this.meta.updateTag({ property: 'og:description', content: description });
      this.meta.updateTag({ property: 'og:url', content: url });
      this.meta.updateTag({ property: 'og:locale', content: { fr: 'fr_TN', en: 'en_US', ar: 'ar_TN', it: 'it_IT' }[lang] });

      this.setLink('canonical', url);
      for (const l of LANGS) this.setLink('alternate', `${SITE_CONFIG.brand.siteUrl}/${l.code}${clean}`, l.code);
      this.setLink('alternate', `${SITE_CONFIG.brand.siteUrl}/${LANGS[0].code}${clean}`, 'x-default');
    });
  }

  private setLink(rel: string, href: string, hreflang?: string): void {
    const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
    let link = this.doc.head.querySelector<HTMLLinkElement>(selector);
    if (!link) {
      link = this.doc.createElement('link');
      link.rel = rel;
      if (hreflang) link.hreflang = hreflang;
      this.doc.head.appendChild(link);
    }
    link.href = href;
  }
}
