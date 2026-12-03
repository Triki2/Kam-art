import { ChangeDetectionStrategy, Component, DOCUMENT, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { WhatsappService } from './core/whatsapp.service';
import { I18n } from './i18n/i18n.service';
import { SITE_CONFIG } from './config/site.config';
import { Footer } from './layout/footer';
import { Header } from './layout/header';
import { IconComponent } from './shared/icon.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'menuOpen.set(false)' },
  template: `
    <a class="skip-link" href="#main" (click)="skipToContent($event)">{{ i18n.t().common.skip }}</a>
    <app-header [menuOpen]="menuOpen()" (toggleMenu)="menuOpen.set(!menuOpen())" />
    <main id="main" tabindex="-1">
      <router-outlet />
    </main>
    <app-footer />

    @if (wa.enabled) {
      <a
        class="wa-fab"
        [class.wa-fab--hidden]="menuOpen()"
        [href]="wa.link()"
        target="_blank"
        rel="noopener"
        [attr.aria-label]="i18n.t().common.fabAria"
      >
        <app-icon name="whatsapp" [size]="28" />
        <span class="wa-fab__label">{{ i18n.t().common.chatWithUs }}</span>
      </a>
    }
  `,
  styles: `
    main {
      display: block;
      min-height: 60vh;
      outline: none;
    }
    .wa-fab {
      position: fixed;
      inset-inline-end: 22px;
      bottom: 22px;
      z-index: 40;
      display: flex;
      align-items: center;
      gap: 0;
      height: 60px;
      padding: 0 16px;
      border-radius: 999px;
      background: var(--c-wa);
      color: #fff;
      font-weight: 600;
      font-size: 14px;
      box-shadow: 0 14px 34px rgba(16, 80, 52, 0.38);
      transition:
        transform var(--t-fast),
        background var(--t-fast),
        opacity var(--t-fast),
        gap var(--t);
    }
    .wa-fab::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
      border: 2px solid var(--c-wa);
      animation: waPulse 2.6s var(--ease) infinite;
    }
    .wa-fab__label {
      max-width: 0;
      overflow: hidden;
      white-space: nowrap;
      transition: max-width var(--t);
    }
    .wa-fab:hover {
      background: var(--c-wa-strong);
      transform: translateY(-3px);
      gap: 10px;
    }
    .wa-fab:hover .wa-fab__label {
      max-width: 140px;
    }
    .wa-fab--hidden {
      opacity: 0;
      pointer-events: none;
    }
    @keyframes waPulse {
      0% {
        transform: scale(1);
        opacity: 0.7;
      }
      70%,
      100% {
        transform: scale(1.35);
        opacity: 0;
      }
    }
    @media (max-width: 640px) {
      .wa-fab {
        inset-inline-end: 14px;
        bottom: 14px;
        height: 56px;
        padding: 0 14px;
      }
    }
  `,
})
export class App {
  protected readonly wa = inject(WhatsappService);
  protected readonly menuOpen = signal(false);
  protected readonly i18n = inject(I18n);

  /** With <base href="/">, "#main" would resolve to "/#main" — focus <main> directly instead. */
  protected skipToContent(e: Event): void {
    e.preventDefault();
    const main = document.getElementById('main');
    main?.focus();
    main?.scrollIntoView();
  }

  constructor() {
    // Apply brand colours from the central config.
    const root = inject(DOCUMENT).documentElement;
    Object.entries(SITE_CONFIG.theme).forEach(([k, v]) => root.style.setProperty(k, v));

    // Close the mobile menu on navigation; scroll to top when the page changes.
    let lastPath = '';
    inject(Router)
      .events.pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.menuOpen.set(false);
        const [path, hash] = [e.urlAfterRedirects.split(/[?#]/)[0], e.urlAfterRedirects.split('#')[1]];
        if (path !== lastPath && !hash && typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        lastPath = path;
      });
  }
}
