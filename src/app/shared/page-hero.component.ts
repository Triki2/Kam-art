import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { RouterLink } from '@angular/router';
import { PhotoComponent } from './photo.component';

/**
 * Full-bleed hero used at the top of inner pages.
 * Projected content (<ng-content>) is placed under the text — typically CTA buttons.
 */
@Component({
  selector: 'app-page-hero',
  imports: [PhotoComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero" [class.hero--tall]="tall()">
      <div class="hero__bg">
        <app-photo [src]="image()" [alt]="imageAlt()" [priority]="true" [width]="1920" />
      </div>
      <div class="hero__shade"></div>
      <div class="container hero__inner">
        <nav class="crumbs mono" [attr.aria-label]="i18n.t().common.breadcrumb">
          <a [routerLink]="i18n.link('/')">{{ i18n.t().common.home }}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{{ crumb() }}</span>
        </nav>
        <span class="eyebrow">{{ eyebrow() }}</span>
        <h1 class="h1 hero__title">{{ title() }}</h1>
        @if (text()) {
          <p class="lead hero__text">{{ text() }}</p>
        }
        <div class="hero__actions"><ng-content /></div>
      </div>
      @if (index()) {
        <span class="hero__index mono" aria-hidden="true">{{ index() }}</span>
      }
    </section>
  `,
  styles: `
    .hero {
      position: relative;
      display: flex;
      align-items: flex-end;
      min-height: min(78vh, 760px);
      padding: calc(var(--header-h) + 64px) 0 clamp(48px, 7vw, 96px);
      color: #fff;
      background: var(--c-navy);
      overflow: hidden;
      isolation: isolate;
    }
    .hero--tall {
      min-height: min(92vh, 900px);
    }
    .hero__bg {
      position: absolute;
      inset: 0;
      z-index: -2;
      animation: heroZoom 14s var(--ease) both;
    }
    .hero__bg img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .hero__shade {
      position: absolute;
      inset: 0;
      z-index: -1;
      background:
        linear-gradient(180deg, rgba(26, 16, 48, 0.7) 0%, rgba(26, 16, 48, 0.15) 35%, rgba(26, 16, 48, 0.92) 100%),
        linear-gradient(90deg, rgba(26, 16, 48, 0.75) 0%, rgba(26, 16, 48, 0) 70%);
    }
:host-context([dir='rtl']) .hero__shade {
      transform: scaleX(-1);
    }
    .hero__inner {
      display: grid;
      gap: 22px;
      justify-items: start;
    }
    .crumbs {
      display: flex;
      gap: 10px;
      color: rgba(255, 255, 255, 0.6);
      font-size: 11px;
    }
    .crumbs a:hover {
      color: #fff;
    }
    .crumbs [aria-current] {
      color: rgba(255, 255, 255, 0.9);
    }
    .hero__title {
      max-width: 16ch;
    }
    .hero__text {
      color: rgba(233, 237, 243, 0.85);
      max-width: 58ch;
    }
    .hero__actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 8px;
    }
    .hero__actions:empty {
      display: none;
    }
    .hero__index {
      position: absolute;
      inset-inline-end: var(--gutter);
      bottom: clamp(48px, 7vw, 96px);
      color: rgba(255, 255, 255, 0.5);
      writing-mode: vertical-rl;
      letter-spacing: 0.3em;
    }
    @keyframes heroZoom {
      from {
        transform: scale(1.08);
      }
      to {
        transform: scale(1);
      }
    }
    @media (max-width: 720px) {
      .hero__index {
        display: none;
      }
    }
  `,
})
export class PageHeroComponent {
  protected readonly i18n = inject(I18n);
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly text = input('');
  readonly image = input.required<string>();
  readonly imageAlt = input('');
  readonly crumb = input.required<string>();
  readonly index = input('');
  readonly tall = input(false);
}
