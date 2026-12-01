/**
 * Booking policies.
 *
 * ⚠️  DRAFT WORDING — must be reviewed and approved by Amy before launch.
 *     While `approvals.policies` is false, the site labels these as drafts.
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
    id: 'deposits',
    title: 'Deposits & Payments',
    icon: 'card',
    body: [
      'A non-refundable deposit is required to secure every appointment and goes toward your service total.',
      'The remaining balance is due at the end of your appointment. Accepted payment methods will be listed at booking.',
    ],
  },
  {
    id: 'cancellation',
    title: 'Cancellation & Rescheduling',
    icon: 'calendar',
    body: [
      'Please give at least 48 hours’ notice to cancel or reschedule. Your deposit can be moved to a new date once.',
      'Changes made with less notice may forfeit the deposit.',
    ],
  },
  {
    id: 'late',
    title: 'Late Arrivals',
    icon: 'clock',
    body: [
      'There is a 10-minute grace period. After that, your design may need to be simplified to fit the remaining time.',
      'Arrivals more than 20 minutes late may need to be rescheduled.',
    ],
  },
  {
    id: 'no-shows',
    title: 'No-shows',
    icon: 'cross',
    body: [
      'Missed appointments without notice forfeit the deposit.',
      'Future bookings may require a full prepayment.',
    ],
  },
  {
    id: 'prep',
    title: 'Nail Preparation',
    icon: 'hand',
    body: [
      'Please arrive with clean, bare nails unless you’ve booked a removal.',
      'Send inspiration photos ahead of time so your appointment can be planned with care.',
    ],
  },
  {
    id: 'guests',
    title: 'Additional Guests',
    icon: 'guest',
    body: [
      'To keep the studio calm and comfortable, please come solo.',
      'Children and pets can’t be accommodated.',
    ],
  },
  {
    id: 'foreign',
    title: 'Foreign Set Removals',
    icon: 'removal',
    body: [
      'Coming in with a set from another artist? Please add a foreign removal when booking so enough time is reserved.',
    ],
  },
  {
    id: 'repairs',
    title: 'Nail Repairs',
    icon: 'repair',
    body: [
      'Lifting or breaks within 5 days of your appointment are repaired free of charge.',
      'After that, repairs are charged per nail.',
    ],
  },
];
