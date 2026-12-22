import type { Category } from './types';

const image = (name: string) => `assets/categories/${name}.webp`;

export const categories: Category[] = [
  { id: 'keys', name: 'Game keys', summary: 'Activation codes for full games and editions', image: image('keys') },
  { id: 'gift-cards', name: 'Gift cards', summary: 'Store credit in fixed amounts', image: image('cards') },
  { id: 'top-ups', name: 'Top-ups', summary: 'In-game currency added to your own profile', image: image('topups') },
  { id: 'items', name: 'In-game items', summary: 'Gear, bundles and cosmetics', image: image('items') },
  { id: 'passes', name: 'Passes', summary: 'Season and membership access', image: image('passes') },
  { id: 'coaching', name: 'Coaching', summary: 'Live sessions with an experienced player', image: image('coaching') },
];
