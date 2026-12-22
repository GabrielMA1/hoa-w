import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { getProduct } from '@/data/catalog';
import type { CartLine, Offer, Product } from '@/data/types';

const STORAGE_KEY = 'hoa.cart.v1';

export interface ResolvedLine extends CartLine {
  product: Product;
  offer: Offer;
  max: number;
}

interface CartApi {
  lines: ResolvedLine[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  add: (product: Product, offer: Offer, quantity?: number) => void;
  setQuantity: (offerId: string, quantity: number) => void;
  remove: (offerId: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartApi | null>(null);

/** Joins a stored line to the live catalog. Drops lines that no longer resolve and clamps quantities. */
function resolve(line: CartLine): ResolvedLine[] {
  const product = getProduct(line.productSlug);
  const offer = product?.offers.find((o) => o.id === line.offerId);
  if (!product || !offer || offer.stock <= 0) return [];
  const max = Math.min(product.maxPerOrder, offer.stock);
  const quantity = Math.min(Math.max(1, Math.trunc(Number(line.quantity)) || 1), max);
  return [{ ...line, quantity, product, offer, max }];
}

function parse(raw: string | null): CartLine[] {
  try {
    const data: unknown = JSON.parse(raw ?? '[]');
    if (!Array.isArray(data)) return [];
    return data.filter((l): l is CartLine => typeof l?.productSlug === 'string' && typeof l?.offerId === 'string');
  } catch {
    return [];
  }
}

function read(): CartLine[] {
  try {
    return parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [stored, setStored] = useState<CartLine[]>(read);
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } catch {
      // Storage can be blocked; the cart then lasts for this page view.
    }
  }, [stored]);

  useEffect(() => {
    const sync = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setStored(parse(e.newValue));
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const add = useCallback((product: Product, offer: Offer, quantity = 1) => {
    const max = Math.min(product.maxPerOrder, offer.stock);
    setStored((lines) => {
      const existing = lines.find((l) => l.offerId === offer.id);
      if (!existing) return [...lines, { productSlug: product.slug, offerId: offer.id, quantity: Math.min(quantity, max) }];
      return lines.map((l) => (l === existing ? { ...l, quantity: Math.min(l.quantity + quantity, max) } : l));
    });
  }, []);

  const setQuantity = useCallback((offerId: string, quantity: number) => {
    setStored((lines) => lines.map((l) => (l.offerId === offerId ? { ...l, quantity: Math.max(1, quantity) } : l)));
  }, []);

  const remove = useCallback((offerId: string) => setStored((lines) => lines.filter((l) => l.offerId !== offerId)), []);
  const clear = useCallback(() => setStored([]), []);

  const value = useMemo<CartApi>(() => {
    const lines = stored.flatMap(resolve);
    return {
      lines,
      count: lines.reduce((n, l) => n + l.quantity, 0),
      subtotal: lines.reduce((n, l) => n + l.quantity * l.offer.price, 0),
      isOpen,
      setOpen,
      add,
      setQuantity,
      remove,
      clear,
    };
  }, [stored, isOpen, add, setQuantity, remove, clear]);

  return <CartContext value={value}>{children}</CartContext>;
}

export function useCart(): CartApi {
  const cart = useContext(CartContext);
  if (!cart) throw new Error('useCart must be used inside CartProvider');
  return cart;
}
