import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { WhatsappService } from '../../core/whatsapp.service';
import { SITE_CONFIG } from '../../config/site.config';
import { I18n } from '../../i18n/i18n.service';
import { CtaBandComponent } from '../../shared/cta-band.component';
import { IconComponent } from '../../shared/icon.component';
import { PhotoComponent } from '../../shared/photo.component';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-home',
  imports: [RouterLink, IconComponent, PhotoComponent, RevealDirective, CtaBandComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly c = SITE_CONFIG;
  protected readonly wa = inject(WhatsappService);
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;

  /** Design office services (first three) and production management (the rest). */
  protected readonly technical = SITE_CONFIG.expertise.slice(0, 3);
  protected readonly management = SITE_CONFIG.expertise.slice(3);

  constructor() {
    inject(SeoService).page('home', '/');
  }
}
