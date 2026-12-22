import { SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { categories, filterProducts, games, sortOptions, sortProducts, type Filters, type SortKey } from '@/data/catalog';
import { formatMoney, plural } from '@/data/format';
import { useFilters } from '@/hooks/useFilters';
import { Button } from './Button';
import { EmptyState } from './EmptyState';
import { Checkbox } from './Form';
import { ProductCard } from './ProductCard';
import { Sheet } from './Sheet';

interface PanelProps {
  filters: Filters;
  update: (patch: Partial<Filters>) => void;
}

const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

const priceText = (value: number | null) => (value === null ? '' : String(value));

/** Holds the raw text, so a half-typed "12." survives; the filter only sees the number. */
function PriceInput({ label, value, onChange }: { label: string; value: number | null; onChange: (v: number | null) => void }) {
  const [text, setText] = useState(() => priceText(value));
  const input = useRef<HTMLInputElement>(null);
  const parse = (t: string) => (/\d/.test(t) ? Number(t) : null);

  // Follow outside changes such as "Clear all", but never overwrite what is being typed.
  useEffect(() => {
    if (document.activeElement !== input.current) setText(priceText(value));
  }, [value]);

  return (
    <label className="flex h-11 min-w-0 flex-1 items-center rounded-control px-3 ring-1 ring-g300 ring-inset focus-within:ring-2 focus-within:ring-accent">
      <span className="sr-only">{label}</span>
      <span className="text-g500" aria-hidden="true">$</span>
      <input
        ref={input}
        type="text"
        autoComplete="off"
        inputMode="decimal"
        placeholder={label.startsWith('Min') ? 'Min' : 'Max'}
        value={text}
        onChange={(e) => {
          const next = e.target.value.replace(',', '.');
          if (!/^\d*\.?\d{0,2}$/.test(next)) return;
          setText(next);
          onChange(parse(next));
        }}
        onBlur={() => setText(priceText(parse(text)))}
        className="w-full min-w-0 bg-transparent pl-1.5 text-base outline-none placeholder:text-g500 md:text-[15px]"
      />
    </label>
  );
}

function PriceRange({ filters, update }: PanelProps) {
  return (
    <div className="flex items-center gap-2">
      <PriceInput label="Minimum price" value={filters.min} onChange={(min) => update({ min })} />
      <span className="text-g500">to</span>
      <PriceInput label="Maximum price" value={filters.max} onChange={(max) => update({ max })} />
    </div>
  );
}

function InStock({ filters, update }: PanelProps) {
  return <Checkbox label="In stock only" checked={filters.inStock} onChange={() => update({ inStock: !filters.inStock })} />;
}

/** On a game page the game is fixed and tabs choose the category, so only `full` lists those. */
function FilterPanel({ filters, update, full }: PanelProps & { full: boolean }) {
  const byGame = useMemo(() => filterProducts(filters, 'games'), [filters]);
  const byCategory = useMemo(() => filterProducts(filters, 'categories'), [filters]);
  const legend = 'mb-1.5 text-[15px] font-semibold';
  return (
    <div className="space-y-7">
      {full && <fieldset>
        <legend className={legend}>Category</legend>
        {categories.map((c) => (
          <Checkbox
            key={c.id}
            label={c.name}
            count={byCategory.filter((p) => p.categoryId === c.id).length}
            checked={filters.categories.includes(c.id)}
            onChange={() => update({ categories: toggle(filters.categories, c.id) })}
          />
        ))}
      </fieldset>}
      {full && (
        <fieldset>
          <legend className={legend}>Game</legend>
          {games.filter((g) => g.status === 'open').map((g) => (
            <Checkbox
              key={g.slug}
              label={g.name}
              count={byGame.filter((p) => p.gameSlug === g.slug).length}
              checked={filters.games.includes(g.slug)}
              onChange={() => update({ games: toggle(filters.games, g.slug) })}
            />
          ))}
        </fieldset>
      )}
      <fieldset>
        <legend className={`${legend} mb-2.5`}>Price</legend>
        <PriceRange filters={filters} update={update} />
      </fieldset>
      <fieldset>
        <legend className={legend}>Availability</legend>
        <InStock filters={filters} update={update} />
      </fieldset>
    </div>
  );
}

function Chip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <button type="button" onClick={onRemove} aria-label={`Remove filter: ${label}`} className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-g100 pr-2 pl-3 text-sm hover:bg-g200">
      {label}
      <X size={14} aria-hidden="true" />
    </button>
  );
}

