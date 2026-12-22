import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { formatShortDate } from '@/data/format';

const H = 240;
const M = { top: 14, right: 12, bottom: 26, left: 52 };

function niceMax(v: number): number {
  const p = 10 ** Math.floor(Math.log10(Math.max(v, 1)));
  const step = [1, 1.5, 2, 3, 4, 5, 6, 8, 10].find((s) => s * p >= v) ?? 10;
  return step * p;
}

interface LineProps {
  label: string;
  data: { date: string; value: number }[];
  format: (v: number) => string;
  formatTick: (v: number) => string;
}

/** Single-series line with a crosshair, readable by pointer or arrow keys. */
export function LineChart({ label, data, format, formatTick }: LineProps) {
  const [at, setAt] = useState<number | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const titleId = useId();
  const [W, setW] = useState(720);

  // Drawn at its real width so the axis text keeps its size on small screens.
  useEffect(() => {
    if (!svg.current) return;
    const observer = new ResizeObserver(([entry]) => entry && setW(Math.max(260, Math.round(entry.contentRect.width))));
    observer.observe(svg.current);
    return () => observer.disconnect();
  }, []);

  const max = niceMax(Math.max(...data.map((d) => d.value)));
  const x = (i: number) => M.left + (i / (data.length - 1)) * (W - M.left - M.right);
  const y = (v: number) => H - M.bottom - (v / max) * (H - M.top - M.bottom);
  const line = data.map((d, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(d.value).toFixed(1)}`).join('');
  const area = `${line}L${x(data.length - 1)} ${y(0)}L${x(0)} ${y(0)}Z`;
  const point = at === null ? undefined : data[at];

  const move = (e: PointerEvent) => {
    const box = svg.current?.getBoundingClientRect();
    if (!box) return;
    const px = ((e.clientX - box.left) / box.width) * W;
    const i = Math.round(((px - M.left) / (W - M.left - M.right)) * (data.length - 1));
    setAt(Math.max(0, Math.min(data.length - 1, i)));
  };
  const key = (e: KeyboardEvent) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    setAt((i) => Math.max(0, Math.min(data.length - 1, (i ?? (step > 0 ? -1 : data.length)) + step)));
  };

  return (
    <div className="relative">
      <svg ref={svg} viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={titleId} tabIndex={0} onPointerMove={move} onPointerDown={move} onPointerLeave={() => setAt(null)} onKeyDown={key} onBlur={() => setAt(null)} className="block h-60 w-full touch-pan-y">
        <title id={titleId}>{label}</title>
        {[0, 0.5, 1].map((f) => (
          <g key={f}>
            <line x1={M.left} x2={W - M.right} y1={y(max * f)} y2={y(max * f)} className="stroke-g200" strokeWidth={1} />
            <text x={M.left - 10} y={y(max * f) + 4} textAnchor="end" className="fill-g500 text-[12px] tabular-nums">{formatTick(max * f)}</text>
          </g>
        ))}
        {(W < 480 ? [0, 15, data.length - 1] : [0, 10, 20, data.length - 1]).map((i) => (
          <text key={i} x={x(i)} y={H - 6} textAnchor={i === 0 ? 'start' : i === data.length - 1 ? 'end' : 'middle'} className="fill-g500 text-[12px]">{formatShortDate(data[i]?.date ?? '')}</text>
        ))}
        <path d={area} className="fill-accent/10" />
        <path d={line} fill="none" className="stroke-accent" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        {point && at !== null && (
          <>
            <line x1={x(at)} x2={x(at)} y1={M.top} y2={y(0)} className="stroke-g400" strokeWidth={1} />
            <circle cx={x(at)} cy={y(point.value)} r={5} className="fill-accent stroke-white" strokeWidth={2} />
          </>
        )}
      </svg>
      {point && at !== null && (
        <div
          role="status"
          className="pointer-events-none absolute top-0 rounded-lg bg-ink px-3 py-2 text-sm whitespace-nowrap text-white"
          style={{ left: `${(x(at) / W) * 100}%`, transform: `translateX(${at > data.length * 0.6 ? 'calc(-100% - 12px)' : '12px'})` }}
        >
          <span className="block font-semibold tabular-nums">{format(point.value)}</span>
          <span className="text-g300">{formatShortDate(point.date)}</span>
        </div>
      )}
    </div>
  );
}

export function BarList({ data, format }: { data: { label: string; value: number }[]; format: (v: number) => string }) {
  const max = Math.max(...data.map((d) => d.value));
  const total = data.reduce((n, d) => n + d.value, 0);
  return (
    <ul className="space-y-1">
      {data.map((d) => (
        <li key={d.label} className="grid grid-cols-[110px_1fr] items-center gap-3 rounded-lg px-1 py-2 hover:bg-g50" title={`${d.label}: ${format(d.value)}, ${Math.round((d.value / total) * 100)}% of sales`}>
          <span className="text-[15px]">{d.label}</span>
          <span className="flex items-center gap-2.5">
            <span className="h-4 rounded-r-[4px] bg-accent" style={{ width: `calc((100% - 84px) * ${d.value / max})` }} />
            <span className="text-sm font-medium tabular-nums">{format(d.value)}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
