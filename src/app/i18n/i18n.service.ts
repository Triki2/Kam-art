import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { ar } from './ar';
import { en, type Dict } from './en';
import { fr } from './fr';
import { it } from './it';

/** Supported languages. The first one is the fallback. */
export const LANGS = [
  { code: 'fr', label: 'Français', short: 'FR', dir: 'ltr' },
  { code: 'en', label: 'English', short: 'EN', dir: 'ltr' },
  { code: 'ar', label: 'العربية', short: 'ع', dir: 'rtl' },
  { code: 'it', label: 'Italiano', short: 'IT', dir: 'ltr' },
] as const;

export type Lang = (typeof LANGS)[number]['code'];

const DICTS: Record<Lang, Dict> = { en, fr, ar, it };
const STORAGE_KEY = 'kam-lang';

export function isLang(v: unknown): v is Lang {
  return typeof v === 'string' && LANGS.some((l) => l.code === v);
}

/** Saved choice, then the browser language, then French. */
export function detectLang(): Lang {
  if (typeof window === 'undefined') return LANGS[0].code; // build-time pre-rendering
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    /* storage unavailable */
  }
  const nav = typeof navigator !== 'undefined' ? navigator.languages ?? [navigator.language] : [];
  for (const l of nav) {
    const code = l?.slice(0, 2).toLowerCase();
    if (isLang(code)) return code;
  }
  return LANGS[0].code;
}

/**
 * Current language (taken from the first URL segment: /fr/…, /en/…, /ar/…, /it/…)
 * and the matching dictionary. Templates read `i18n.t()`.
 */
@Injectable({ providedIn: 'root' })
export class I18n {
  private readonly doc = inject(DOCUMENT);

  readonly lang = signal<Lang>(detectLang());
  readonly t = computed(() => DICTS[this.lang()]);
  readonly dir = computed(() => LANGS.find((l) => l.code === this.lang())!.dir);
  readonly langs = LANGS;

  constructor() {
    effect(() => {
      const html = this.doc.documentElement;
      html.lang = this.lang();
      html.dir = this.dir();
      if (typeof window === 'undefined') return;
      try {
        localStorage.setItem(STORAGE_KEY, this.lang());
      } catch {
        /* storage unavailable */
      }
    });
  }

  /** Prefixes an internal path with the current language: '/contact' → '/fr/contact'. */
  link(path: string): string {
    const clean = path === '/' ? '' : path;
    return `/${this.lang()}${clean}`;
  }

  /** Replaces {placeholders} in a dictionary string. */
  format(text: string, values: Record<string, string | number>): string {
    return text.replace(/\{(\w+)\}/g, (_, k) => String(values[k] ?? ''));
  }
}
