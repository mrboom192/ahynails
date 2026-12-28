/**
 * Frequently asked questions.
 * Public booking FAQ.
 */
export interface FaqItem {
  q: string;
  a: string;
  instagram?: boolean;
}

export const faq: FaqItem[] = [
  {
    q: 'How do I book an appointment?',
    a: 'Choose a service on my Book Appointment page and select a time that works for you. No upfront payment is required to book, and you’ll receive a confirmation text once your appointment is booked.\n\nIf you can’t find a suitable time, feel free to reach out to me directly. Appointments scheduled to begin before 10 AM or after 6 PM are subject to availability and a $10 extended-hours appointment fee.',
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
    q: 'Do You do service for service?',
    a: 'YES OF COURSE! Please reach out to me personally on my social media. I love doing service-for-service trades, whether it’s hair, tattooing, lashes, facials, etc. ♡',
    instagram: true,
  },
  {
    q: 'Can I bring inspiration photos?',
    a: 'Yes, please! Screenshots from Instagram, TikTok or Pinterest are perfect. I’ll adapt the design to your nail shape and length and add my own creative touch.',
  },
  {
    q: 'What if I need to reschedule?',
    a: 'Life happens! If you need to reschedule, please reach out to me at least 48 hours before your appointment to avoid a cancellation fee.',
  },
];
