import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getProduct } from '@/data/catalog';
import { formatDate, formatMoney } from '@/data/format';
import { orderTotal } from '@/data/sample';
import type { Order } from '@/data/types';
import { OrderStatusTag } from './OrderStatus';
import { Picture } from './Picture';

export function OrderList({ orders }: { orders: Order[] }) {
  return (
    <ul className="divide-y divide-g200 border-y border-g200">
      {orders.map((o) => {
        const first = o.lines[0];
        const more = o.lines.length - 1;
        return (
          <li key={o.id}>
            <Link to={`/account/orders/${o.id}`} className="group flex items-center gap-4 py-4 hover:bg-g50">
              <Picture src={(first && getProduct(first.productSlug)?.images[0]?.src) ?? ''} alt="" className="h-16 w-16 shrink-0 rounded-control object-cover" />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{first?.name}{more > 0 && ` and ${more} more`}</span>
                <span className="block text-sm text-g500">{o.id}, {formatDate(o.placedAt)}</span>
                <span className="mt-2 block sm:hidden"><OrderStatusTag status={o.status} /></span>
              </span>
              <span className="max-sm:hidden"><OrderStatusTag status={o.status} /></span>
              <span className="w-20 text-right font-medium tabular-nums">{formatMoney(orderTotal(o))}</span>
              <ChevronRight size={18} className="shrink-0 text-g400 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
