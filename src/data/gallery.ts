/** Text-only portfolio of nail art designs. */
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
  caption: string;
  categories: GalleryCategory[];
}

export const gallery: GalleryItem[] = [
  {
    id: 'set-7314',
    title: "Icy Blue Chrome",
    caption: "Icy blue and silver, raised textures, stars and gems",
    categories: ["Chrome","3D Charms","Custom"],
  },
  {
    id: 'set-3583',
    title: "Holiday Mix",
    caption: "Hand-painted holiday patterns, characters and charms",
    categories: ["Seasonal","Custom","3D Charms"],
  },
  {
    id: 'set-9852',
    title: "Pastel Dream",
    caption: "Pastel swirls, sculpted blossoms and gems",
    categories: ["Floral","3D Charms","Custom"],
  },
  {
    id: 'set-6271',
    title: "Little Green Friends",
    caption: "Lime green characters, stars and tiny flowers",
    categories: ["3D Charms","Floral","Custom"],
  },
  {
    id: 'set-6782',
    title: "Silver Spell",
    caption: "Silver chrome, intricate linework and sculpted metal accents",
    categories: ["Chrome","3D Charms","Custom"],
  },
  {
    id: 'set-5842',
    title: "Anime in Orange",
    caption: "Illustrated orange and black characters with statement charms",
    categories: ["Custom","3D Charms"],
  },
  {
    id: 'set-4844',
    title: "Double Feature",
    caption: "Sculpted silver and black details meet colorful character art",
    categories: ["Chrome","3D Charms","Custom"],
  },
  {
    id: 'set-3984',
    title: "Midnight Stories",
    caption: "Blue, black and white hand-painted details",
    categories: ["Custom"],
  },
  {
    id: 'set-1701',
    title: "Golden Hour",
    caption: "Gold, amber and bronze sculpted textures",
    categories: ["Chrome","3D Charms","Custom"],
  },
  {
    id: 'set-0105',
    title: "Pink Filigree",
    caption: "Hot pink line art over a soft white base",
    categories: ["Custom"],
  },
];

