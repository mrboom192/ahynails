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
];
