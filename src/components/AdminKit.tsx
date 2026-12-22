import { Search } from 'lucide-react';
import type { ReactNode } from 'react';

export function AdminHead({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex min-h-11 flex-wrap items-center justify-between gap-3">
      <h1 className="text-[28px] leading-tight">{title}</h1>
      {action}
    </div>
  );
}

export interface Column<T> {
  head: string;
  cell: (row: T) => ReactNode;
  align?: 'right';
  /** Hidden below the medium breakpoint. */
  minor?: boolean;
}

interface TableProps<T> {
  label: string;
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
  onOpen?: (row: T) => void;
  openLabel?: (row: T) => string;
  empty?: string;
}

/** The first column holds the button that opens a row; the whole row is also clickable. */
export function DataTable<T>({ label, rows, columns, rowKey, onOpen, openLabel, empty = 'Nothing matches.' }: TableProps<T>) {
  const minor = (c: Column<T>) => (c.minor ? 'max-md:hidden' : '');
  return (
    <div className="overflow-x-auto rounded-tile bg-white ring-1 ring-g200">
      <table className="w-full border-collapse text-left text-[15px]" aria-label={label}>
        <thead>
          <tr className="border-b border-g200 text-sm text-g500">
            {columns.map((c) => <th key={c.head} scope="col" className={`px-4 py-3 font-medium whitespace-nowrap ${c.align === 'right' ? 'text-right' : ''} ${minor(c)}`}>{c.head}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)} onClick={() => onOpen?.(row)} className={`border-b border-g200 last:border-0 ${onOpen ? 'cursor-pointer hover:bg-g50' : ''}`}>
              {columns.map((c, i) => (
                <td key={c.head} className={`px-4 py-3 ${c.align === 'right' ? 'text-right tabular-nums' : ''} ${minor(c)}`}>
                  {i === 0 && onOpen ? (
                    <button type="button" aria-label={openLabel?.(row)} onClick={(e) => { e.stopPropagation(); onOpen(row); }} className="w-full rounded text-left">{c.cell(row)}</button>
                  ) : c.cell(row)}
                </td>
              ))}
            </tr>
          ))}
          {rows.length === 0 && <tr><td colSpan={columns.length} className="px-4 py-12 text-center text-g600">{empty}</td></tr>}
        </tbody>
      </table>
    </div>
  );
}

export function TableSearch({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  return (
    <label className="flex h-11 w-full max-w-xs items-center gap-2.5 rounded-control bg-white px-3.5 ring-1 ring-g300 ring-inset focus-within:ring-2 focus-within:ring-accent">
      <Search size={17} className="shrink-0 text-g500" aria-hidden="true" />
      <input type="search" aria-label={label} placeholder={label} value={value} onChange={(e) => onChange(e.target.value)} className="w-full min-w-0 bg-transparent text-base outline-none placeholder:text-g500 md:text-[15px]" />
    </label>
  );
}

export function Tabs<T extends string>({ value, options, onChange, label }: { value: T; options: readonly (readonly [T, string])[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex rounded-control bg-g100 p-1">
      {options.map(([v, text]) => (
        <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)} className={`h-9 rounded-[7px] px-3 text-sm whitespace-nowrap ${v === value ? 'bg-white font-medium shadow-sm' : 'text-g600 hover:text-ink'}`}>
          {text}
        </button>
      ))}
    </div>
  );
}

export function StateTag({ on, children }: { on: boolean; children: ReactNode }) {
  return <span className={`inline-block rounded-md px-2 py-1 text-[13px] font-medium whitespace-nowrap ${on ? 'bg-[#e6f3ed] text-good' : 'bg-g100 text-g600'}`}>{children}</span>;
}

export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)} className="flex h-11 w-11 items-center">
      <span className={`flex h-6 w-11 items-center rounded-full p-0.5 transition-colors ${checked ? 'bg-accent' : 'bg-g300'}`}>
        <span className={`h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${checked ? 'translate-x-5' : ''}`} />
      </span>
    </button>
  );
}

export const slugify = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function uniqueKey(base: string, taken: string[]): string {
  const root = base || 'new';
  if (!taken.includes(root)) return root;
  let n = 2;
  while (taken.includes(`${root}-${n}`)) n++;
  return `${root}-${n}`;
}
