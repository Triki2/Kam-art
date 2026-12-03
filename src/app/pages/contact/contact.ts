import { ChangeDetectionStrategy, Component, computed, inject, input, signal, effect } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { SeoService } from '../../core/seo.service';
import { QuoteRequest, WhatsappService } from '../../core/whatsapp.service';
import { QuoteServiceId, SITE_CONFIG } from '../../config/site.config';
import { I18n } from '../../i18n/i18n.service';
import { IconComponent } from '../../shared/icon.component';
import { PageHeroComponent } from '../../shared/page-hero.component';

type Status =
  | { kind: 'idle' }
  | { kind: 'whatsapp' }
  | { kind: 'email' }
  | { kind: 'sending' }
  | { kind: 'sent' }
  | { kind: 'error' };

/** At least one way to reach the client: email or phone. */
function emailOrPhone(group: AbstractControl): ValidationErrors | null {
  const email = (group.get('email')?.value ?? '').trim();
  const phone = (group.get('phone')?.value ?? '').trim();
  return email || phone ? null : { contactRequired: true };
}

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, IconComponent, PageHeroComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly fb = inject(FormBuilder);
  protected readonly wa = inject(WhatsappService);
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
  protected readonly c = SITE_CONFIG;
  protected readonly services = SITE_CONFIG.quoteServices;
  protected readonly hasEndpoint = SITE_CONFIG.formEndpoint.trim().length > 0;

  /** Pre-selects a service from `?service=…` (links from service pages, e.g. ?service=sub). */
  readonly service = input<string | undefined>(undefined);

  protected readonly form = this.fb.nonNullable.group(
    {
      fullName: ['', [Validators.required, Validators.maxLength(120)]],
      company: ['', [Validators.maxLength(160)]],
      email: ['', [Validators.email, Validators.maxLength(160)]],
      phone: ['', [Validators.pattern(/^[+()\d\s.-]{6,25}$/)]],
      service: ['', Validators.required],
      quantity: ['', [Validators.maxLength(120)]],
      description: ['', [Validators.required, Validators.minLength(15), Validators.maxLength(3000)]],
      requirements: ['', [Validators.maxLength(2000)]],
    },
    { validators: emailOrPhone },
  );

  protected readonly submitted = signal(false);
  protected readonly status = signal<Status>({ kind: 'idle' });

  private readonly value = toSignal(this.form.valueChanges, { initialValue: this.form.getRawValue() });

  /** Form value with the service id replaced by its label in the current language. */
  private request(v: Partial<QuoteRequest>): Partial<QuoteRequest> {
    const label = this.t().services[v.service as QuoteServiceId];
    return { ...v, service: label ?? v.service };
  }

  /** Live preview of the message that will be sent. */
  protected readonly preview = computed(() => this.wa.quoteMessage(this.request(this.value() as Partial<QuoteRequest>)));

  constructor() {
    inject(SeoService).page('contact', '/contact');

    effect(() => {
      const s = this.service();
      if (s && this.services.includes(s as QuoteServiceId)) this.form.controls.service.setValue(s);
    });
  }

  /** Error message for a field, shown once the user touched it or tried to submit. */
  protected error(name: keyof typeof this.form.controls): string | null {
    const ctrl = this.form.controls[name];
    if (!(ctrl.touched || this.submitted()) || ctrl.valid) return null;
    const e = ctrl.errors ?? {};
    const tc = this.t().contact;
    if (e['required']) return tc.errRequired;
    if (e['email']) return tc.errEmail;
    if (e['pattern']) return tc.errPhone;
    if (e['minlength']) return this.i18n.format(tc.errMin, { n: e['minlength'].requiredLength });
    if (e['maxlength']) return tc.errMax;
    return tc.errOther;
  }

  protected contactError(): boolean {
    const touched = this.form.controls.email.touched || this.form.controls.phone.touched;
    return !!this.form.errors?.['contactRequired'] && (touched || this.submitted());
  }

  private validate(): boolean {
    this.submitted.set(true);
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.status.set({ kind: 'idle' });
      // Move focus to the first invalid field (controls are declared in visual order).
      const order = Object.keys(this.form.controls) as (keyof typeof this.form.controls)[];
      const needsContact = !!this.form.errors?.['contactRequired'];
      const first = order.find((k) => this.form.controls[k].invalid || (k === 'email' && needsContact));
      const el =
        first === 'service'
          ? document.querySelector<HTMLElement>('.services input')
          : first
            ? document.getElementById(first)
            : null;
      el?.focus();
      return false;
    }
    return true;
  }

  sendWhatsapp(): void {
    if (!this.validate()) return;
    window.open(this.wa.link(this.wa.quoteMessage(this.request(this.form.getRawValue()))), '_blank', 'noopener');
    this.status.set({ kind: 'whatsapp' });
  }

  sendEmail(): void {
    if (!this.validate()) return;
    window.location.href = this.wa.quoteMailto(this.request(this.form.getRawValue()));
    this.status.set({ kind: 'email' });
  }

  /** Real submission — only available when SITE_CONFIG.formEndpoint is configured. */
  async submit(): Promise<void> {
    if (!this.hasEndpoint) {
      this.sendWhatsapp();
      return;
    }
    if (!this.validate()) return;
    this.status.set({ kind: 'sending' });
    try {
      const res = await fetch(SITE_CONFIG.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...this.request(this.form.getRawValue()), language: this.i18n.lang() }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this.status.set({ kind: 'sent' });
      this.form.reset();
      this.submitted.set(false);
    } catch {
      this.status.set({ kind: 'error' });
    }
  }
}
