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
  salon: 'Magnifique Nails',
  tagline: 'Nail artist at Magnifique Nails',
  headline: 'Pretty little details, made just for you.',
  description:
    'I’m a nail artist based in Mooresville, North Carolina, working at Magnifique Nails. I specialize in custom Gel-X, structured gel, and hand-painted nail art.',
  locale: 'en_US',

  /** Shown in footer + contact page. `null` = hidden. */
  contact: {
    email: null as string | null, // e.g. 'hello@ahynails.com'
    phone: null as string | null,
    /** Public city / neighbourhood only — never a home address. */
    area: null as string | null, // e.g. 'Westminster, CA'
    /** Full salon address, only if Amy wants it public. */
    address: '807 Williamson Rd, Suite 105, Mooresville, NC 28117' as string | null,
  },

  /** `null` = "Hours shared at booking". */
  hours: null as BusinessHours[] | null,

  socials: [
    { label: 'Instagram', url: 'https://www.instagram.com/ahynails/', handle: '@ahynails' },
    { label: 'TikTok', url: 'https://www.tiktok.com/@ahynails', handle: '@ahynails' },
  ] satisfies SocialLink[] as SocialLink[],
} as const;

/** Main navigation (sidebar + mobile menu). */
export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About Me', href: '/about' },
  { label: 'Nail Art Designs', href: '/gallery' },
  { label: 'Services & Prices', href: '/services' },
  { label: 'Nail Art Tiers & Add-Ons', href: '/nail-art-tiers' },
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
  bio: true,
  services: true,
  policies: true,
  faq: true,
  gallery: true,
} as const;
