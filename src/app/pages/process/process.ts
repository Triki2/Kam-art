import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { SITE_CONFIG } from '../../config/site.config';
import { I18n } from '../../i18n/i18n.service';
import { CtaBandComponent } from '../../shared/cta-band.component';
import { IconComponent } from '../../shared/icon.component';
import { PageHeroComponent } from '../../shared/page-hero.component';
import { PhotoComponent } from '../../shared/photo.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { WaButtonComponent } from '../../shared/wa-button.component';

@Component({
  selector: 'app-process',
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
  templateUrl: './process.html',
  styleUrl: './process.scss',
})
export class Process {
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
  /** One illustrative photo per stage (same order as the translated steps). */
  protected readonly stepImages = SITE_CONFIG.processImages;
  protected readonly stepIcons = ['chat', 'search', 'pattern', 'calendar', 'needle', 'shield'] as const;

  constructor() {
    inject(SeoService).page('process', '/process');
  }
}
