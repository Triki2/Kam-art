import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IconName =
  | 'menu'
  | 'close'
  | 'arrow-right'
  | 'arrow-up-right'
  | 'arrow-left'
  | 'chevron-down'
  | 'plus'
  | 'check'
  | 'whatsapp'
  | 'facebook'
  | 'instagram'
  | 'linkedin'
  | 'phone'
  | 'mail'
  | 'pin'
  | 'clock'
  | 'chat'
  | 'ruler'
  | 'layers'
  | 'calendar'
  | 'handshake'
  | 'image'
  | 'search'
  | 'print'
  | 'pattern'
  | 'layout'
  | 'grid'
  | 'activity'
  | 'scissors'
  | 'needle'
  | 'send'
  | 'expand'
  | 'truck'
  | 'shield'
  | 'globe';

/** Lightweight inline SVG icon set (stroke icons, 24×24 grid). Decorative: aria-hidden. */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', style: 'display:inline-flex;line-height:0;flex:none' },
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      [attr.stroke-width]="stroke()"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      @switch (name()) {
        @case ('menu') {
          <path d="M3.5 7h17M3.5 12h17M3.5 17h11" />
        }
        @case ('close') {
          <path d="M6 6l12 12M18 6 6 18" />
        }
        @case ('arrow-right') {
          <path d="M4 12h16m-6-6 6 6-6 6" />
        }
        @case ('arrow-up-right') {
          <path d="M7 17 17 7M8 7h9v9" />
        }
        @case ('arrow-left') {
          <path d="M20 12H4m6-6-6 6 6 6" />
        }
        @case ('chevron-down') {
          <path d="m6 9 6 6 6-6" />
        }
        @case ('plus') {
          <path d="M12 5v14M5 12h14" />
        }
        @case ('check') {
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        }
        @case ('whatsapp') {
          <path
            fill="currentColor"
            stroke="none"
            d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.150c-1.48 0-2.930-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.23 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.050-.39-1.990-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.050.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z"
          />
        }
        @case ('facebook') {
          <path
            d="M14 8h2.5V4.5H14A3.5 3.5 0 0 0 10.5 8v2.5H8V14h2.5v6.5H14V14h2.5l.5-3.5h-3V8.5a.5.5 0 0 1 .5-.5Z"
          />
        }
        @case ('instagram') {
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r=".6" fill="currentColor" />
        }
        @case ('linkedin') {
          <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
          <path d="M8 10.5V16M8 7.8v.2M11.5 16v-3.2a2.2 2.2 0 0 1 4.4 0V16M11.5 10.5V16" />
        }
        @case ('phone') {
          <path
            d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5L16 14l4 1.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z"
          />
        }
        @case ('mail') {
          <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
          <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
        }
        @case ('pin') {
          <path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" />
          <circle cx="12" cy="9" r="2.5" />
        }
        @case ('clock') {
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12l3 2" />
        }
        @case ('chat') {
          <path d="M4 5.5h16v11H9l-5 4v-15Z" />
          <path d="M8 10h8M8 13h5" />
        }
        @case ('ruler') {
          <path d="M3 15.5 15.5 3 21 8.5 8.5 21 3 15.5Z" />
          <path d="m7 11.5 2 2M10 8.5l2 2M13 5.5l2 2" />
        }
        @case ('layers') {
          <path d="m12 3.5 9 4.5-9 4.5L3 8l9-4.5Z" />
          <path d="m3 12 9 4.5 9-4.5M3 16l9 4.5 9-4.5" />
        }
        @case ('calendar') {
          <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" />
          <path d="M3.5 10h17M8 3v4M16 3v4M7.5 14h2M11 14h2M14.5 14h2M7.5 17h2M11 17h2" />
        }
        @case ('handshake') {
          <path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1.2 1.2" />
          <path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1.2-1.2" />
        }
        @case ('image') {
          <rect x="3.5" y="4.5" width="17" height="15" rx="1.5" />
          <circle cx="9" cy="9.5" r="1.6" />
          <path d="m4 17 5-4.5 3.5 3 3-2.5 4.5 4" />
        }
        @case ('search') {
          <circle cx="11" cy="11" r="6.5" />
          <path d="m20 20-4.2-4.2" />
        }
        @case ('print') {
          <path d="M6.5 9V3.5h11V9" />
          <rect x="3" y="9" width="18" height="8" rx="1.5" />
          <path d="M6.5 14h11v6.5h-11zM17.5 12h.01" />
        }
        @case ('pattern') {
          <path d="M8 3.5 4 6v4l2.5-1V20.5h11V9l2.5 1V6l-4-2.5c-.5 1.6-2 2.5-4 2.5s-3.5-.9-4-2.5Z" />
          <path d="M9 13h6" stroke-dasharray="1.5 2" />
        }
        @case ('layout') {
          <rect x="3" y="4" width="18" height="16" rx="1" />
          <path d="M3 10h8V4M11 20v-6h10M15 4v6h6" />
        }
        @case ('grid') {
          <rect x="3.5" y="3.5" width="7" height="7" rx="1" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1" />
          <rect x="13.5" y="13.5" width="7" height="7" rx="1" />
        }
        @case ('activity') {
          <path d="M3 12h4l2.5-6 5 12 2.5-6h4" />
        }
        @case ('scissors') {
          <circle cx="6" cy="6.5" r="2.5" />
          <circle cx="6" cy="17.5" r="2.5" />
          <path d="M8.2 7.8 20 18M8.2 16.2 20 6" />
        }
        @case ('needle') {
          <path d="M19.5 4.5 7 17l-2.5.5L5 15 17.5 2.5a1.4 1.4 0 0 1 2 2Z" />
          <path d="M16 5.5l2 2M5 19c-2 2 4 3 7 0s5-3 7 0" />
        }
        @case ('send') {
          <path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7Z" />
        }
        @case ('truck') {
          <path d="M2.5 6h11v10h-11zM13.5 9.5h4l3 3.5v3h-7" />
          <circle cx="6.5" cy="17.5" r="1.8" />
          <circle cx="17" cy="17.5" r="1.8" />
        }
        @case ('shield') {
          <path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6Z" />
          <path d="m8.8 12 2.2 2.2 4.2-4.4" />
        }
        @case ('globe') {
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
        }
        @case ('expand') {
          <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
        }
      }
    </svg>
  `,
})
export class IconComponent {
  readonly name = input.required<IconName | (string & {})>();
  readonly size = input(20);
  readonly stroke = input(1.5);
}
