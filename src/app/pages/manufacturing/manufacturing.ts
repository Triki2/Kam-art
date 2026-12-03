import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { WhatsappService } from '../../core/whatsapp.service';
import { SITE_CONFIG } from '../../config/site.config';
import { I18n } from '../../i18n/i18n.service';
import { CtaBandComponent } from '../../shared/cta-band.component';
import { IconComponent, IconName } from '../../shared/icon.component';
import { PageHeroComponent } from '../../shared/page-hero.component';
import { PhotoComponent } from '../../shared/photo.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { WaButtonComponent } from '../../shared/wa-button.component';

interface Highlight {
  icon: IconName;
  term: string;
  label: string;
  text: string;
  link: { path: string; fragment?: string };
}

/** Subcontracting & factory sourcing page (/:lang/subcontracting). */
@Component({
  selector: 'app-manufacturing',
  imports: [
    RouterLink,
    IconComponent,
    PhotoComponent,
    RevealDirective,
    WaButtonComponent,
    PageHeroComponent,
    CtaBandComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './manufacturing.html',
  styleUrl: './manufacturing.scss',
})
export class Manufacturing {
  protected readonly m = SITE_CONFIG.sub;
  protected readonly wa = inject(WhatsappService);
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
  protected readonly waMessage = computed(() => this.wa.topicMessage(this.t().wa.topicSub));

  protected readonly highlights = computed<Highlight[]>(() => {
    const t = this.t();
    return [
      { icon: 'needle', term: t.sub.hlSubFr, label: t.sub.hlSubEn, text: t.sub.hlSubText, link: { path: '/contact' } },
      { icon: 'search', term: t.sub.hlSrcFr, label: t.sub.hlSrcEn, text: t.sub.hlSrcText, link: { path: '/contact' } },
      ...SITE_CONFIG.expertise
        .filter((s) => !['conseil', 'affectation', 'planification'].includes(s.id))
        .map((s) => ({
          icon: s.icon,
          term: s.term,
          label: t.expertise.items[s.id].label,
          text: t.expertise.items[s.id].summary,
          link: { path: '/expertise', fragment: s.id },
        })),
    ];
  });

  constructor() {
    inject(SeoService).page('sub', '/subcontracting');
  }
}
