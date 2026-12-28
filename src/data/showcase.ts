/** Nail art photos supplied by Amy for the homepage carousel. */
export interface ShowcaseItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  shape?: 'portrait' | 'tall' | 'square';
  position?: string;
}

export const featuredPhotos: ShowcaseItem[] = [
  {
    id: 'anime-nails',
    title: 'Anime Nails',
    caption: 'Tier 6 Nail Art',
    image: '/images/showcase/anime-nails.webp',
    alt: 'Long pointed nails featuring detailed orange, black and white anime character art with silver chains and sculpted charms.',
    shape: 'square',
    position: '50% 57%',
  },
  {
    id: 'pastel-florals',
    title: 'Pastel + Florals',
    caption: 'Tier 5 Nail Art | Freestyle',
    image: '/images/showcase/pastel-florals.webp',
    alt: 'Long pastel stiletto nails with sculpted pink flowers, colorful swirls, white line art and sparkling gems.',
    shape: 'square',
    position: '50% 56%',
  },
  {
    id: 'summer-sets',
    title: 'Summer Sets',
    caption: 'Tier 5 Nail Art',
    image: '/images/showcase/summer-sets.webp',
    alt: 'Bright summer nails with tropical fruit designs, pink sculpted flowers, lime green tips and gold accents.',
    shape: 'square',
    position: '50% 42%',
  },
  {
    id: 'horror-nails',
    title: 'Horror Nails',
    caption: 'Tier 6 Nail Art',
    image: '/images/showcase/horror-nails.webp',
    alt: 'Red and black pointed gothic horror nails with raised textures, silver stitch details and dark gems.',
    shape: 'square',
    position: '50% 68%',
  },
  {
    id: 'papaya-citrus',
    title: 'Papaya Citrus',
    caption: 'Tier 5 Nail Art',
    image: '/images/showcase/papaya-citrus.webp',
    alt: 'Square nails with orange citrus slices, papaya, sculpted yellow flowers, leafy green details and gold accents.',
    shape: 'portrait',
    position: '15% 50%',
  },
  {
    id: 'fnaf-freestyle',
    title: 'FNAF Freestyle',
    caption: 'Tier 6 Nail Art | Freestyle',
    image: '/images/showcase/fnaf-freestyle.webp',
    alt: 'Pointed nails with contrasting black and metallic sculpted details and colorful hand-painted character art.',
    shape: 'square',
    position: '50% 98%',
  },
  {
    id: 'nude-line-work',
    title: 'Nude Line-work',
    caption: 'Tier 5 Nail Art',
    image: '/images/showcase/nude-line-work.webp',
    alt: 'Nude, white and smoky gray nails with intricate silver line-work, sculpted accents, a butterfly and pearl details.',
    shape: 'square',
    position: '50% 65%',
  },
  {
    id: 'junky-sets',
    title: 'Junky Sets',
    caption: 'Tier 5 Nail Art',
    image: '/images/showcase/junky-sets.webp',
    alt: 'Square pink and clear nails decorated with colorful gemstones, iridescent accents and oversized pastel 3D charms.',
    shape: 'square',
    position: '50% 65%',
  },
  {
    id: 'cool-fish',
    title: 'Cool Fish',
    caption: 'Tier 4 Nail Art',
    image: '/images/showcase/cool-fish.webp',
    alt: 'Almond nails featuring orange fish, blue and white porcelain-inspired patterns and raised orange shell textures.',
    shape: 'square',
    position: '50% 65%',
  },
  {
    id: 'alternative-maximalism',
    title: 'Alternative Maximalism',
    caption: 'Tier 6 Nail Art',
    image: '/images/showcase/alternative-maximalism.webp',
    alt: 'Long translucent and white stiletto nails with elaborate silver chrome line-work, metallic cross charms and sculpted details.',
    shape: 'square',
    position: '50% 50%',
  },
  {
    id: 'pink-cybersigilism',
    title: 'Pink Cybersigilism',
    caption: 'Tier 6 Nail Art | Semi-Freestyle',
    image: '/images/showcase/pink-cybersigilism.webp',
    alt: 'Long white stiletto nails featuring intricate hot pink cybersigilism line art and small pearl accents.',
    shape: 'square',
    position: '50% 58%',
  },
  {
    id: 'tis-the-szn',
    title: 'Tis The Szn!',
    caption: 'Tier 5 Nail Art',
    image: '/images/showcase/tis-the-szn.webp',
    alt: 'Festive red, green and silver Christmas nails with candy cane stripes, plaid, snowflakes, character art and jewel accents.',
    shape: 'portrait',
    position: '55% 50%',
  },
];
