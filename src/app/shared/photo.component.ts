import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IMAGES } from '../config/site.config';
import { imageSrcset, imageUrl } from './image.pipe';

/**
 * Responsive, lazy-loaded image. Accepts Unsplash ids ("photo-…") or local paths
 * ("/images/…"). Fills its parent (use inside a `.media` box with an aspect ratio).
 */
@Component({
  selector: 'app-photo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display:contents' },
  template: `
    <img
      [src]="url()"
      [attr.srcset]="srcset()"
      [attr.sizes]="sizes()"
      [alt]="alt()"
      [attr.loading]="priority() ? 'eager' : 'lazy'"
      [attr.fetchpriority]="priority() ? 'high' : null"
      decoding="async"
      [attr.width]="width()"
      [attr.height]="ratio() ? width() * ratio()! : null"
    />
  `,
})
export class PhotoComponent {
  readonly src = input.required<string>();
  readonly alt = input('');
  /** Height / width ratio used to crop on the CDN (e.g. 1.25 for 4:5). */
  readonly ratio = input<number | undefined>(undefined);
  readonly sizes = input('100vw');
  readonly width = input(1200);
  readonly maxWidth = input(1920);
  readonly priority = input(false);

  /** Accepts a key of IMAGES (e.g. 'fabricRolls'), an Unsplash id or a local path. */
  private readonly source = computed(() => (IMAGES as Record<string, string>)[this.src()] ?? this.src());
  protected readonly url = computed(() => imageUrl(this.source(), this.width(), this.ratio()));
  protected readonly srcset = computed(() =>
    imageSrcset(this.source(), this.ratio(), this.maxWidth()),
  );
}
