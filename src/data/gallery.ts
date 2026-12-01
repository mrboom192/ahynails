/**
 * Nail gallery.
 *
 * Until Amy's photographs arrive, each entry renders as an illustrated,
 * clearly-labelled placeholder (see `components/art/NailArt.astro`).
 *
 * To add a real photo:
 *   1. Drop the file in `src/assets/gallery/` (jpg/png/webp, ~2000px long edge).
 *   2. `import lilac from '../assets/gallery/lilac.jpg'`
 *   3. Set `image: lilac` on the entry below. Astro will generate optimised
 *      AVIF/WebP sizes automatically and the placeholder disappears.
 *
 * (Images uploaded at runtime via R2 can later be merged in here — see README.)
 */
import type { ImageMetadata } from 'astro';

export type NailMotif =
  | 'floral'
  | 'swirl'
  | 'gingham'
  | 'dots'
  | 'french'
  | 'chrome'
  | 'jelly'
  | 'charm';

export const galleryCategories = [
  'Floral',
  'Minimal',
  'Chrome',
  'French',
  '3D Charms',
  'Jelly',
  'Seasonal',
  'Custom',
] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

export interface GalleryItem {
  id: string;
  title: string;
  /** Short caption / details shown under the image. */
  caption: string;
  /** Descriptive alt text for screen readers. */
  alt: string;
  categories: GalleryCategory[];
  /** Real photograph. When omitted, an illustrated placeholder is shown. */
  image?: ImageMetadata;
  /** Placeholder illustration settings (one motif per nail, 5 nails). */
  motifs: NailMotif[];
  /** Placeholder background tint. */
  tint?: 'blush' | 'pistachio' | 'cream' | 'sage';
  /** Card shape in the showcase. */
  shape?: 'portrait' | 'tall' | 'square';
  /** Show in the homepage showcase. */
  featured?: boolean;
}

export const gallery: GalleryItem[] = [
  {
    id: 'garden-party',
    title: 'Garden Party',
    caption: '3D gel blossoms, pistachio swirls & pink gingham',
    alt: 'Placeholder illustration of a mixed set: pink 3D flowers, green swirls and pink gingham on almond nails',
    categories: ['Floral', '3D Charms', 'Custom'],
    motifs: ['floral', 'dots', 'floral', 'swirl', 'gingham'],
    tint: 'cream',
    shape: 'tall',
    featured: true,
  },
  {
    id: 'pistachio-swirl',
    title: 'Pistachio Swirl',
    caption: 'Hand-painted spirals on jelly green',
    alt: 'Placeholder illustration of green almond nails with dark green hand-painted spirals',
    categories: ['Custom', 'Jelly'],
    motifs: ['swirl', 'swirl', 'swirl', 'swirl', 'swirl'],
    tint: 'blush',
    shape: 'portrait',
    featured: true,
  },
  {
    id: 'petal-french',
    title: 'Petal French',
    caption: 'Soft pink French with a single blossom accent',
    alt: 'Placeholder illustration of nude almond nails with pink French tips and one floral accent nail',
    categories: ['French', 'Minimal', 'Floral'],
    motifs: ['french', 'french', 'floral', 'french', 'french'],
    tint: 'pistachio',
    shape: 'square',
    featured: true,
  },
  {
    id: 'rose-gingham',
    title: 'Rosé Gingham',
    caption: 'Picnic-blanket checks in petal pink',
    alt: 'Placeholder illustration of pink almond nails with a soft white gingham pattern',
    categories: ['Custom', 'Seasonal'],
    motifs: ['gingham', 'gingham', 'gingham', 'gingham', 'gingham'],
    tint: 'sage',
    shape: 'portrait',
    featured: true,
  },
  {
    id: 'orchid-chrome',
    title: 'Orchid Chrome',
    caption: 'Pearlescent pink chrome, glazed-donut finish',
    alt: 'Placeholder illustration of almond nails with a pearly pink chrome finish',
    categories: ['Chrome', 'Minimal'],
    motifs: ['chrome', 'chrome', 'chrome', 'chrome', 'chrome'],
    tint: 'cream',
    shape: 'tall',
    featured: true,
  },
  {
    id: 'ladybug-dots',
    title: 'Ladybug Meadow',
    caption: 'Nude base, white tips and tiny green polka dots',
    alt: 'Placeholder illustration of nude nails with white tips covered in small green polka dots',
    categories: ['Custom', 'Seasonal'],
    motifs: ['dots', 'jelly', 'dots', 'jelly', 'dots'],
    tint: 'blush',
    shape: 'square',
    featured: true,
  },
  {
    id: 'pearl-charms',
    title: 'Pearl & Bow',
    caption: '3D bows, pearls and gems over sheer blush',
    alt: 'Placeholder illustration of sheer pink nails decorated with 3D bows and pearls',
    categories: ['3D Charms'],
    motifs: ['charm', 'jelly', 'charm', 'jelly', 'charm'],
    tint: 'pistachio',
    shape: 'portrait',
    featured: true,
  },
  {
    id: 'strawberry-jelly',
    title: 'Strawberry Jelly',
    caption: 'Translucent glassy pink, high-shine',
    alt: 'Placeholder illustration of translucent jelly pink almond nails',
    categories: ['Jelly', 'Minimal'],
    motifs: ['jelly', 'jelly', 'jelly', 'jelly', 'jelly'],
    tint: 'sage',
    shape: 'tall',
  },
  {
    id: 'spring-bouquet',
    title: 'Spring Bouquet',
    caption: 'Every nail a different flower',
    alt: 'Placeholder illustration of five nails each painted with a different pink flower',
    categories: ['Floral', 'Seasonal'],
    motifs: ['floral', 'floral', 'floral', 'floral', 'floral'],
    tint: 'cream',
    shape: 'portrait',
  },
  {
    id: 'matcha-french',
    title: 'Matcha French',
    caption: 'Pistachio deep French on a milky base',
    alt: 'Placeholder illustration of milky nails with deep pistachio green French tips',
    categories: ['French', 'Minimal'],
    motifs: ['french', 'french', 'french', 'french', 'french'],
    tint: 'blush',
    shape: 'square',
  },
];

export const featuredGallery = gallery.filter((g) => g.featured);
