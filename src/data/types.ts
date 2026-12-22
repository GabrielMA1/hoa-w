/** Amounts are integers in the minor unit of the currency (cents). */
export type Money = number;

export type CategoryId = 'keys' | 'gift-cards' | 'top-ups' | 'items' | 'passes' | 'coaching';

export interface Category {
  id: CategoryId;
  name: string;
  summary: string;
  image: string;
}

/** `open`: listings allowed. `closed`: the publisher does not permit listings. */
export type GameStatus = 'open' | 'closed';

export interface Game {
  slug: string;
  name: string;
  genre: string;
  tagline: string;
  description: string;
  image: string;
  status: GameStatus;
  sample: boolean;
  publisher?: string;
  notice?: string;
}

export type SellerKind = 'store' | 'independent';

export interface Seller {
  id: string;
  name: string;
  kind: SellerKind;
}

export type Availability = 'in-stock' | 'low-stock' | 'out-of-stock';

/** A seller's price and stock for a product. A product can carry several. */
export interface Offer {
  id: string;
  sellerId: string;
  price: Money;
  stock: number;
}

export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  gameSlug: string;
  categoryId: CategoryId;
  summary: string;
  description: string[];
  images: { src: string; alt: string }[];
  specs: Spec[];
  offers: Offer[];
  /** Upper bound per order. 1 hides the quantity control. */
  maxPerOrder: number;
  featured: boolean;
  addedAt: string;
}

export interface CartLine {
  productSlug: string;
  offerId: string;
  quantity: number;
}

export type OrderStatus = 'processing' | 'delivered' | 'refunded' | 'cancelled';

export interface OrderLine {
  productSlug: string;
  name: string;
  unitPrice: Money;
  quantity: number;
}

export interface Order {
  id: string;
  customerId: string;
  placedAt: string;
  status: OrderStatus;
  lines: OrderLine[];
  events: { at: string; label: string }[];
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  joinedAt: string;
  status: 'active' | 'blocked';
}

export interface Promotion {
  id: string;
  code: string;
  kind: 'percent' | 'amount';
  value: number;
  startsAt: string;
  endsAt: string;
  active: boolean;
}
