import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { IconComponent } from './icon.component';
import { PhotoComponent } from './photo.component';
import { RevealDirective } from './reveal.directive';
import { WaButtonComponent } from './wa-button.component';

/** Closing call-to-action band with WhatsApp + quote buttons. */
@Component({
  selector: 'app-cta-band',
  imports: [RouterLink, IconComponent, PhotoComponent, RevealDirective, WaButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="cta" aria-labelledby="cta-title">
      <div class="cta__bg">
        <app-photo [src]="image()" alt="" [width]="1600" />
      </div>
      <div class="container cta__inner" appReveal>
        <span class="eyebrow">{{ eyebrow() ?? i18n.t().cta.eyebrow }}</span>
        <h2 class="h1 cta__title" id="cta-title">{{ title() ?? i18n.t().cta.title }}</h2>
        <p class="lead cta__text">{{ text() ?? i18n.t().cta.text }}</p>
        <div class="btn-row">
          <app-wa-button [label]="i18n.t().common.discussWhatsapp" [message]="message()" />
          <a class="btn btn--ghost-light" [routerLink]="i18n.link('/contact')">
            {{ i18n.t().common.requestQuote }} <app-icon name="arrow-right" [size]="18" />
          </a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .cta {
      position: relative;
      padding-block: clamp(88px, 12vw, 168px);
      color: #fff;
      background: var(--c-navy);
      overflow: hidden;
      isolation: isolate;
    }
    .cta__bg {
      position: absolute;
      inset: 0;
      z-index: -1;
      opacity: 0.28;
    }
    .cta__bg img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: grayscale(0.6);
    }
    .cta::after {
      content: '';
      position: absolute;
      inset: 0;
      z-index: -1;
      background: radial-gradient(ellipse at 20% 50%, rgba(26, 16, 48, 0.2), rgba(26, 16, 48, 0.9) 70%);
    }
    .cta__inner {
      display: grid;
      gap: 24px;
      justify-items: start;
    }
    .cta__title {
      max-width: 15ch;
    }
    .cta__text {
      color: rgba(233, 237, 243, 0.8);
    }
  `,
})
export class CtaBandComponent {
  protected readonly i18n = inject(I18n);
  /** Texts default to the translated `cta` block. */
  readonly eyebrow = input<string | undefined>(undefined);
  readonly title = input<string | undefined>(undefined);
  readonly text = input<string | undefined>(undefined);
  /** WhatsApp pre-filled message (defaults to the configured one). */
  readonly message = input<string | undefined>(undefined);
  readonly image = input<string>('threadSpools');
}
