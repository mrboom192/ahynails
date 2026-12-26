/**
 * Service menu.
 *
 * ⚠️  SAMPLE CONTENT. These categories, prices and durations are proposals
 *     only — they are NOT Amy's confirmed menu. While `approvals.services` is
 *     false the site shows a "sample menu" notice. Edit freely.
 */
import type { NailMotif } from './gallery';

export interface Service {
  id: string;
  name: string;
  /** Starting price in whole dollars. `null` = "Price on request". */
  price: number | null;
  /** Show "+" after the price (i.e. "starting at"). */
  priceFrom?: boolean;
  /** Estimated duration in minutes. `null` = hidden. */
  duration: number | null;
  description: string;
  /** Optional illustration / reference look for the card. */
  motif?: NailMotif[];
  /** IDs of the matching appointment type in an external scheduler. */
  externalIds?: { acuity?: string; square?: string };
  /** Hide from the booking picker (e.g. add-ons booked inside another service). */
  addOn?: boolean;
}

export interface ServiceCategory {
  id: string;
  name: string;
  intro: string;
  services: Service[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'gel-x',
    name: 'Gel-X Extensions',
    intro: 'Lightweight soft-gel extensions, shaped to your length and style.',
    services: [
      {
        id: 'gelx-solid',
        name: 'Gel-X Full Set · Solid Colour',
        price: 65,
        priceFrom: true,
        duration: 90,
        description: 'Prep, Gel-X application in your chosen shape and length, and one gel colour.',
        motif: ['jelly', 'jelly', 'jelly', 'jelly', 'jelly'],
      },
      {
        id: 'gelx-art',
        name: 'Gel-X Full Set · With Art',
        price: 85,
        priceFrom: true,
        duration: 150,
        description: 'A full set with custom nail art. Final price depends on the complexity of your design.',
        motif: ['floral', 'dots', 'floral', 'swirl', 'gingham'],
      },
    ],
  },
  {
    id: 'structured-gel',
    name: 'Structured Gel Manicures',
    intro: 'Builder gel overlay on your natural nails for strength and a glassy finish.',
    services: [
      {
        id: 'structured-gel',
        name: 'Structured Gel Manicure',
        price: 55,
        priceFrom: true,
        duration: 75,
        description: 'Cuticle care, builder-gel structure and a gel colour of your choice.',
        motif: ['french', 'french', 'french', 'french', 'french'],
      },
      {
        id: 'structured-gel-fill',
        name: 'Structured Gel Rebalance',
        price: 50,
        priceFrom: true,
        duration: 75,
        description: 'Rebalance and refresh an existing structured gel manicure (within 3–4 weeks).',
      },
    ],
  },
  {
    id: 'natural',
    name: 'Natural Nail Manicures',
    intro: 'Clean, healthy-looking nails — simple and polished.',
    services: [
      {
        id: 'gel-manicure',
        name: 'Gel Manicure',
        price: 40,
        duration: 60,
        description: 'Shape, cuticle care and a long-wearing gel colour on natural nails.',
      },
      {
        id: 'classic-manicure',
        name: 'Classic Manicure',
        price: 30,
        duration: 45,
        description: 'Shape, cuticle care and regular polish.',
      },
    ],
  },
  {
    id: 'art',
    name: 'Custom Nail Art',
    intro: 'Nail art is priced by design complexity. Each tier builds on the amount of detail and the number of add-ons in the set. Choose the tier closest to your inspiration; final pricing may vary with the finished design.',
    services: [
      {
        id: 'art-tier-1',
        name: 'Tier 1 · Simple Art',
        price: 5,
        priceFrom: true,
        duration: null,
        description: 'Includes ONE of the following: polka dots, French tips, airbrush, cat-eye, limited blooming gel, limited charms, limited gems, limited line art, or one accent nail on just one finger. Examples include simple French tips, ombré or minimal dot designs.',
        motif: ['french', 'french', 'french', 'french', 'french'],
        addOn: true,
      },
      {
        id: 'art-tier-2',
        name: 'Tier 2 · Nail Art',
        price: 10,
        priceFrom: true,
        duration: null,
        description: 'For designs with more detail or additional nail-art elements than Tier 1. The more add-ons and detail included, the higher the tier.',
        addOn: true,
      },
      {
        id: 'art-tier-3',
        name: 'Tier 3 · Detailed Art',
        price: 15,
        priceFrom: true,
        duration: null,
        description: 'For more involved designs with additional details and embellishments.',
        addOn: true,
      },
      {
        id: 'art-tier-4',
        name: 'Tier 4 · Intricate Art',
        price: 20,
        priceFrom: true,
        duration: null,
        description: 'For intricate designs with a greater combination of nail-art details and add-ons.',
        addOn: true,
      },
      {
        id: 'art-tier-5',
        name: 'Tier 5 · Advanced Art',
        price: 25,
        duration: null,
        description: 'For advanced, highly detailed designs.',
        addOn: true,
      },
      {
        id: 'art-tier-6',
        name: 'Tier 6 · Premium Art',
        price: 30,
        priceFrom: true,
        duration: null,
        description: 'For the most complex designs with multiple details and embellishments.',
        addOn: true,
      },
    ],
  },
  {
    id: 'removal',
    name: 'Soak-offs & Repairs',
    intro: 'Gentle removal and quick fixes to keep your nails healthy.',
    services: [
      {
        id: 'soak-off',
        name: 'Soak-off (AHYNAILS set)',
        price: 10,
        duration: 20,
        description: 'Safe removal of a set Amy applied. Free with a new full set.',
        addOn: true,
      },
      {
        id: 'foreign-removal',
        name: 'Foreign Set Removal',
        price: 20,
        duration: 30,
        description: 'Removal of gel or extensions applied elsewhere.',
        addOn: true,
      },
      {
        id: 'repair',
        name: 'Nail Repair',
        price: 5,
        priceFrom: true,
        duration: 10,
        description: 'Per nail. Free within 5 days of your appointment.',
        addOn: true,
      },
    ],
  },
];

/** Nail lengths offered at booking (custom booking only). */
export const nailLengths = ['Short', 'Medium', 'Long', 'Extra long'] as const;

export const allServices = serviceCategories.flatMap((c) =>
  c.services.map((s) => ({ ...s, categoryId: c.id, categoryName: c.name })),
);

export function getService(id: string) {
  return allServices.find((s) => s.id === id);
}

export function formatPrice(s: Pick<Service, 'price' | 'priceFrom'>) {
  if (s.price == null) return 'Price on request';
  return `$${s.price}${s.priceFrom ? '+' : ''}`;
}

export function formatDuration(min: number | null) {
  if (!min) return null;
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (!h) return `${m} min`;
  return m ? `${h} hr ${m} min` : `${h} hr`;
}
