import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WhatsappService } from '../core/whatsapp.service';
import { SITE_CONFIG } from '../config/site.config';
import { I18n } from '../i18n/i18n.service';
import { IconComponent } from '../shared/icon.component';
import { Logo } from './logo';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, Logo, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="ftr">
      <div class="container">
        <div class="ftr__top">
          <div class="ftr__brand">
            <app-logo />
            <p class="ftr__pos">{{ t().brand.positioning }}</p>
            @if (wa.enabled) {
              <a class="btn btn--wa btn--sm" [href]="wa.link()" target="_blank" rel="noopener">
                <app-icon name="whatsapp" [size]="18" /> {{ t().common.chatWhatsapp }}
              </a>
            }
          </div>

          <div class="ftr__col">
            <h2 class="ftr__h mono">{{ t().footer.services }}</h2>
            <ul>
              <li><a [routerLink]="i18n.link('/subcontracting')">{{ t().footer.sub }}</a></li>
              @for (s of footerServices; track s.id) {
                <li>
                  <a [routerLink]="i18n.link('/expertise')" [fragment]="s.id">{{ t().expertise.items[s.id].label }}</a>
                </li>
              }
              <li><a [routerLink]="i18n.link('/expertise')">{{ t().footer.allExpertise }}</a></li>
            </ul>
          </div>

          <div class="ftr__col">
            <h2 class="ftr__h mono">{{ t().footer.company }}</h2>
            <ul>
              <li><a [routerLink]="i18n.link('/process')">{{ t().footer.howWeWork }}</a></li>
              <li><a [routerLink]="i18n.link('/gallery')">{{ t().footer.ourWork }}</a></li>
              <li><a [routerLink]="i18n.link('/contact')">{{ t().common.requestQuote }}</a></li>
            </ul>
          </div>

          <div class="ftr__col">
            <h2 class="ftr__h mono">{{ t().footer.contact }}</h2>
            <ul class="ftr__contact">
              @if (c.contact.phoneDisplay) {
                <li>
                  <app-icon name="phone" [size]="16" />
                  <a [href]="c.contact.phoneHref" dir="ltr">{{ c.contact.phoneDisplay }}</a>
                </li>
              }
              @if (c.contact.email) {
                <li>
                  <app-icon name="mail" [size]="16" />
                  <a [href]="'mailto:' + c.contact.email">{{ c.contact.email }}</a>
                </li>
              }
              @if (c.contact.address) {
                <li>
                  <app-icon name="pin" [size]="16" />
                  <a [href]="c.contact.mapsUrl" target="_blank" rel="noopener">{{ c.contact.address }}</a>
                </li>
              }
              @if (c.contact.openingHours) {
                <li><app-icon name="clock" [size]="16" /> {{ c.contact.openingHours }}</li>
              }
            </ul>
            <div class="ftr__social">
              @if (c.social.facebook) {
                <a [href]="c.social.facebook" target="_blank" rel="noopener" aria-label="Facebook">
                  <app-icon name="facebook" />
                </a>
              }
              @if (c.social.instagram) {
                <a [href]="c.social.instagram" target="_blank" rel="noopener" aria-label="Instagram">
                  <app-icon name="instagram" />
                </a>
              }
              @if (c.social.linkedin) {
                <a [href]="c.social.linkedin" target="_blank" rel="noopener" aria-label="LinkedIn">
                  <app-icon name="linkedin" />
                </a>
              }
            </div>
          </div>
        </div>

        <div class="ftr__word" aria-hidden="true">KAM ART</div>

        <div class="ftr__bottom">
          <span>© {{ year }} {{ c.brand.name }}. {{ t().footer.rights }}</span>
          <span class="mono">{{ t().footer.tagline }}</span>
        </div>
      </div>
    </footer>
  `,
  styles: `
    .ftr {
      background: var(--c-ink);
      color: var(--c-on-dark-muted);
      padding-top: clamp(64px, 8vw, 104px);
      font-size: 14.5px;
      overflow: hidden;
    }
    .ftr__top {
      display: grid;
      gap: 48px;
      grid-template-columns: 1fr;
    }
    @media (min-width: 720px) {
      .ftr__top {
        grid-template-columns: 1fr 1fr;
      }
    }
    @media (min-width: 1080px) {
      .ftr__top {
        grid-template-columns: 1.5fr 1fr 0.8fr 1.2fr;
      }
    }
    .ftr__brand {
      display: grid;
      gap: 22px;
      justify-items: start;
      max-width: 360px;
    }
    .ftr__pos {
      font-family: var(--f-display);
      font-size: 1.25rem;
      font-weight: 600;
      line-height: 1.3;
      color: var(--c-on-dark);
    }
    .ftr__h {
      margin-bottom: 18px;
      color: var(--c-accent);
      font-size: 11px;
    }
    .ftr__col ul {
      display: grid;
      gap: 10px;
    }
    .ftr__col a {
      transition: color var(--t-fast);
    }
    .ftr__col a:hover {
      color: #fff;
    }
    .ftr__contact li {
      display: flex;
      gap: 10px;
      align-items: flex-start;
    }
    .ftr__contact app-icon {
      margin-top: 4px;
      color: var(--c-on-dark);
    }
    .ftr__contact a {
      word-break: break-word;
    }
    .ftr__social {
      display: flex;
      gap: 8px;
      margin-top: 20px;
    }
    .ftr__social a {
      display: grid;
      place-items: center;
      width: 42px;
      height: 42px;
      border: 1px solid var(--c-line-dark);
      color: var(--c-on-dark);
      transition:
        background var(--t-fast),
        border-color var(--t-fast);
    }
    .ftr__social a:hover {
      background: var(--c-accent);
      border-color: var(--c-accent);
      color: #fff;
    }
    .ftr__word {
      margin-top: clamp(48px, 7vw, 96px);
      font-family: var(--f-display);
      font-weight: 800;
      font-size: clamp(4rem, 19vw, 17rem);
      line-height: 0.8;
      letter-spacing: -0.05em;
      color: transparent;
      -webkit-text-stroke: 1px rgba(255, 255, 255, 0.12);
      white-space: nowrap;
      user-select: none;
    }
    .ftr__bottom {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 12px;
      padding: 28px 0 32px;
      margin-top: 24px;
      border-top: 1px solid var(--c-line-dark);
      font-size: 13px;
    }
    .ftr__bottom .mono {
      font-size: 11px;
    }
    @media (max-width: 640px) {
      .ftr {
        padding-bottom: 72px;
      }
    }
  `,
})
export class Footer {
  protected readonly c = SITE_CONFIG;
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
  protected readonly footerServices = SITE_CONFIG.expertise.filter((s) =>
    ['patronage', 'gradation', 'placement', 'controle-qualite', 'logistique'].includes(s.id),
  );
  protected readonly wa = inject(WhatsappService);
  protected readonly year = new Date().getFullYear();
}
