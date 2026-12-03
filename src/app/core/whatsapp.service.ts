import { Injectable, inject } from '@angular/core';
import { SITE_CONFIG } from '../config/site.config';
import { I18n } from '../i18n/i18n.service';

export interface QuoteRequest {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  /** Service label (already translated). */
  service: string;
  quantity: string;
  description: string;
  requirements: string;
}

/**
 * Builds pre-filled WhatsApp (wa.me) and email (mailto:) links, in the
 * visitor's language. Nothing is sent automatically: the visitor reviews the
 * message in WhatsApp or in their email app and sends it themself.
 */
@Injectable({ providedIn: 'root' })
export class WhatsappService {
  private readonly i18n = inject(I18n);
  readonly number = SITE_CONFIG.whatsappNumber.replace(/\D/g, '');
  readonly enabled = this.number.length > 0;

  /** wa.me link with a pre-filled message (defaults to the translated default message). */
  link(message?: string): string {
    const text = message ?? this.i18n.t().wa.default;
    return `https://wa.me/${this.number}?text=${encodeURIComponent(text)}`;
  }

  /** Short contextual message, e.g. from the subcontracting page. */
  topicMessage(topic: string): string {
    return this.i18n.format(this.i18n.t().wa.topic, { brand: SITE_CONFIG.brand.name, topic });
  }

  /** Full quote request message built from the contact form. */
  quoteMessage(q: Partial<QuoteRequest>): string {
    const w = this.i18n.t().wa;
    const line = (label: string, value?: string) => (value && value.trim() ? `${label}: ${value.trim()}` : null);
    return [
      this.i18n.format(w.greeting, { brand: SITE_CONFIG.brand.name }),
      w.intro,
      ``,
      line(w.name, q.fullName),
      line(w.company, q.company),
      line(w.service, q.service),
      line(w.quantity, q.quantity),
      line(w.email, q.email),
      line(w.phone, q.phone),
      q.description?.trim() ? `\n${w.description}:\n${q.description.trim()}` : null,
      q.requirements?.trim() ? `\n${w.requirements}:\n${q.requirements.trim()}` : null,
    ]
      .filter((l): l is string => l !== null)
      .join('\n');
  }

  /** mailto: link with the same quote request, as an alternative to WhatsApp. */
  quoteMailto(q: Partial<QuoteRequest>): string {
    const w = this.i18n.t().wa;
    const subject = `${w.subject} — ${q.service || w.subjectFallback}${q.company ? ` — ${q.company}` : ''}`;
    return `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(this.quoteMessage(q))}`;
  }
}
