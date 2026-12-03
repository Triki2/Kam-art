import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SITE_CONFIG } from '../config/site.config';

/** Brand wordmark. Uses SITE_CONFIG.brand.logoImage when provided. */
@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (logoImage) {
      <img class="logo-img" [src]="logoImage" [alt]="name" height="48" />
    } @else {
      <span class="mark" [class.mark--dark]="dark()">
        <span class="mark__sq" aria-hidden="true">K</span>
        <span class="mark__txt">
          <span class="mark__main">KAM ART</span>
          <span class="mark__sub">Clothing</span>
        </span>
      </span>
    }
  `,
  styles: `
    :host {
      display: inline-flex;
    }
    .logo-img {
      height: 48px;
      width: auto;
      border-radius: 8px;
    }
    .mark {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      color: #fff;
    }
    .mark--dark {
      color: var(--c-ink);
    }
    .mark__sq {
      display: grid;
      place-items: center;
      width: 38px;
      height: 38px;
      background: var(--c-accent);
      color: #fff;
      font-family: var(--f-display);
      font-weight: 800;
      font-size: 20px;
      letter-spacing: -0.02em;
    }
    .mark__txt {
      display: grid;
      line-height: 1;
    }
    .mark__main {
      font-family: var(--f-display);
      font-weight: 800;
      font-size: 19px;
      letter-spacing: 0.06em;
    }
    .mark__sub {
      margin-top: 4px;
      font-family: var(--f-mono);
      font-size: 9.5px;
      font-weight: 500;
      letter-spacing: 0.42em;
      text-transform: uppercase;
      opacity: 0.7;
    }
  `,
})
export class Logo {
  /** Dark ink version, for light backgrounds. */
  readonly dark = input(false);
  readonly logoImage = SITE_CONFIG.brand.logoImage;
  readonly name = SITE_CONFIG.brand.name;
}
