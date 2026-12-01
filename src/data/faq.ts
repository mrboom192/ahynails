/**
 * Frequently asked questions.
 * ⚠️  DRAFT answers — confirm with Amy (`approvals.faq`).
 */
export interface FaqItem {
  q: string;
  a: string;
}

export const faq: FaqItem[] = [
  {
    q: 'How do I book an appointment?',
    a: 'Choose a service on the Book Appointment page and pick a time that suits you. You’ll receive a confirmation once your deposit is received. No account needed.',
  },
  {
    q: 'How should I prepare my nails?',
    a: 'Arrive with clean, bare nails. If you’re wearing gel or extensions from elsewhere, add a foreign removal to your booking so there’s enough time.',
  },
  {
    q: 'How long does an appointment take?',
    a: 'Most appointments take 1–2.5 hours depending on the service and the detail of your art. Estimated durations are listed on each service.',
  },
  {
    q: 'How is nail art priced?',
    a: 'Art is priced by complexity — simple accents cost less than fully hand-painted or 3D sets. Send your inspiration photos and Amy will give you an estimate before your appointment.',
  },
  {
    q: 'Can I bring inspiration photos?',
    a: 'Yes, please! Screenshots from Instagram, TikTok or Pinterest are perfect. Amy will adapt the design to your nail shape and length, and add her own creative touch.',
  },
  {
    q: 'Is a deposit required?',
    a: 'Yes. A deposit secures your time and goes toward your service total. Details are on the Booking Policies page.',
  },
  {
    q: 'What if I need to reschedule?',
    a: 'Life happens! Please reschedule at least 48 hours before your appointment so your deposit can be carried over.',
  },
];
