import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { GalleryCategory, IMAGES, SITE_CONFIG } from '../../config/site.config';
import { I18n } from '../../i18n/i18n.service';
import { CtaBandComponent } from '../../shared/cta-band.component';
import { IconComponent } from '../../shared/icon.component';
import { imageUrl } from '../../shared/image.pipe';
import { PageHeroComponent } from '../../shared/page-hero.component';
import { PhotoComponent } from '../../shared/photo.component';

@Component({
  selector: 'app-gallery',
  imports: [RouterLink, IconComponent, PhotoComponent, PageHeroComponent, CtaBandComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
})
export class Gallery {
  private readonly router = inject(Router);
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;

  /** Bound from the `?category=` query parameter. */
  readonly category = input<string | undefined>(undefined);

  protected readonly categories = SITE_CONFIG.galleryCategories;
  protected readonly total = SITE_CONFIG.gallery.length;
  protected readonly active = computed<GalleryCategory | 'all'>(() => {
    const c = this.category();
    return this.categories.includes(c as GalleryCategory) ? (c as GalleryCategory) : 'all';
  });
  protected readonly items = computed(() => {
    const a = this.active();
    return a === 'all' ? SITE_CONFIG.gallery : SITE_CONFIG.gallery.filter((g) => g.category === a);
  });
  protected readonly countOf = (id: GalleryCategory) => SITE_CONFIG.gallery.filter((g) => g.category === id).length;

  /* ----- Lightbox ----- */
  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('lightbox');
  protected readonly current = signal(-1);
  protected readonly currentItem = computed(() => this.items()[this.current()]);
  protected readonly fullUrl = (key: keyof typeof IMAGES) => imageUrl(IMAGES[key], 1800);

  constructor() {
    inject(SeoService).page('gallery', '/gallery');
  }

  setCategory(id: GalleryCategory | 'all'): void {
    this.router.navigate([], {
      queryParams: { category: id === 'all' ? null : id },
      replaceUrl: true,
    });
  }

  open(index: number): void {
    this.current.set(index);
    this.dialog()?.nativeElement.showModal();
  }

  close(): void {
    this.dialog()?.nativeElement.close();
  }

  onClosed(): void {
    this.current.set(-1);
  }

  step(delta: number): void {
    const n = this.items().length;
    this.current.update((i) => (i + delta + n) % n);
  }

  /** Arrow keys follow the reading direction (reversed in Arabic). */
  onKey(e: KeyboardEvent): void {
    const rtl = this.i18n.dir() === 'rtl';
    if (e.key === 'ArrowRight') this.step(rtl ? -1 : 1);
    if (e.key === 'ArrowLeft') this.step(rtl ? 1 : -1);
  }

  /** Close when clicking the backdrop (outside the figure). */
  onDialogClick(e: MouseEvent): void {
    if (e.target === this.dialog()?.nativeElement) this.close();
  }
}
