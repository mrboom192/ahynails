import type { ShowcaseItem } from './showcase';

// Add more tiers here when their example photos are ready.
export const tierExamples: Partial<Record<number, ShowcaseItem[]>> = {
  1: [
    {
      id: 'tier-1-french-tips',
      title: 'French tips',
      caption: 'One design option: French tips.',
      image: '/images/tiers/tier-1/french-tips.webp',
      alt: 'Glossy almond nails with soft pink French tips over a sheer pink base.',
    },
    {
      id: 'tier-1-polka-dots',
      title: 'Polka dots',
      caption: 'One design option: Polka dots.',
      image: '/images/tiers/tier-1/polka-dots.webp',
      alt: 'Alternating hot pink and light pink almond nails covered in contrasting polka dots.',
    },
    {
      id: 'tier-1-cat-eye',
      title: 'Cat eye',
      caption: 'One design option: Cat eye.',
      image: '/images/tiers/tier-1/cat-eye.webp',
      alt: 'Shimmery rose pink almond nails with a soft magnetic cat-eye effect.',
    },
  ],
};
