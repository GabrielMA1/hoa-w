import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { categories, games, products } from '@/data/catalog';
import { sampleCustomers, sampleOrders, samplePromotions } from '@/data/sample';
import type { Category, Customer, Game, Order, Product, Promotion } from '@/data/types';

export interface AdminProduct extends Product {
  archived: boolean;
}
export interface AdminCategory extends Omit<Category, 'id'> {
  id: string;
  visible: boolean;
}

interface Tables {
  products: AdminProduct[];
  categories: AdminCategory[];
  games: Game[];
  orders: Order[];
  customers: Customer[];
  promotions: Promotion[];
}

interface AdminApi extends Tables {
  /** Inserts the row, or replaces the row at `key` when one is given. */
  save: <T extends keyof Tables>(table: T, row: Tables[T][number], key?: string) => void;
  remove: (table: keyof Tables, key: string) => void;
}

const AdminContext = createContext<AdminApi | null>(null);

const keyOf = (row: object): string => ('id' in row ? String(row.id) : 'slug' in row ? String(row.slug) : '');

/** In-memory copy of the sample data. It never reaches the storefront and resets on reload. */
export function AdminProvider({ children }: { children: ReactNode }) {
  const [tables, setTables] = useState<Tables>(() => ({
    products: products.map((p) => ({ ...p, archived: false })),
    categories: categories.map((c) => ({ ...c, visible: true })),
    games,
    orders: sampleOrders,
    customers: sampleCustomers,
    promotions: samplePromotions,
  }));

  const save = useCallback<AdminApi['save']>((table, row, key) => {
    setTables((t) => {
      const rows = t[table] as (typeof row)[];
      const next = key === undefined ? [row, ...rows] : rows.map((r) => (keyOf(r) === key ? row : r));
      return { ...t, [table]: next };
    });
  }, []);

  const remove = useCallback<AdminApi['remove']>((table, key) => {
    setTables((t) => ({ ...t, [table]: (t[table] as object[]).filter((r) => keyOf(r) !== key) }));
  }, []);

  const value = useMemo(() => ({ ...tables, save, remove }), [tables, save, remove]);
  return <AdminContext value={value}>{children}</AdminContext>;
}

export function useAdmin(): AdminApi {
  const api = useContext(AdminContext);
  if (!api) throw new Error('useAdmin must be used inside AdminProvider');
  return api;
}
