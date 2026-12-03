/**
 * ============================================================================
 *  KAM ART CLOTHING — CENTRAL SITE CONFIGURATION
 * ============================================================================
 *  Non-text settings live here: brand name, logo, colours, contact details,
 *  WhatsApp number, social links, photos and the order of the services.
 *
 *  TEXTS (4 languages) live in src/app/i18n/ :
 *    fr.ts (français) · en.ts (English) · ar.ts (العربية) · it.ts (italiano)
 *  Every file has exactly the same keys — change the text, keep the keys.
 *
 *  PHOTOS
 *  ------
 *  Every image is referenced through `IMAGES` below. Values starting with
 *  "photo-" are free-licence placeholder photos served by the Unsplash CDN.
 *  To use your own photos: copy them into `public/images/` and replace the
 *  value with the local path, e.g. `operatorSewing: '/images/atelier.jpg'`.
 *
 *  CONTENT RULES
 *  -------------
 *  KAM ART CLOTHING is a service company (no production, no printing of
 *  fabric — only plotting of markers). Nothing claims production capacities,
 *  certifications, client names or company history. Fields that need
 *  confirmation from the company are marked "TO CONFIRM" and are hidden on
 *  the website while they are empty.
 * ============================================================================
 */

import type { IconName } from '../shared/icon.component';

/* ---------------------------------------------------------------------------
 *  Photo library (placeholders — replace with real company photographs)
 * ------------------------------------------------------------------------ */
export const IMAGES = {
  // Printed fabrics
  fabricFloral: 'photo-1451928803901-7357a9e01215',
  fabricRedDots: 'photo-1707398255170-60c2b483a6fa',
  fabricVintage: 'photo-1792740805960-84d71e9f42cc',
  fabricOrnament: 'photo-1761516126149-b570f4e8c899',
  fabricHanging: 'photo-1773846012458-e6a66c26e49f',
  fabricRolls: 'photo-1771098403201-8d0d32e2a062',
  fabricRollsStack: 'photo-1771098403216-ca0c3c2858c0',
  fabricStrips: 'photo-1787220272467-ec8ab24bc679',
  fabricWhite: 'photo-1534639077088-d702bcf685e7',
  fabricShelf: 'photo-1640767760729-7bfb6ce43ad4',
  fabricStock: 'photo-1775178120117-f2dfe8ce55e9',
  fabricSwatches: 'photo-1781888699751-15f2b304693c',
  fabricSwatchesSketch: 'photo-1770970831074-6e88b6cc260b',
  // Garment production
  productionLine: 'photo-1589793463357-5fb813435467',
  productionHall: 'photo-1741176505800-caaa3a52631a',
  operatorFactory: 'photo-1772351721310-0aa6b2d5ee49',
  operatorSewing: 'photo-1768745888568-b3ef7c7ba366',
  threadSpools: 'photo-1783070610671-1cc98dffba42',
  machinesRow: 'photo-1675176785803-bffbbb0cd2f4',
  machineCloseup: 'photo-1742674537189-415cfb85ce05',
  qualityInspection: 'photo-1789845137175-2bf07f7af6a4',
  cuttingTable: 'photo-1634713157685-676e35324215',
  // Technical preparation
  patternDrawing: 'photo-1771587756631-6cffb69fc434',
  patternCutting: 'photo-1787046426124-6f071dade5a6',
  fabricCutting: 'photo-1764298493231-59ae059cdc7e',
  patternPins: 'photo-1552737894-aae873ee2737',
  patternStudio: 'photo-1753162658094-86e570c6a707',
  measuring: 'photo-1753162658718-0e1bfc465ea8',
  sketchesBoard: 'photo-1753164597585-6d42636ea099',
  planningMeeting: 'photo-1753162658547-f017a4d84541',
  // Finished garments
  rackNeutral: 'photo-1603400521630-9f2de124b33b',
  rackShirts: 'photo-1489987707025-afc232f7ea0f',
  shirtHanger: 'photo-1604506847073-4a8e18e07d92',
  // Client workspace (KAM ART premises)
  officeWorkspace: 'photo-1595846265893-f433f6cca81d',
} as const;

