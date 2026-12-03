import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { WhatsappService } from '../core/whatsapp.service';
import { I18n } from '../i18n/i18n.service';
import { IconComponent } from './icon.component';

/**
 * WhatsApp call-to-action. Hidden automatically when no WhatsApp number is configured.
 * Usage: <app-wa-button label="Chat on WhatsApp" [message]="..." />
 */
@Component({
  selector: 'app-wa-button',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display:contents' },
  template: `
    @if (wa.enabled) {
      <a
        class="btn btn--wa"
        [class.btn--sm]="small()"
        [class.btn--block]="block()"
        [href]="href()"
        target="_blank"
        rel="noopener"
        [attr.aria-label]="text() + ' ' + i18n.t().common.opensWa"
      >
        <app-icon name="whatsapp" [size]="small() ? 18 : 20" />
        {{ text() }}
      </a>
    }
  `,
})
export class WaButtonComponent {
  protected readonly wa = inject(WhatsappService);
  protected readonly i18n = inject(I18n);
  /** Button text; defaults to the translated "Chat on WhatsApp". */
  readonly label = input<string | undefined>(undefined);
  protected readonly text = computed(() => this.label() ?? this.i18n.t().common.chatWhatsapp);
  /** Pre-filled message. Defaults to the translated default message. */
  readonly message = input<string | undefined>(undefined);
  readonly small = input(false);
  readonly block = input(false);
  protected readonly href = computed(() => this.wa.link(this.message()));
}
