/**
 * ───────────────────────────────────────────────────────────────────────────
 *  AHYNAILS — central site configuration
 * ───────────────────────────────────────────────────────────────────────────
 *  Everything business-specific lives here so it can be updated in one place.
 *
 *  RULE: only publish details Amy has verified. Anything left as `null` is
 *  hidden from the public site (or shown as a clearly marked placeholder).
 * ───────────────────────────────────────────────────────────────────────────
 */

export interface SocialLink {
  label: 'Instagram' | 'TikTok';
  /** Full profile URL. Leave `null` until Amy confirms her handle. */
  url: string | null;
  handle: string | null;
}

export interface BusinessHours {
  day: string;
  hours: string; // e.g. "10am – 6pm" or "By appointment"
}

export const site = {
  name: 'AHYNAILS',
  artist: 'Amy Nguyen',
  tagline: 'Nail artistry by Amy Nguyen',
  headline: 'Pretty little details, made just for you.',
  description:
    'AHYNAILS is the independent nail studio of artist Amy Nguyen — custom Gel-X, structured gel and hand-painted nail art with a romantic, botanical touch.',
  locale: 'en_US',

  /** Shown in footer + contact page. `null` = hidden. */
  contact: {
    email: null as string | null, // e.g. 'hello@ahynails.com'
    phone: null as string | null,
    /** Public city / neighbourhood only — never a home address. */
    area: null as string | null, // e.g. 'Westminster, CA'
    /** Full studio address, only if Amy wants it public. */
    address: null as string | null,
  },

  /** `null` = "Hours shared at booking". */
  hours: null as BusinessHours[] | null,

  socials: [
    { label: 'Instagram', url: null, handle: null },
    { label: 'TikTok', url: null, handle: null },
  ] satisfies SocialLink[] as SocialLink[],
} as const;

/** Main navigation (sidebar + mobile menu). */
export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About Amy', href: '/about' },
  { label: 'Nail Art Designs', href: '/gallery' },
  { label: 'Services & Prices', href: '/services' },
  { label: 'Booking Policies', href: '/policies' },
  { label: 'Book Appointment', href: '/book' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
] as const;

/**
 * Content approval switches. While a flag is `false`, that content is shown
 * with a visible "draft / sample" notice so nothing invented is presented as
 * Amy's real offering. Flip to `true` once Amy signs off.
 */
export const approvals = {
  bio: false,
  services: true,
  policies: true,
  faq: false,
  gallery: true,
} as const;
