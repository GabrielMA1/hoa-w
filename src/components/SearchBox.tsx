import { Search, X } from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type SubmitEvent } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { suggest } from '@/data/catalog';
import { plural } from '@/data/format';
import { Picture } from './Picture';

export function SearchBox({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const urlQuery = pathname.startsWith('/browse') ? (params.get('q') ?? '') : '';
  const [value, setValue] = useState(urlQuery);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const root = useRef<HTMLFormElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const listId = useId();
  const items = useMemo(() => suggest(value), [value]);
  const large = size === 'lg';

  useEffect(() => {
    setValue(urlQuery);
    setOpen(false);
  }, [urlQuery, pathname]);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);

  const go = (to: string) => {
    setOpen(false);
    setActive(-1);
    input.current?.blur();
    navigate(to);
  };

  const submit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const picked = open ? items[active] : undefined;
    const q = value.trim();
    go(picked ? picked.to : q ? `/browse?q=${encodeURIComponent(q)}` : '/browse');
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      setOpen(false);
      setActive(-1);
    } else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && items.length) {
      e.preventDefault();
      setOpen(true);
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setActive((i) => (i + step + items.length + (i < 0 && step < 0 ? 1 : 0)) % items.length);
    }
  };

  const showing = open && value.trim() !== '';

  return (
    <form
      ref={root}
      role="search"
      onSubmit={submit}
      onBlur={(e) => {
        if (e.relatedTarget && !root.current?.contains(e.relatedTarget)) setOpen(false);
      }}
      className="relative w-full"
    >
      <div
        className={`flex items-center bg-white ring-1 ring-inset transition-shadow focus-within:ring-2 focus-within:ring-accent ${
          large ? 'h-15 rounded-[15px] pr-1.5 pl-5 shadow-[0_12px_32px_-16px_rgb(12_14_19/0.35)] ring-g300' : 'h-11 rounded-control pr-1 pl-3.5 ring-g200 hover:ring-g300'
        }`}
      >
        <Search size={large ? 20 : 18} className="shrink-0 text-g500" aria-hidden="true" />
        <input
          ref={input}
          type="text"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          role="combobox"
          aria-label="Search games and products"
          aria-expanded={showing && items.length > 0}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={showing && active >= 0 ? `${listId}-${active}` : undefined}
          placeholder={large ? 'Game or product' : 'Search'}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setActive(-1);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKey}
          className={`min-w-0 flex-1 bg-transparent px-3 outline-none placeholder:text-g500 ${large ? 'text-[17px]' : 'text-base md:text-[15px]'}`}
        />
        {value && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setValue('');
              setActive(-1);
              input.current?.focus();
            }}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-g500 hover:bg-g100 hover:text-ink"
          >
            <X size={16} />
          </button>
        )}
        {large && (
          <button type="submit" className="ml-1 h-12 shrink-0 rounded-control bg-ink px-5 font-medium text-white transition-colors hover:bg-charcoal">
            Search
          </button>
        )}
      </div>

      <p role="status" className="sr-only">
        {showing && (items.length > 0 ? `${plural(items.length, 'suggestion')}. Use the arrow keys to choose.` : 'No suggestions.')}
      </p>
      {showing && (
        <div className="absolute inset-x-0 top-full z-40 mt-2 overflow-hidden rounded-tile bg-white p-1.5 shadow-[0_24px_48px_-16px_rgb(12_14_19/0.3)] ring-1 ring-g200">
          {items.length > 0 ? (
            <ul id={listId} role="listbox" aria-label="Suggestions">
              {items.map((s, i) => (
                <li
                  key={s.to}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === active}
                  onPointerMove={() => setActive(i)}
                  onPointerDown={(e) => e.preventDefault()}
                  onClick={() => go(s.to)}
                  className={`flex items-center gap-3 rounded-lg p-2 ${i === active ? 'bg-g100' : ''}`}
                >
                  <Picture src={s.image} alt="" sizes="70px" className="h-11 w-11 shrink-0 rounded-lg object-cover" />
                  <span className="min-w-0">
                    <span className="block truncate text-[15px] font-medium">{s.label}</span>
                    <span className="block truncate text-sm text-g500">{s.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p id={listId} className="px-3 py-3 text-[15px] text-g600">
              Nothing matches “{value.trim()}”. Try a game name or a type, such as gift card.
            </p>
          )}
        </div>
      )}
    </form>
  );
}
