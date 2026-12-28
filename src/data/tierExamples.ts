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
  3: [
    {
      id: 'tier-3-floral-french',
      title: 'Floral French',
      caption: 'Three design options: French tips + special designs + simple nail art.',
      image: '/images/tiers/tier-3/floral-french.webp',
      alt: 'White French tips decorated with cobalt blue patterns and simple yellow floral accents.',
    },
    {
      id: 'tier-3-chrome-isolation',
      title: 'Chrome accents',
      caption: 'Three design options: French tips + chrome isolation + special designs.',
      image: '/images/tiers/tier-3/chrome-isolation.webp',
      alt: 'Turquoise French tips with gold chrome outlines and matching metallic sun and abstract accent designs.',
    },
    {
      id: 'tier-3-kiwi-bloom',
      title: 'Kiwi bloom',
      caption: 'Three design options: French tips + blooming gel + simple nail art.',
      image: '/images/tiers/tier-3/kiwi-bloom.webp',
      alt: 'Bright lime green French tips with turquoise blooming gel patterns and hand-painted kiwi slices.',
    },
  ],
  4: [
    {
      id: 'tier-4-polka-florals',
      title: 'Polka florals',
      caption: 'Four design options: French tips + polka dots + 3D flowers + gems.',
      image: '/images/tiers/tier-4/polka-florals.webp',
      alt: 'Pink almond nails with white French tips, black polka dots, raised pink flowers and tiny gold gems.',
    },
    {
      id: 'tier-4-cool-fish',
      title: 'Cool fish',
      caption: 'Four design options: French tips + special designs + simple character art + 3D.',
      image: '/images/tiers/tier-4/cool-fish.webp',
      alt: 'Orange fish nail art with blue and white patterned French tips, raised shell details and bubble accents.',
    },
    {
      id: 'tier-4-wild-florals',
      title: 'Wild florals',
      caption: 'Four design options: ombré + special lines + special flowers + gems.',
      image: '/images/tiers/tier-4/wild-florals.webp',
      alt: 'Square pink and white ombré nails with black patterned lines, red floral accents and gold gems.',
    },
  ],
};
