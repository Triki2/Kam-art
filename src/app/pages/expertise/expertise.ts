import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { WhatsappService } from '../../core/whatsapp.service';
import { SITE_CONFIG } from '../../config/site.config';
import { I18n } from '../../i18n/i18n.service';
import { CtaBandComponent } from '../../shared/cta-band.component';
import { IconComponent } from '../../shared/icon.component';
import { PageHeroComponent } from '../../shared/page-hero.component';
import { PhotoComponent } from '../../shared/photo.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { WaButtonComponent } from '../../shared/wa-button.component';

@Component({
  selector: 'app-expertise',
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
  templateUrl: './expertise.html',
  styleUrl: './expertise.scss',
})
export class Expertise {
  protected readonly services = SITE_CONFIG.expertise;
  protected readonly wa = inject(WhatsappService);
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;

  protected message(term: string, label: string): string {
    return this.wa.topicMessage(term === label ? term : `${term} (${label})`);
  }

  constructor() {
    inject(SeoService).page('expertise', '/expertise');
  }
}
