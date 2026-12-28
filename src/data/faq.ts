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
    a: 'I strongly recommend coming to your appointment with clean, bare nails unless your current set was done by me, Terry, or Achaia at Magnifique Nails. If you have another nail artist’s work on, please book a foreign removal or reach out to me before your appointment.\n\nI can do fills on foreign gel products, but I prefer not to because I don’t know how your previous nail artist prepped your nails or which products they used. For that reason, I cannot guarantee long-lasting retention. Even if your fill lasts until your next appointment, there may still be underlying issues or unexpected lifting that are beyond my control.\n\nI do NOT offer acrylic fills under any circumstances due to personal health reasons.\n\nIf I feel your natural nails or nail beds are too damaged for enhancements, I will decline the service. Your nail health will always be more important to me than how your nails look or the design we create.',
  },
  {
    q: 'How long does an appointment take?',
    a: 'Appointment times vary depending on the service and complexity of your nail art. Here’s a general guide:\n\n• Solid color or Tier 1: 45 minutes–1 hour 15 minutes\n• Tiers 2–3: approximately 1 hour 30 minutes\n• Tier 4: a little under 2 hours\n• Tiers 5–6: 2 hours 30 minutes–3 hours for the most intricate sets\n\nThese estimates include nail preparation, product application, and nail art. Please plan accordingly so I can give your set the time and attention it deserves.',
  },
  {
    q: 'How is nail art priced?',
    a: 'Art is priced by complexity — simple accents cost less than fully hand-painted or 3D sets. Send me your inspiration photos and I’ll give you an estimate before your appointment.',
  },
  {
    q: 'Can I bring inspiration photos?',
    a: 'Yes, please! Screenshots from Instagram, TikTok or Pinterest are perfect. I’ll adapt the design to your nail shape and length and add my own creative touch.',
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
