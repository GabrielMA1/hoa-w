import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { categories, games, sortOptions, type Filters, type SortKey } from '@/data/catalog';

/** Products shown at first, and added by each "Show more". */
export const PAGE_SIZE = 12;

const parsePrice = (v: string | null) => {
  if (v === null || v.trim() === '') return null;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : null;
};

/** Marketplace filters, stored in the query string so a filtered view can be shared and restored. */
export function useFilters(lockedGame?: string) {
  const [params, setParams] = useSearchParams();

  const filters = useMemo<Filters>(() => {
    const sort = params.get('sort') as SortKey | null;
    return {
      q: params.get('q') ?? '',
      games: lockedGame ? [lockedGame] : params.getAll('game').filter((s) => games.some((g) => g.slug === s)),
      categories: params.getAll('category').filter((c) => categories.some((x) => x.id === c)),
      min: parsePrice(params.get('min')),
      max: parsePrice(params.get('max')),
      inStock: params.get('stock') === '1',
      sort: sort && sort in sortOptions ? sort : 'featured',
    };
  }, [params, lockedGame]);

  const update = useCallback(
    (patch: Partial<Filters>) => {
      const next = { ...filters, ...patch };
      const out = new URLSearchParams();
      if (next.q) out.set('q', next.q);
      if (!lockedGame) next.games.forEach((g) => out.append('game', g));
      next.categories.forEach((c) => out.append('category', c));
      if (next.min !== null) out.set('min', String(next.min));
      if (next.max !== null) out.set('max', String(next.max));
      if (next.inStock) out.set('stock', '1');
      if (next.sort !== 'featured') out.set('sort', next.sort);
      setParams(out, { replace: true, preventScrollReset: true, flushSync: true });
    },
    [filters, lockedGame, setParams],
  );

  const reset = useCallback(
    () => update({ q: '', games: [], categories: [], min: null, max: null, inStock: false }),
    [update],
  );

  // Kept in the query string too, so Back returns to the same list. `update` drops it.
  const shown = Math.max(PAGE_SIZE, Math.trunc(Number(params.get('show'))) || 0);
  const showMore = useCallback(() => {
    const out = new URLSearchParams(params);
    out.set('show', String(shown + PAGE_SIZE));
    setParams(out, { replace: true, preventScrollReset: true, flushSync: true });
  }, [params, shown, setParams]);

  return { filters, update, reset, shown, showMore };
}
