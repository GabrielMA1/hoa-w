import { useState } from 'react';
import { AdminHead, DataTable, TableSearch } from '@/components/AdminKit';
import { SelectField } from '@/components/Form';
import { orderStatuses, orderStatusLabel, OrderStatusTag } from '@/components/OrderStatus';
import { Sheet } from '@/components/Sheet';
import { formatDate, formatMoney, formatShortDate } from '@/data/format';
import { orderTotal } from '@/data/sample';
import type { OrderStatus } from '@/data/types';
import { useAdmin } from '@/hooks/useAdmin';

export default function OrdersPage() {
  const { orders, customers, save } = useAdmin();
  const [q, setQ] = useState('');
  const [status, setStatus] = useState<OrderStatus | 'all'>('all');
  const [openId, setOpenId] = useState<string | null>(null);
  const customer = (id: string) => customers.find((c) => c.id === id);
  const rows = orders.filter((o) => (status === 'all' || o.status === status) && `${o.id} ${customer(o.customerId)?.name}`.toLowerCase().includes(q.trim().toLowerCase()));
  const open = orders.find((o) => o.id === openId);

  return (
    <>
      <AdminHead title="Orders" />
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <TableSearch value={q} onChange={setQ} label="Search order or customer" />
        <select aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value as OrderStatus | 'all')} className="select h-11 rounded-control bg-white pl-3 text-base ring-1 ring-g300 ring-inset md:text-[15px]">
          <option value="all">All statuses</option>
          {orderStatuses.map((s) => <option key={s} value={s}>{orderStatusLabel(s)}</option>)}
        </select>
      </div>
      <DataTable
        label="Orders"
        rows={rows}
        rowKey={(o) => o.id}
        onOpen={(o) => setOpenId(o.id)}
        openLabel={(o) => `Open order ${o.id}`}
        empty="No orders match."
        columns={[
          { head: 'Order', cell: (o) => <span className="font-medium">{o.id}</span> },
          { head: 'Customer', cell: (o) => customer(o.customerId)?.name, minor: true },
          { head: 'Status', cell: (o) => <OrderStatusTag status={o.status} /> },
          { head: 'Placed', cell: (o) => formatShortDate(o.placedAt), minor: true },
          { head: 'Total', cell: (o) => formatMoney(orderTotal(o)), align: 'right' },
        ]}
      />
      <Sheet open={open !== undefined} onClose={() => setOpenId(null)} title={open ? `Order ${open.id}` : 'Order'}>
        {open && (
          <div className="space-y-7">
            <div>
              <p className="font-medium">{customer(open.customerId)?.name}</p>
              <p className="text-[15px] text-g600">{customer(open.customerId)?.email}</p>
              <p className="mt-1 text-sm text-g500">Placed {formatDate(open.placedAt)}</p>
            </div>
            <ul className="divide-y divide-g200 border-y border-g200 text-[15px]">
              {open.lines.map((l) => (
                <li key={l.productSlug} className="flex justify-between gap-4 py-3"><span>{l.quantity} × {l.name}</span><span className="tabular-nums">{formatMoney(l.unitPrice * l.quantity)}</span></li>
              ))}
              <li className="flex justify-between py-3 font-semibold"><span>Total</span><span className="tabular-nums">{formatMoney(orderTotal(open))}</span></li>
            </ul>
            <SelectField
              label="Status"
              hint="Changing the status here moves no money and sends no message."
              value={open.status}
              onChange={(e) => {
                const next = e.target.value as OrderStatus;
                save('orders', { ...open, status: next, events: [...open.events, { at: new Date().toISOString(), label: `Marked ${orderStatusLabel(next).toLowerCase()}` }] }, open.id);
              }}
            >
              {orderStatuses.map((s) => <option key={s} value={s}>{orderStatusLabel(s)}</option>)}
            </SelectField>
            <div>
              <h3 className="mb-2">History</h3>
              <ul className="space-y-1.5 text-[15px]">
                {open.events.map((e, i) => <li key={i} className="flex justify-between gap-4"><span>{e.label}</span><span className="text-g500">{formatShortDate(e.at)}</span></li>)}
              </ul>
            </div>
          </div>
        )}
      </Sheet>
    </>
  );
}
