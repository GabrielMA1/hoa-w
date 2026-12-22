import { useState } from 'react';
import { EmptyState } from '@/components/EmptyState';
import { OrderList } from '@/components/OrderList';
import { orderStatuses, orderStatusLabel } from '@/components/OrderStatus';
import { sampleCustomers, sampleOrders } from '@/data/sample';
import type { OrderStatus } from '@/data/types';

export default function OrdersPage() {
  const [status, setStatus] = useState<OrderStatus | 'all'>('all');
  const orders = sampleOrders.filter((o) => o.customerId === sampleCustomers[0]?.id && (status === 'all' || o.status === status));
  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-[32px] leading-tight md:text-[40px]">Orders</h1>
        <label className="flex items-center gap-2 text-[15px] text-g600">
          Status
          <select value={status} onChange={(e) => setStatus(e.target.value as OrderStatus | 'all')} className="select h-11 rounded-control bg-white pl-3 text-base text-ink ring-1 ring-g300 ring-inset md:text-[15px]">
            <option value="all">All</option>
            {orderStatuses.map((s) => <option key={s} value={s}>{orderStatusLabel(s)}</option>)}
          </select>
        </label>
      </div>
      {orders.length ? <OrderList orders={orders} /> : <EmptyState title="No orders with this status">Choose another status to see the rest.</EmptyState>}
    </>
  );
}