/* ---------------------------------------------------------------------------
 *  Types
 * ------------------------------------------------------------------------ */
export type ImageKey = keyof typeof IMAGES;

export type ExpertiseId =
  | 'patronage'
  | 'gradation'
  | 'placement'
  | 'affectation'
  | 'conseil'
  | 'suivi-production'
  | 'planification'
  | 'controle-qualite'
  | 'logistique';

export type QuoteServiceId =
  | 'sub'
  | 'patronage'
  | 'gradation'
  | 'placement'
  | 'quality'
  | 'logistics'
  | 'followup'
  | 'other';

export interface ExpertiseService {
  /** Anchor id on the Expertise page (e.g. /fr/expertise#patronage); texts in i18n `expertise.items`. */
  id: ExpertiseId;
  /** French professional term, shown as the main label in every language. */
  term: string;
  icon: IconName;
  image: ImageKey;
  /** Matching option of the quote form (see `quoteServices`). */
  formService: QuoteServiceId;
}

export type GalleryCategory = 'manufacturing' | 'pattern' | 'fabric' | 'workshop' | 'garments';

export interface GalleryItem {
  /** Photo (key of IMAGES); its alt text comes from i18n `alt`. */
  image: ImageKey;
  category: GalleryCategory;
  /** Optional layout hint: 'tall' or 'wide' tiles. */
  span?: 'tall' | 'wide';
}

/* ---------------------------------------------------------------------------
 *  Main configuration
 * ------------------------------------------------------------------------ */
