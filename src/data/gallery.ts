/** AHYNAILS portfolio — cropped photographs supplied by Amy. */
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
  image?: ImageMetadata | string;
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
    id: 'set-7314',
    title: "Icy Blue Chrome",
    caption: "Icy blue and silver, raised textures, stars and gems",
    alt: "Long icy blue and silver nails with raised chrome swirls, tiny stars and crystal accents",
    categories: ["Chrome","3D Charms","Custom"],
    image: '/images/gallery/img_7314.webp',
    motifs: [],
    shape: 'portrait',
    featured: true,
  },
  {
    id: 'set-3583',
    title: "Holiday Mix",
    caption: "Hand-painted holiday patterns, characters and charms",
    alt: "Red, green, white and black almond nails with checkered patterns, painted characters and a bow charm",
    categories: ["Seasonal","Custom","3D Charms"],
    image: '/images/gallery/img_3583.webp',
    motifs: [],
    shape: 'portrait',
    featured: true,
  },
  {
    id: 'set-9852',
    title: "Pastel Dream",
    caption: "Pastel swirls, sculpted blossoms and gems",
    alt: "Long pastel pink, mint, blue and lime nails with sculpted floral accents, swirls and rhinestones",
    categories: ["Floral","3D Charms","Custom"],
    image: '/images/gallery/img_9852.webp',
    motifs: [],
    shape: 'square',
    featured: true,
  },
  {
    id: 'set-6271',
    title: "Little Green Friends",
    caption: "Lime green characters, stars and tiny flowers",
    alt: "Green and periwinkle nails with hand-painted faces, stars and tiny sculpted characters",
    categories: ["3D Charms","Floral","Custom"],
    image: '/images/gallery/img_6271.webp',
    motifs: [],
    shape: 'square',
    featured: true,
  },
  {
    id: 'set-6782',
    title: "Silver Spell",
    caption: "Silver chrome, intricate linework and sculpted metal accents",
    alt: "Long silver and translucent nails with metallic cross charms, gems and detailed line art",
    categories: ["Chrome","3D Charms","Custom"],
    image: '/images/gallery/img_6782.webp',
    motifs: [],
    shape: 'square',
    featured: true,
  },
  {
    id: 'set-5842',
    title: "Anime in Orange",
    caption: "Illustrated orange and black characters with statement charms",
    alt: "Long orange, black and nude stiletto nails with hand-painted anime faces and silver chainsaw-shaped charms",
    categories: ["Custom","3D Charms"],
    image: '/images/gallery/img_5842.webp',
    motifs: [],
    shape: 'square',
    featured: true,
  },
  {
    id: 'set-4844',
    title: "Double Feature",
    caption: "Sculpted silver and black details meet colorful character art",
    alt: "Mismatched long nails featuring black and silver sculpted accents and colorful hand-painted cartoon characters",
    categories: ["Chrome","3D Charms","Custom"],
    image: '/images/gallery/img_4844.webp',
    motifs: [],
    shape: 'square',
    featured: true,
  },
  {
    id: 'set-3984',
    title: "Midnight Stories",
    caption: "Blue, black and white hand-painted details",
    alt: "Black, blue and white almond nails with painted characters, clock details and spirals",
    categories: ["Custom"],
    image: '/images/gallery/img_3984.webp',
    motifs: [],
    shape: 'portrait',
    featured: true,
  },
  {
    id: 'set-1701',
    title: "Golden Hour",
    caption: "Gold, amber and bronze sculpted textures",
    alt: "Gold and brown almond nails with raised metallic swirls, amber gems and textured accents",
    categories: ["Chrome","3D Charms","Custom"],
    image: '/images/gallery/img_1701.webp',
    motifs: [],
    shape: 'square',
    featured: true,
  },
  {
    id: 'set-0105',
    title: "Pink Filigree",
    caption: "Hot pink line art over a soft white base",
    alt: "Long pale white nails with intricate hot pink line art and pearl-like accents",
    categories: ["Custom"],
    image: '/images/gallery/img_0105.webp',
    motifs: [],
    shape: 'square',
    featured: true,
  },
];

export const featuredGallery = gallery.filter((g) => g.featured);
