import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map } from 'rxjs';
import { I18n, Lang } from '../i18n/i18n.service';
import { SITE_CONFIG } from '../config/site.config';
import { IconComponent } from '../shared/icon.component';
import { WaButtonComponent } from '../shared/wa-button.component';
import { Logo } from './logo';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, Logo, IconComponent, WaButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(window:scroll)': 'onScroll()' },
  template: `
    <header class="hdr" [class.hdr--solid]="scrolled() || menuOpen()">
      <div class="container hdr__bar">
        <a [routerLink]="i18n.link('/')" class="hdr__logo" [attr.aria-label]="brand + ' — ' + t().common.homeAria">
          <app-logo />
        </a>

        <nav class="hdr__nav" [attr.aria-label]="t().common.mainNav">
          @for (item of nav; track item.path) {
            <a [routerLink]="i18n.link(item.path)" routerLinkActive="is-active">{{ t().nav[item.key] }}</a>
          }
        </nav>

        <div class="hdr__actions">
          <details class="lang" #langMenu>
            <summary class="lang__btn" [attr.aria-label]="t().common.language">
              <app-icon name="globe" [size]="18" />
              <span class="lang__cur">{{ current().short }}</span>
              <app-icon name="chevron-down" [size]="14" />
            </summary>
            <ul class="lang__list">
              @for (l of i18n.langs; track l.code) {
                <li>
                  <a [href]="switchUrl(l.code)" [attr.hreflang]="l.code" [attr.lang]="l.code"
                    [attr.aria-current]="l.code === i18n.lang() ? 'true' : null"
                    (click)="switchTo($event, l.code); langMenu.open = false">{{ l.label }}</a>
                </li>
              }
            </ul>
          </details>
          <a class="btn btn--accent btn--sm hdr__quote" [routerLink]="i18n.link('/contact')">{{ t().common.requestQuote }}</a>
          <button
            class="hdr__burger"
            type="button"
            (click)="toggleMenu.emit()"
            [attr.aria-expanded]="menuOpen()"
            aria-controls="mobile-menu"
            [attr.aria-label]="menuOpen() ? t().common.closeMenu : t().common.openMenu"
          >
            <app-icon [name]="menuOpen() ? 'close' : 'menu'" [size]="26" />
          </button>
        </div>
      </div>
    </header>

    <div
      id="mobile-menu"
      class="menu"
      [class.menu--open]="menuOpen()"
      [attr.aria-hidden]="!menuOpen()"
      [attr.inert]="menuOpen() ? null : ''"
    >
      <nav class="container menu__nav" [attr.aria-label]="t().common.mobileNav">
        <a [routerLink]="i18n.link('/')" class="menu__link"><span class="mono">00</span>{{ t().common.home }}</a>
        @for (item of nav; track item.path; let i = $index) {
          <a [routerLink]="i18n.link(item.path)" routerLinkActive="is-active" class="menu__link">
            <span class="mono">0{{ i + 1 }}</span>{{ t().nav[item.key] }}
          </a>
        }
        <a [routerLink]="i18n.link('/contact')" routerLinkActive="is-active" class="menu__link">
          <span class="mono">0{{ nav.length + 1 }}</span>{{ t().common.contact }}
        </a>
        <div class="menu__langs" role="group" [attr.aria-label]="t().common.language">
          @for (l of i18n.langs; track l.code) {
            <a [href]="switchUrl(l.code)" [attr.hreflang]="l.code" [attr.lang]="l.code" class="menu__lang"
              [class.is-active]="l.code === i18n.lang()" [attr.aria-current]="l.code === i18n.lang() ? 'true' : null"
              (click)="switchTo($event, l.code)">{{ l.label }}</a>
          }
        </div>
        <div class="menu__cta">
          <app-wa-button [block]="true" />
          <a class="btn btn--ghost-light btn--block" [routerLink]="i18n.link('/contact')">{{ t().common.requestQuote }}</a>
        </div>
      </nav>
    </div>
  `,
  styles: `
    .hdr {
      position: fixed;
      inset: 0 0 auto;
      z-index: 50;
      color: #fff;
      transition:
        background var(--t),
        box-shadow var(--t);
    }
    .hdr--solid {
      background: rgba(26, 16, 48, 0.94);
      backdrop-filter: blur(12px);
      box-shadow: 0 1px 0 rgba(255, 255, 255, 0.08);
    }
    .hdr__bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      height: var(--header-h);
    }
    .hdr__nav {
      display: none;
      gap: clamp(18px, 2.2vw, 34px);
      font-size: 14px;
      font-weight: 500;
    }
    .hdr__nav a {
      position: relative;
      padding: 8px 0;
      color: rgba(255, 255, 255, 0.82);
      transition: color var(--t-fast);
    }
    .hdr__nav a::after {
      content: '';
      position: absolute;
      inset-inline: 0;
      bottom: 0;
      height: 2px;
      background: var(--c-accent);
      transform: scaleX(0);
      transform-origin: var(--start, left);
      transition: transform var(--t-fast);
    }
    .hdr__nav a:hover,
    .hdr__nav a.is-active {
      color: #fff;
    }
    .hdr__nav a:hover::after,
    .hdr__nav a.is-active::after {
      transform: scaleX(1);
    }
    .hdr__actions {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .lang {
      position: relative;
    }
    .lang__btn {
      display: flex;
      align-items: center;
      gap: 6px;
      height: 40px;
      padding: 0 10px;
      border: 1px solid rgba(255, 255, 255, 0.22);
      border-radius: var(--radius);
      color: #fff;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      list-style: none;
      transition:
        border-color var(--t-fast),
        background var(--t-fast);
    }
    .lang__btn::-webkit-details-marker {
      display: none;
    }
    .lang__btn:hover,
    .lang[open] .lang__btn {
      border-color: rgba(255, 255, 255, 0.5);
      background: rgba(255, 255, 255, 0.06);
    }
    .lang__list {
      position: absolute;
      top: calc(100% + 8px);
      inset-inline-end: 0;
      min-width: 160px;
      padding: 6px;
      background: #fff;
      color: var(--c-ink);
      box-shadow: 0 18px 40px rgba(10, 6, 20, 0.28);
    }
    .lang__list a {
      display: block;
      padding: 9px 12px;
      font-size: 14px;
      transition: background var(--t-fast);
    }
    .lang__list a:hover {
      background: var(--c-grey);
    }
    .lang__list a[aria-current] {
      color: var(--c-accent);
      font-weight: 700;
    }
    @media (max-width: 1079px) {
      .lang {
        display: none;
      }
    }
    .menu__langs {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 28px;
    }
    .menu__lang {
      padding: 8px 14px;
      border: 1px solid var(--c-line-dark);
      font-size: 14px;
      font-weight: 600;
    }
    .menu__lang.is-active {
      border-color: var(--c-accent);
      background: var(--c-accent);
    }
    .hdr__burger {
      display: grid;
      place-items: center;
      width: 44px;
      height: 44px;
      color: #fff;
    }
    @media (min-width: 1080px) {
      .hdr__nav {
        display: flex;
      }
      .hdr__burger {
        display: none;
      }
    }
    @media (max-width: 520px) {
      .hdr__quote {
        display: none;
      }
    }

    .menu {
      position: fixed;
      inset: 0;
      z-index: 45;
      padding-top: calc(var(--header-h) + 24px);
      background: var(--c-navy);
      color: #fff;
      overflow-y: auto;
      opacity: 0;
      visibility: hidden;
      transition:
        opacity var(--t),
        visibility var(--t);
    }
    .menu--open {
      opacity: 1;
      visibility: visible;
    }
    .menu__nav {
      display: grid;
      padding-bottom: 40px;
    }
    .menu__link {
      display: flex;
      align-items: baseline;
      gap: 18px;
      padding: 16px 0;
      border-bottom: 1px solid var(--c-line-dark);
      font-family: var(--f-display);
      font-size: clamp(1.6rem, 6vw, 2.2rem);
      font-weight: 700;
      letter-spacing: -0.02em;
      transform: translateY(12px);
      opacity: 0;
      transition:
        transform var(--t),
        opacity var(--t),
        color var(--t-fast);
    }
    .menu--open .menu__link {
      transform: none;
      opacity: 1;
    }
    .menu__link .mono {
      color: var(--c-accent);
    }
    .menu__link.is-active {
      color: var(--c-accent);
    }
    .menu__cta {
      display: grid;
      gap: 12px;
      margin-top: 32px;
    }
    @media (min-width: 1080px) {
      .menu {
        display: none;
      }
    }
  `,
})
export class Header {
  readonly menuOpen = input(false);
  readonly toggleMenu = output<void>();

  protected readonly nav = SITE_CONFIG.nav;
  protected readonly brand = SITE_CONFIG.brand.name;
  protected readonly scrolled = signal(false);
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
  protected readonly current = computed(() => this.i18n.langs.find((l) => l.code === this.i18n.lang())!);

  private readonly doc = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  /** Same page in another language: /fr/contact?x -> /ar/contact?x */
  protected switchUrl(code: Lang): string {
    return '/' + code + this.url().replace(/^\/[a-z]{2}(?=[/?#]|$)/, '');
  }

  protected switchTo(e: MouseEvent, code: Lang): void {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    this.router.navigateByUrl(this.switchUrl(code));
  }

  constructor() {
    effect(() => this.doc.body.classList.toggle('no-scroll', this.menuOpen()));
    this.onScroll();
  }

  onScroll(): void {
    this.scrolled.set((this.doc.defaultView?.scrollY ?? 0) > 24);
  }
}
