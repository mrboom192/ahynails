/**
 * Scheduling provider abstraction.
 *
 * The booking page only ever talks to a `SchedulingProvider`, so swapping
 * Acuity ⇄ Square ⇄ a custom D1/Stripe system is a config change in
 * `src/data/booking.ts` rather than a redesign.
 */
import { bookingConfig, type ProviderId } from '../../data/booking';
import type { Service } from '../../data/services';

export interface BookingTarget {
  /** Our internal service id (from `data/services.ts`). */
  serviceId?: string;
  /** External appointment type id for the selected service, if mapped. */
  externalId?: string;
}

export interface SchedulingProvider {
  id: ProviderId;
  /** 'external' = hand off to a third-party scheduler; 'custom' = our own flow. */
  mode: 'external' | 'custom' | 'none';
  label: string;
  /** True when enough configuration exists to accept bookings. */
  isConfigured: boolean;
  /** How the external scheduler is shown on the booking page. */
  presentation: 'embed' | 'link' | 'none';
  /** Base scheduler URL (no service preselected). */
  baseUrl: string | null;
  /** Look up the provider-specific id for a service. */
  externalIdFor(service: Pick<Service, 'externalIds'>): string | undefined;
  /**
   * Build the URL that opens the scheduler, optionally preselecting a
   * service. Runs on the server *and* is re-implemented on the client via
   * `serviceParam` so it stays tiny.
   */
  urlFor(target?: BookingTarget): string | null;
  /** Query parameter the scheduler uses to preselect an appointment type. */
  serviceParam: string | null;
}

function withParam(base: string, key: string, value?: string) {
  if (!value) return base;
  const u = new URL(base);
  u.searchParams.set(key, value);
  return u.toString();
}

function acuity(): SchedulingProvider {
  const baseUrl = bookingConfig.acuity.url;
  return {
    id: 'acuity',
    mode: 'external',
    label: 'Acuity Scheduling',
    isConfigured: Boolean(baseUrl),
    presentation: 'embed',
    baseUrl,
    serviceParam: 'appointmentType',
    externalIdFor: (s) => s.externalIds?.acuity,
    urlFor: (t) => (baseUrl ? withParam(baseUrl, 'appointmentType', t?.externalId) : null),
  };
}

function square(): SchedulingProvider {
  const baseUrl = bookingConfig.square.url;
  return {
    id: 'square',
    mode: 'external',
    label: 'Square Appointments',
    isConfigured: Boolean(baseUrl),
    // Square booking sites block iframes in many configurations — link out.
    presentation: 'link',
    baseUrl,
    serviceParam: null,
    externalIdFor: (s) => s.externalIds?.square,
    urlFor: (t) => {
      if (!baseUrl) return null;
      // Square service deep links look like …/services/<SERVICE_ID>
      return t?.externalId ? `${baseUrl.replace(/\/$/, '')}/services/${t.externalId}` : baseUrl;
    },
  };
}

function custom(): SchedulingProvider {
  return {
    id: 'custom',
    mode: 'custom',
    label: 'AHYNAILS booking',
    // The custom D1 + Stripe + Resend flow is intentionally not shipped in
    // the initial release. See README → "Custom booking".
    isConfigured: false,
    presentation: 'none',
    baseUrl: null,
    serviceParam: null,
    externalIdFor: () => undefined,
    urlFor: () => null,
  };
}

function none(): SchedulingProvider {
  return {
    id: 'none',
    mode: 'none',
    label: 'Booking opening soon',
    isConfigured: false,
    presentation: 'none',
    baseUrl: null,
    serviceParam: null,
    externalIdFor: () => undefined,
    urlFor: () => null,
  };
}

const registry: Record<ProviderId, () => SchedulingProvider> = { acuity, square, custom, none };

export function getSchedulingProvider(id: ProviderId = bookingConfig.provider): SchedulingProvider {
  return registry[id]();
}

/** Deposit for a given service price, per `bookingConfig.deposit`. */
export function depositFor(price: number | null): number | null {
  const d = bookingConfig.deposit;
  if (!d || price == null) return null;
  return d.type === 'flat' ? Math.min(d.amount, price) : Math.round((price * d.amount) / 100);
}
