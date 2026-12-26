/**
 * AHYNAILS service menu — transcribed from the current Acuity booking page.
 */
import type { NailMotif } from './gallery';

export interface Service {
  id: string;
  name: string;
  /** Price in whole dollars. `null` = price is not listed by Acuity. */
  price: number | null;
  priceFrom?: boolean;
  duration: number | null;
  description: string;
  motif?: NailMotif[];
  externalIds?: { acuity?: string; square?: string };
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
    id: 'nail-enhancements',
    name: 'Nail Enhancements',
    intro: 'Choose the enhancement that best suits your natural nails and the finish you want.',
    services: [
      {
        id: 'gel-x-fullset',
        name: 'Gel-X | Fullset',
        price: 60,
        duration: 60,
        description: 'Gel-X is a soft gel nail extension system that uses full-cover gel tips for a lightweight, natural, and long lasting nails in the proper care of the wearer. Includes manicure if needed. Can be filled with builder gel.',
        motif: ['jelly', 'jelly', 'jelly', 'jelly', 'jelly'],
      },
      {
        id: 'gel-x-fill',
        name: 'Gel-X Fill',
        price: 55,
        duration: 60,
        description: 'A Gel-X fill is a maintenance service used to cover new natural nail growth at the base of existing Gel-X extensions without soaking off the entire set. Applied with either soft or hard gel.',
      },
      {
        id: 'builder-gel-overlay-fill',
        name: 'Builder Gel | Overlay | Fill',
        price: 55,
        duration: 60,
        description: 'Builder gel is a thick, UV/LED-cured nail gel used to add strength, structure, and length to natural nails. Includes manicure if needed. Can be filled.',
        motif: ['floral', 'floral', 'floral', 'floral', 'floral'],
      },
      {
        id: 'gel-polish-overlay',
        name: 'Gel Polish | Overlay',
        price: 35,
        duration: 60,
        description: 'Regular gel polish is a flexible, brush-on nail coating that hardens under a UV or LED lamp rather than air-drying. Not as strong as other gel enhancements. Commonly used on natural nails. Includes manicure if needed.',
      },
    ],
  },
  {
    id: 'removals',
    name: 'Removals',
    intro: 'Please choose the removal that matches where your current nail set was done.',
    services: [
      {
        id: 'foreign-removal',
        name: 'Foreign Removal',
        price: 15,
        duration: 45,
        description: 'Any product removal that was not previously done by me. Includes trimming, shaping and buffing of the nail.',
        addOn: false,
      },
      {
        id: 'regular-removal',
        name: 'Regular Removal',
        price: 10,
        duration: 30,
        description: 'Product removal of an enhancement that was done by me exclusively. Includes trimming, shaping and buffing of the nail.',
        addOn: false,
      },
    ],
  },
  {
    id: 'nail-art',
    name: 'Nail Art Add-ons',
    intro: 'Add the appropriate art tier to your appointment. Tier pricing is not displayed in the supplied booking screenshots.',
    services: [
      { id: 'nail-art-tier-1', name: 'Nail Art Tier 1', price: null, duration: 5, description: 'Adds 5 minutes to your appointment.', addOn: true },
      { id: 'nail-art-tier-2', name: 'Nail Art Tier 2', price: null, duration: 15, description: 'Adds 15 minutes to your appointment.', addOn: true },
      { id: 'nail-art-tier-3', name: 'Nail Art Tier 3', price: null, duration: 30, description: 'Adds 30 minutes to your appointment.', addOn: true },
      { id: 'nail-art-tier-4', name: 'Nail Art Tier 4', price: null, duration: 45, description: 'Adds 45 minutes to your appointment.', addOn: true },
      { id: 'nail-art-tier-5', name: 'Nail Art Tier 5', price: null, duration: 90, description: 'Adds 1 hour 30 minutes to your appointment.', addOn: true },
      { id: 'nail-art-tier-6', name: 'Nail Art Tier 6', price: null, duration: 150, description: 'Adds 2 hours 30 minutes to your appointment.', addOn: true },
      { id: 'foreign-removal-addon', name: 'FOREIGN removal', price: 15, duration: 35, description: 'Adds foreign product removal to an appointment.', addOn: true },
      { id: 'regular-removal-addon', name: 'Regular Removal', price: 10, duration: 30, description: 'Adds removal of a set originally done by AHYNAILS.', addOn: true },
    ],
  },
];

/** Nail lengths are not offered as a separate selector in the current Acuity menu. */
export const nailLengths = ['Short', 'Medium', 'Long', 'Extra long'] as const;

export const allServices = serviceCategories.flatMap((c) =>
  c.services.map((s) => ({ ...s, categoryId: c.id, categoryName: c.name })),
);

export function getService(id: string) {
  return allServices.find((s) => s.id === id);
}

export function formatPrice(s: Pick<Service, 'price' | 'priceFrom'>) {
  if (s.price == null) return 'Price not listed';
  return `$${s.price}${s.priceFrom ? '+' : ''}`;
}

export function formatDuration(min: number | null) {
  if (!min) return null;
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (!h) return `${m} min`;
  return m ? `${h} hr ${m} min` : `${h} hr`;
}
