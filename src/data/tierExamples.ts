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
  2: [
    {
      id: 'tier-2-cat-eye-stars',
      title: 'Cat eye + stars',
      caption: 'Two design options: cat eye + star design.',
      image: '/images/tiers/tier-2/cat-eye-stars.webp',
      alt: 'Blue magnetic cat-eye nails alternating with deep red nails featuring shimmering silver-blue stars.',
    },
    {
      id: 'tier-2-aura-3d-lines',
      title: 'Aura + 3D lines',
      caption: 'Two design options: aura + limited 3D lines.',
      image: '/images/tiers/tier-2/aura-3d-lines.webp',
      alt: 'Pink, lavender and blue aura almond nails with raised white curved lines and clear droplets.',
    },
    {
      id: 'tier-2-french-chrome',
      title: 'Chrome French',
      caption: 'Two design options: French tips with chrome on top.',
      image: '/images/tiers/tier-2/french-chrome.webp',
      alt: 'Sheer pink almond nails with white French tips and an iridescent chrome finish.',
    },
  ],
};
