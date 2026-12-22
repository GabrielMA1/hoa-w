import { Check, Clock, RotateCcw, X } from 'lucide-react';
import type { OrderStatus } from '@/data/types';

const states = {
  processing: { label: 'Processing', icon: Clock, className: 'bg-accent-soft text-accent-deep' },
  delivered: { label: 'Delivered', icon: Check, className: 'bg-[#e6f3ed] text-good' },
  refunded: { label: 'Refunded', icon: RotateCcw, className: 'bg-g100 text-g600' },
  cancelled: { label: 'Cancelled', icon: X, className: 'bg-g100 text-g600' },
} as const satisfies Record<OrderStatus, unknown>;

export const orderStatuses = Object.keys(states) as OrderStatus[];
export const orderStatusLabel = (s: OrderStatus) => states[s].label;

export function OrderStatusTag({ status }: { status: OrderStatus }) {
  const { label, icon: Icon, className } = states[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[13px] font-medium whitespace-nowrap ${className}`}>
      <Icon size={13} aria-hidden="true" />
      {label}
    </span>
  );
}
