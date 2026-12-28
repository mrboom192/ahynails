/**
 * AHYNAILS appointment policies — transcribed from the current Acuity policy page.
 */

export type PolicyIcon =
  | 'card'
  | 'calendar'
  | 'clock'
  | 'cross'
  | 'hand'
  | 'guest'
  | 'removal'
  | 'repair';

export interface Policy {
  id: string;
  title: string;
  icon: PolicyIcon;
  body: string[];
}

export const policies: Policy[] = [
  {
    id: 'late-arrivals',
    title: 'Late Arrivals',
    icon: 'clock',
    body: [
      'Please let me know in advance if you’re running behind. Arriving more than 15 minutes late will result in either a $35 cancellation fee or a $10 late fee if you notified me beforehand and I can still accommodate your appointment.',
      'Arriving 15 minutes late on more than 3 occasions may result in being restricted from making future bookings.',
      'Please be mindful of my time and the clients scheduled after you.',
    ],
  },
  {
    id: 'cancellations-no-shows',
    title: 'Cancellations & No-Shows',
    icon: 'calendar',
    body: [
      'No-call, no-shows will result in a 40% service fee and you will no longer be able to book future appointments with me. No exceptions.',
      'Last-minute cancellations and notified no-shows will result in a $35 cancellation fee.',
      'Cancellations made within 24 hours of your appointment will result in a $35 cancellation fee.',
      'Cancellations made at least 48 hours in advance will not be charged a cancellation fee.',
      'If you are more than 15 minutes late, your appointment will be cancelled and a $35 cancellation fee will apply unless you contact me in advance and I am able to accommodate your delay. In that case, a $10 late fee will apply instead.',
      'I understand that delays can happen on my end, too. If I’m running behind, I’ll keep you informed and offer an appropriate discount when needed to accommodate the inconvenience.',
      'Please communicate with me as soon as possible if you need to cancel or reschedule.',
    ],
  },
  {
    id: 'payments',
    title: 'Payments',
    icon: 'card',
    body: [
      'I currently accept: Venmo, Zelle, Cash, and Tap to Pay.',
      'No upfront payment is required to book an appointment.',
      'Please note that the price displayed when booking is not your final checkout price. Your total may vary depending on the services performed, nail art, and any additional add-ons.',
      'Checkout takes place after your service is completed, and payment is due at that time.',
    ],
  },
  {
    id: 'age-requirements',
    title: 'Age Requirements',
    icon: 'guest',
    body: [
      'I do not accept clients under the age of 16 without parental consent.',
    ],
  },
  {
    id: 'service-information',
    title: 'Service Information',
    icon: 'hand',
    body: [
      'I DO NOT OFFER ACRYLIC FILLS.',
      'Please book the appropriate service, including removal if needed before your new nail enhancement.',
      'If you are unsure which service to book, please reach out before scheduling.',
    ],
  },
  {
    id: 'appointment-time',
    title: 'Appointment Time',
    icon: 'clock',
    body: [
      'Please plan accordingly and avoid scheduling appointments when you are in a rush. I want to make sure I have enough time to give your nails the attention and detail they deserve. Quality work takes time, and I never want to feel rushed while creating your set!',
      'If you need an appointment before 10 AM or after 6 PM, please reach out to me directly. Extended-hours appointments are subject to availability and an additional $10 appointment fee.',
    ],
  },
  {
    id: 'nail-art-inspiration',
    title: 'Nail Art Inspiration',
    icon: 'hand',
    body: [
      'If you are booking a Tier 3 or higher nail art service, please DM your inspiration photos to my Instagram BEFORE your appointment.',
      'Instagram: @AHYNAILS',
      'Inspiration photos presented for the first time during your appointment, without prior consultation, may result in an adjustment to your nail art tier and pricing.',
    ],
  },
  {
    id: 'nail-health',
    title: 'Nail Health',
    icon: 'repair',
    body: [
      'If you are a nail biter or have damaged nails, please reach out to me before booking so we can discuss the best service for you.',
      'Please let me know about any concerns with your natural nails before your appointment.',
    ],
  },
  {
    id: 'removals',
    title: 'Removals',
    icon: 'removal',
    body: [
      'If you need an existing set removed before your new nail enhancement, please make sure to book the appropriate removal service.',
      'If you are unsure what to book, feel free to message me!',
    ],
  },
  {
    id: 'right-to-refuse-service',
    title: 'Right to Refuse Service',
    icon: 'cross',
    body: [
      "I reserve the right to refuse or discontinue service at any time if a client's nails or skin show signs of infection, irritation, or any condition that may make the service unsafe.",
      'I also reserve the right to refuse service to anyone who is disrespectful, inappropriate, or does not comply with my booking policies.',
      'Services may be declined if the requested design, length, or enhancement is outside my current skill set or cannot be completed safely.',
      'If I believe a service may cause damage to your natural nails or compromise your nail health, I may recommend an alternative service or decline the appointment.',
      'Your safety, comfort, and nail health will always come first.',
    ],
  },
];
