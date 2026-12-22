import { categories } from './categories';
import { games } from './games';
import { products } from './products';
import type { Availability, Category, Game, Offer, Product, Seller } from './types';

/** Single read path for catalog data. Swap these bodies when an API replaces the local files. */

const LOW_STOCK = 7;

const sellers: Seller[] = [{ id: 'store', name: 'HallOfAccs', kind: 'store' }];

const gameBySlug = new Map(games.map((g) => [g.slug, g]));
const categoryById = new Map<string, Category>(categories.map((c) => [c.id, c]));
const productBySlug = new Map(products.map((p) => [p.slug, p]));
const sellerById = new Map(sellers.map((s) => [s.id, s]));

export const getGame = (slug: string): Game | undefined => gameBySlug.get(slug);
export const getCategory = (id: string): Category | undefined => categoryById.get(id);
export const getProduct = (slug: string): Product | undefined => productBySlug.get(slug);
export const getSeller = (id: string): Seller | undefined => sellerById.get(id);

/** Cheapest offer in stock, or the cheapest overall when nothing is. */
export function bestOffer(product: Product): Offer {
  const byPrice = [...product.offers].sort((a, b) => a.price - b.price);
  const offer = byPrice.find((o) => o.stock > 0) ?? byPrice[0];
  if (!offer) throw new Error(`Product ${product.slug} has no offers`);
  return offer;
}

export function availability(product: Product): Availability {
  const { stock } = bestOffer(product);
  if (stock <= 0) return 'out-of-stock';
  return stock <= LOW_STOCK ? 'low-stock' : 'in-stock';
}

export const sortOptions = {
  featured: 'Featured',
  newest: 'Newest',
  'price-asc': 'Price, low to high',
  'price-desc': 'Price, high to low',
} as const;
export type SortKey = keyof typeof sortOptions;

export interface Filters {
  q: string;
  games: string[];
  categories: string[];
  min: number | null;
  max: number | null;
  inStock: boolean;
  sort: SortKey;
}

const normalize = (s: string) => s.toLowerCase().replace(/[’']/g, '').replace(/(\d),(\d)/g, '$1$2');

const haystacks = new Map(
  products.map((p) => [
    p.slug,
    normalize([p.name, p.summary, getGame(p.gameSlug)?.name, getGame(p.gameSlug)?.genre, getCategory(p.categoryId)?.name].join(' ')),
  ]),
);

const matches = (text: string, q: string) => normalize(q).split(/\s+/).filter(Boolean).every((t) => text.includes(t));

export function filterProducts(f: Filters, ignore?: 'games' | 'categories'): Product[] {
  return products.filter((p) => {
    const { price, stock } = bestOffer(p);
    return (
      (ignore === 'games' || !f.games.length || f.games.includes(p.gameSlug)) &&
      (ignore === 'categories' || !f.categories.length || f.categories.includes(p.categoryId)) &&
      (f.min === null || price >= f.min * 100) &&
      (f.max === null || price <= f.max * 100) &&
      (!f.inStock || stock > 0) &&
      matches(haystacks.get(p.slug) ?? '', f.q)
    );
  });
}

export function sortProducts(list: Product[], sort: SortKey): Product[] {
  const newest = (a: Product, b: Product) => b.addedAt.localeCompare(a.addedAt);
  const price = (p: Product) => bestOffer(p).price;
  const order: Record<SortKey, (a: Product, b: Product) => number> = {
    featured: (a, b) => Number(b.featured) - Number(a.featured) || newest(a, b),
    newest,
    'price-asc': (a, b) => price(a) - price(b),
    'price-desc': (a, b) => price(b) - price(a),
  };
  return [...list].sort(order[sort]);
}

export interface Suggestion {
  kind: 'game' | 'category' | 'product';
  label: string;
  detail: string;
  image: string;
  to: string;
}

export function suggest(q: string): Suggestion[] {
  if (!q.trim()) return [];
  const g = games
    .filter((x) => matches(normalize(`${x.name} ${x.genre}`), q))
    .slice(0, 2)
    .map((x): Suggestion => ({ kind: 'game', label: x.name, detail: x.status === 'open' ? x.genre : 'No listings', image: x.image, to: `/games/${x.slug}` }));
  const c = categories
    .filter((x) => matches(normalize(x.name), q))
    .slice(0, 2)
    .map((x): Suggestion => ({ kind: 'category', label: x.name, detail: 'Category', image: x.image, to: `/browse?category=${x.id}` }));
  const p = products
    .filter((x) => matches(haystacks.get(x.slug) ?? '', q))
    .slice(0, 5)
    .map((x): Suggestion => ({ kind: 'product', label: x.name, detail: getGame(x.gameSlug)?.name ?? '', image: x.images[0]?.src ?? '', to: `/product/${x.slug}` }));
  return [...g, ...c, ...p];
}

export { categories, games, products };
