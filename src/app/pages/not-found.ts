import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../core/seo.service';
import { I18n } from '../i18n/i18n.service';
import { IconComponent } from '../shared/icon.component';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let tn = i18n.t().notFound;
    <section class="nf">
      <div class="container nf__inner">
        <span class="eyebrow">{{ tn.eyebrow }}</span>
        <h1 class="h1">{{ tn.title }}</h1>
        <p class="lead">{{ tn.text }}</p>
        <div class="btn-row">
          <a class="btn btn--accent" [routerLink]="i18n.link('/')">{{ tn.back }} <app-icon name="arrow-right" [size]="18" /></a>
          <a class="btn btn--ghost-light" [routerLink]="i18n.link('/contact')">{{ tn.contact }}</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .nf {
      display: flex;
      align-items: center;
      min-height: 80vh;
      padding: calc(var(--header-h) + 64px) 0 80px;
      background: var(--c-navy);
      color: #fff;
    }
    .nf__inner {
      display: grid;
      gap: 24px;
      justify-items: start;
    }
  `,
})
export class NotFound {
  protected readonly i18n = inject(I18n);

  constructor() {
    inject(SeoService).page('notFound', '/404');
  }
}
