import type { ReactNode } from 'react';
import { formatMoney } from '@/data/format';
import { useCart } from '@/hooks/useCart';

export function OrderSummary({ children }: { children: ReactNode }) {
  const { count, subtotal } = useCart();
  return (
    <aside className="self-start rounded-[20px] bg-g50 p-6 lg:sticky lg:top-24">
      <h2 className="text-xl">Summary</h2>
      <dl className="mt-5 space-y-2.5">
        <div className="flex justify-between gap-4">
          <dt className="text-g600">Subtotal, {count} {count === 1 ? 'item' : 'items'}</dt>
          <dd className="tabular-nums">{formatMoney(subtotal)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-g600">Tax</dt>
          <dd className="text-g600">Not calculated in preview</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 border-t border-g200 pt-3.5 font-semibold">
          <dt>Total</dt>
          <dd className="text-2xl tabular-nums">{formatMoney(subtotal)}</dd>
        </div>
      </dl>
      <div className="mt-6">{children}</div>
    </aside>
  );
}
