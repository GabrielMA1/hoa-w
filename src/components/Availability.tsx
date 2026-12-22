import type { Availability } from '@/data/types';

const states: Record<Availability, { label: string; dot: string; text: string }> = {
  'in-stock': { label: 'In stock', dot: 'bg-good', text: 'text-g600' },
  'low-stock': { label: 'Low stock', dot: 'bg-warn', text: 'text-warn' },
  'out-of-stock': { label: 'Out of stock', dot: 'bg-g400', text: 'text-g500' },
};

export function AvailabilityLabel({ value, className = '' }: { value: Availability; className?: string }) {
  const s = states[value];
  return (
    <span className={`flex items-center gap-1.5 text-[13px] ${s.text} ${className}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} aria-hidden="true" />
      {s.label}
    </span>
  );
}
