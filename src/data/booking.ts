/**
 * Scheduling configuration.
 *
 * The site talks to a scheduling *provider* through `src/lib/scheduling`, so
 * Amy can switch tools later without redesigning the booking page.
 *
 *  - provider: 'acuity'  → Amy's own Acuity Scheduling page (embedded)
 *  - provider: 'square'  → Amy's own Square Appointments booking site (link out)
 *  - provider: 'custom'  → AHYNAILS' own booking system (D1 + Stripe + Resend).
 *                          Not built yet — see README "Custom booking".
 *  - provider: 'none'    → Online booking not open yet; clients are pointed
 *                          to Instagram / email instead.
 *
 * ⚠️  Only ever use AHYNAILS' own scheduling account here — never a reference
 *     business's link.
 */

export type ProviderId = 'acuity' | 'square' | 'custom' | 'none';

export const bookingConfig = {
  provider: 'none' as ProviderId,

  acuity: {
    /**
     * Amy's public scheduling URL, e.g. 'https://ahynails.as.me/' or
     * 'https://app.acuityscheduling.com/schedule.php?owner=12345678'.
     */
    url: null as string | null,
  },

  square: {
    /** Square Appointments booking site URL, e.g. 'https://book.squareup.com/appointments/…' */
    url: null as string | null,
  },

  /**
   * Deposit shown in the booking summary. `null` = not shown.
   * Use `{ type: 'flat', amount: 20 }` or `{ type: 'percent', amount: 25 }`.
   */
  deposit: null as null | { type: 'flat' | 'percent'; amount: number },

  currency: 'USD',
} as const;
