/**
 * Client testimonials.
 *
 * Only add GENUINE reviews, with the client's permission. The testimonials
 * section stays hidden while this list is empty — never invent reviews.
 */
export interface Testimonial {
  quote: string;
  /** First name or initials only, as the client agreed. */
  name: string;
  /** Optional: the set they had done. */
  set?: string;
}

export const testimonials: Testimonial[] = [];
