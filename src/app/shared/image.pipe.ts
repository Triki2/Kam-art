import { Pipe, PipeTransform } from '@angular/core';

/**
 * Image source helpers.
 * - "photo-…" ids are served by the Unsplash CDN, resized and compressed on the fly
 *   (PLACEHOLDER images — replace with real company photographs, see site.config.ts).
 * - Absolute URLs and local paths ("/images/…") are used as-is.
 */
const UNSPLASH = 'https://images.unsplash.com/';
const WIDTHS = [480, 768, 1080, 1440, 1920];

const isUnsplashId = (src: string) => src.startsWith('photo-');

export function imageUrl(src: string, width = 900, ratio?: number): string {
  if (!src) return '';
  if (!isUnsplashId(src)) return src;
  const h = ratio ? `&h=${Math.round(width * ratio)}&fit=crop&crop=entropy` : '';
  return `${UNSPLASH}${src}?auto=format&q=72&w=${width}${h}`;
}

export function imageSrcset(src: string, ratio?: number, maxWidth = 1920): string | null {
  if (!src || !isUnsplashId(src)) return null;
  return WIDTHS.filter((w) => w <= maxWidth)
    .map((w) => `${imageUrl(src, w, ratio)} ${w}w`)
    .join(', ');
}

@Pipe({ name: 'img' })
export class ImgPipe implements PipeTransform {
  transform(src: string, width = 900, ratio?: number): string {
    return imageUrl(src, width, ratio);
  }
}

@Pipe({ name: 'srcset' })
export class SrcsetPipe implements PipeTransform {
  transform(src: string, ratio?: number, maxWidth = 1920): string | null {
    return imageSrcset(src, ratio, maxWidth);
  }
}