export function Listing({ game }: { game?: string }) {
  const { filters, update, reset, shown, showMore } = useFilters(game);
  const [sheet, setSheet] = useState(false);
  const results = useMemo(() => sortProducts(filterProducts(filters), filters.sort), [filters]);

  const chips = [
    ...(filters.q ? [{ label: `“${filters.q}”`, onRemove: () => update({ q: '' }) }] : []),
    ...filters.categories.map((c) => ({
      label: categories.find((x) => x.id === c)?.name ?? c,
      onRemove: () => update({ categories: toggle(filters.categories, c) }),
    })),
    ...(game ? [] : filters.games).map((g) => ({
      label: games.find((x) => x.slug === g)?.name ?? g,
      onRemove: () => update({ games: toggle(filters.games, g) }),
    })),
    ...(filters.min !== null ? [{ label: `From ${formatMoney(filters.min * 100)}`, onRemove: () => update({ min: null }) }] : []),
    ...(filters.max !== null ? [{ label: `Up to ${formatMoney(filters.max * 100)}`, onRemove: () => update({ max: null }) }] : []),
    ...(filters.inStock ? [{ label: 'In stock', onRemove: () => update({ inStock: false }) }] : []),
  ];
  const crossed = filters.min !== null && filters.max !== null && filters.min > filters.max;
  const panel = <FilterPanel filters={filters} update={update} full={!game} />;

  return (
    <div className={game ? '' : 'lg:grid lg:grid-cols-[240px_1fr] lg:gap-12'}>
      {!game && (
        <aside aria-label="Filters" className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto pr-2 pb-6 pl-0.5">{panel}</div>
        </aside>
      )}
      <div className="min-w-0">
        <h2 className="sr-only">Products</h2>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[15px] whitespace-nowrap text-g600" role="status">{plural(results.length, 'product')}</p>
          <div className="flex items-center gap-2">
            {game && (
              <div role="group" aria-label="Filters" className="mr-4 hidden items-center gap-6 lg:flex">
                <InStock filters={filters} update={update} />
                <div className="w-60"><PriceRange filters={filters} update={update} /></div>
              </div>
            )}
            <Button variant="secondary" size="sm" className="h-11 lg:hidden" onClick={() => setSheet(true)}>
              <SlidersHorizontal size={16} aria-hidden="true" />
              Filters{chips.length > 0 && ` (${chips.length})`}
            </Button>
            <label className="flex items-center gap-2 text-[15px]">
              <span className="text-g600 max-sm:sr-only">Sort</span>
              <select
                value={filters.sort}
                onChange={(e) => update({ sort: e.target.value as SortKey })}
                className="select h-11 max-w-[36vw] rounded-control bg-white pl-3 text-base ring-1 ring-g300 ring-inset hover:ring-g400 md:text-[15px]"
              >
                {Object.entries(sortOptions).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </label>
          </div>
        </div>
        {chips.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {chips.map((c) => <Chip key={c.label} {...c} />)}
            <button type="button" onClick={reset} className="h-9 px-2 text-sm font-medium underline underline-offset-4 hover:text-accent-deep">Clear all</button>
          </div>
        )}
        {results.length > 0 ? (
          <>
            <div className={`mt-6 grid grid-cols-2 gap-x-3.5 gap-y-9 md:grid-cols-3 md:gap-x-5 ${game ? 'lg:grid-cols-4' : ''}`}>
              {results.slice(0, shown).map((p) => <ProductCard key={p.slug} product={p} showGame={!game} />)}
            </div>
            {results.length > shown && (
              <div className="mt-12 flex flex-col items-center gap-3">
                <p className="text-sm text-g500">Showing {shown} of {results.length}</p>
                <Button variant="secondary" onClick={showMore}>Show more</Button>
              </div>
            )}
          </>
        ) : (
          <EmptyState title="No products match" action={<Button variant="secondary" onClick={reset}>Clear all filters</Button>}>
            {crossed ? 'The minimum price is higher than the maximum. Change one of them to see products.' : 'Remove a filter, or search for a game name instead.'}
          </EmptyState>
        )}
      </div>
      <Sheet open={sheet} onClose={() => setSheet(false)} title="Filters" footer={<Button className="w-full" onClick={() => setSheet(false)}>Show {plural(results.length, 'product')}</Button>}>
        {panel}
      </Sheet>
    </div>
  );
}
