import { categories } from './categories';
import { games } from './games';
import { products } from './products';
import { sampleCustomers, sampleOrders } from './sample';

export interface Meta {
  title: string;
  description: string;
  noindex?: boolean;
  /** Main image, preloaded when the page is opened directly. */
  image?: string;
}

const suffix = ' | HallOfAccs';
const hidden = (title: string, description = ''): Meta => ({ title: title + suffix, description, noindex: true });
const shown = (title: string, description: string): Meta => ({ title: title + suffix, description });

export const routes: Record<string, Meta> = {
  '/': {
    title: 'HallOfAccs | Game keys, top-ups and in-game items',
    description: 'A marketplace for game keys, gift cards, top-ups and in-game items, listed only where the publisher allows it.',
  },
  '/browse': shown('Browse the marketplace', `Search ${categories.map((c) => c.name.toLowerCase()).join(', ')} by game, price and availability.`),
  '/games': shown('Games', 'Every game on HallOfAccs, and what you can buy for it.'),
  '/about': shown('About', 'What HallOfAccs is and how it decides what to list.'),
  '/contact': shown('Contact', 'How to reach HallOfAccs.'),
  '/faq': shown('Questions and answers', 'Buying, delivery, refunds and what we list.'),
  '/support': shown('Support', 'Help with orders, delivery and your account.'),
  '/privacy': shown('Privacy policy', 'Draft privacy policy for HallOfAccs.'),
  '/terms': shown('Terms of service', 'Draft terms of service for HallOfAccs.'),
  '/refunds': shown('Refund policy', 'Draft refund policy for HallOfAccs.'),
  '/rules': shown('Marketplace rules', 'Draft rules on what can be listed on HallOfAccs.'),
  '/cart': hidden('Your cart'),
  '/checkout': hidden('Checkout preview'),
  '/login': hidden('Sign in'),
  '/register': hidden('Create an account'),
  '/account': hidden('Your account'),
  '/account/orders': hidden('Orders'),
  ...Object.fromEntries(
    sampleOrders.filter((o) => o.customerId === sampleCustomers[0]?.id).map((o) => [`/account/orders/${o.id}`, hidden(`Order ${o.id}`)]),
  ),
  '/admin': hidden('Admin overview'),
  '/admin/products': hidden('Admin products'),
  '/admin/orders': hidden('Admin orders'),
  '/admin/categories': hidden('Admin categories'),
  '/admin/games': hidden('Admin games'),
  '/admin/customers': hidden('Admin customers'),
  '/admin/promotions': hidden('Admin promotions'),
  '/admin/analytics': hidden('Admin analytics'),
  ...Object.fromEntries(games.map((g) => [`/games/${g.slug}`, { ...shown(g.name, g.description), noindex: g.sample, image: g.image }])),
  ...Object.fromEntries(
    products.map((p) => [
      `/product/${p.slug}`,
      { ...hidden(`${p.name}, ${games.find((g) => g.slug === p.gameSlug)?.name ?? ''}`, p.summary), image: p.images[0]?.src },
    ]),
  ),
};

export const notFoundMeta: Meta = hidden('Page not found');

export function metaFor(pathname: string): Meta {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return routes[path] ?? notFoundMeta;
}