export const SITE_CONFIG = {
  brand: {
    name: 'KAM ART CLOTHING',
    shortName: 'KAM ART',
    /** Image logo (in /public). Leave empty ('') to use the text wordmark. */
    logoImage: '/images/logo.png',
    siteUrl: 'https://kam-art-clothing.com',
  },

  /** Home page "founder" section. Leave name / photo empty ('') to hide them. */
  founder: {
    name: '', // e.g. 'Prénom Nom'
    photo: '', // e.g. '/images/founder.jpg' (file in /public/images)
  },

  /**
   * Brand colours (taken from the logo), applied at runtime as CSS custom
   * properties: changing a value here re-themes the whole website.
   */
  theme: {
    '--c-navy': '#1a1030',
    '--c-navy-2': '#251842',
    '--c-ink': '#16121f',
    '--c-accent': '#8f3fe8',
    '--c-accent-strong': '#7629cf',
  } as Record<string, string>,

  /**
   * Contact details.
   * Taken from the company's public Facebook page (facebook.com/meherkamm).
   * Please re-confirm them before launch. Empty values are hidden.
   */
  contact: {
    phoneDisplay: '+216 29 316 305',
    phoneHref: 'tel:+21629316305',
    email: 'meher.kamoun69@gmail.com',
    address: 'Rue de la Parfumerie, Manouba, Tunisie',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rue+de+la+Parfumerie+Manouba+Tunisie',
    openingHours: '', // TO CONFIRM — hidden while empty
  },

  /**
   * WhatsApp number in international format, digits only (no +, no spaces).
   * Current value: number shown on the company's Facebook cover — please confirm.
   * Leave empty ('') to hide every WhatsApp button on the website.
   * The pre-filled messages are in the i18n files (key `wa`).
   */
  whatsappNumber: '21629316305',

  /**
   * Optional form backend. When empty, the quote form opens WhatsApp or the
   * visitor's email app with the request pre-filled (nothing is sent silently).
   * To receive submissions directly, paste an endpoint that accepts JSON POST
   * requests — e.g. a Formspree form URL 'https://formspree.io/f/xxxxxxx'.
   */
  formEndpoint: '',

  social: {
    facebook: 'https://www.facebook.com/meherkamm',
    instagram: '', // TO CONFIRM — hidden while empty
    linkedin: '', // TO CONFIRM — hidden while empty
  },

  /** Main navigation (labels in i18n `nav`). */
  nav: [
    { key: 'sub', path: '/subcontracting' },
    { key: 'expertise', path: '/expertise' },
    { key: 'process', path: '/process' },
    { key: 'gallery', path: '/gallery' },
  ] as const,

  /* Photos used by the pages */
  home: {
    heroImage: 'operatorSewing' as ImageKey,
    introImage: 'patternStudio' as ImageKey,
    introImageSecondary: 'fabricRolls' as ImageKey,
  },
  sub: {
    heroImage: 'productionHall' as ImageKey,
    /** Exact scope (product types, minimums, lead times…). TO CONFIRM — hidden while empty. */
    scope: [] as { label: string; value: string }[],
  },
  /** One photo per stage of the process (same order as i18n `process.steps`). */
  processImages: [
    'sketchesBoard',
    'planningMeeting',
    'patternDrawing',
    'machinesRow',
    'operatorFactory',
    'qualityInspection',
  ] as ImageKey[],

  /* -------------------------------------------------------------------------
   *  Expertise (order of the services; texts in i18n `expertise.items`)
   * ---------------------------------------------------------------------- */
  expertise: [
    { id: 'patronage', term: 'Patronage', icon: 'pattern', image: 'patternDrawing', formService: 'patronage' },
    { id: 'gradation', term: 'Gradation', icon: 'ruler', image: 'measuring', formService: 'gradation' },
    { id: 'placement', term: 'Placement & tracés', icon: 'layout', image: 'patternCutting', formService: 'placement' },
    { id: 'affectation', term: 'Affectation des modèles', icon: 'grid', image: 'machinesRow', formService: 'sub' },
    { id: 'conseil', term: 'Conseil et suivi', icon: 'chat', image: 'planningMeeting', formService: 'other' },
    { id: 'suivi-production', term: 'Suivi production', icon: 'activity', image: 'productionLine', formService: 'followup' },
    { id: 'planification', term: 'Planification des commandes', icon: 'calendar', image: 'sketchesBoard', formService: 'followup' },
    { id: 'controle-qualite', term: 'Contrôle qualité', icon: 'shield', image: 'qualityInspection', formService: 'quality' },
    { id: 'logistique', term: 'Logistique & douane', icon: 'truck', image: 'fabricStock', formService: 'logistics' },
  ] as ExpertiseService[],

  /* -------------------------------------------------------------------------
   *  Gallery — replace the IMAGES values with real company photos
   * ---------------------------------------------------------------------- */
  galleryCategories: ['manufacturing', 'pattern', 'fabric', 'workshop', 'garments'] as GalleryCategory[],

  gallery: [
    { image: 'patternDrawing', category: 'pattern', span: 'tall' },
    { image: 'productionLine', category: 'manufacturing' },
    { image: 'fabricRolls', category: 'fabric' },
    { image: 'operatorSewing', category: 'workshop', span: 'tall' },
    { image: 'rackNeutral', category: 'garments' },
    { image: 'fabricFloral', category: 'fabric' },
    { image: 'patternCutting', category: 'pattern', span: 'wide' },
    { image: 'productionHall', category: 'manufacturing', span: 'wide' },
    { image: 'fabricSwatches', category: 'fabric' },
    { image: 'threadSpools', category: 'workshop' },
    { image: 'rackShirts', category: 'garments', span: 'tall' },
    { image: 'fabricCutting', category: 'fabric' },
    { image: 'patternPins', category: 'pattern' },
    { image: 'operatorFactory', category: 'manufacturing' },
    { image: 'machineCloseup', category: 'workshop' },
    { image: 'fabricOrnament', category: 'fabric' },
    { image: 'shirtHanger', category: 'garments' },
    { image: 'fabricStock', category: 'fabric', span: 'wide' },
    { image: 'qualityInspection', category: 'workshop' },
    { image: 'measuring', category: 'pattern' },
  ] as GalleryItem[],

  /** Options of the quote form, in display order (labels in i18n `services`). */
  quoteServices: [
    'sub',
    'patronage',
    'gradation',
    'placement',
    'quality',
    'logistics',
    'followup',
    'other',
  ] as QuoteServiceId[],
};

export type SiteConfig = typeof SITE_CONFIG;
