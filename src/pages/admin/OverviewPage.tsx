import { Link, useNavigate } from 'react-router-dom';
import { AdminHead, DataTable } from '@/components/AdminKit';
import { LineChart } from '@/components/Charts';
import { OrderStatusTag } from '@/components/OrderStatus';
import { bestOffer, getGame } from '@/data/catalog';
import { formatMoney, formatShortDate } from '@/data/format';
import { orderTotal, sampleDays } from '@/data/sample';
import { useAdmin } from '@/hooks/useAdmin';

const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);

export default function OverviewPage() {
  const { orders, products, customers } = useAdmin();
  const navigate = useNavigate();
  const week = sampleDays.slice(-7);
  const before = sampleDays.slice(-14, -7);
  const revenue = sum(week.map((d) => d.revenue));
  const change = Math.round((revenue / sum(before.map((d) => d.revenue)) - 1) * 100);
  const waiting = orders.filter((o) => o.status === 'processing');
  const low = products.filter((p) => !p.archived && bestOffer(p).stock <= 7).sort((a, b) => bestOffer(a).stock - bestOffer(b).stock);

  return (
    <>
      <AdminHead title="Overview" />
      <section className="rounded-tile bg-white p-5 ring-1 ring-g200 md:p-6">
        <div className="mb-5 flex flex-wrap gap-x-12 gap-y-4">
          <div>
            <h2 className="text-[15px] font-normal tracking-normal text-g600">Sales, last 7 days</h2>
            <p className="mt-1 text-[34px] leading-none font-semibold tracking-tight">{formatMoney(revenue)}</p>
            <p className="mt-2 text-sm text-g600">{change >= 0 ? 'Up' : 'Down'} {Math.abs(change)}% on the 7 days before</p>
          </div>
          <div>
            <p className="text-[15px] text-g600">Orders</p>
            <p className="mt-1 text-[34px] leading-none font-semibold tracking-tight">{sum(week.map((d) => d.orders))}</p>
          </div>
        </div>
        <LineChart label="Sales per day over the last 30 days, sample data" data={sampleDays.map((d) => ({ date: d.date, value: d.revenue }))} format={formatMoney} formatTick={(v) => `$${(v / 100).toLocaleString('en-US')}`} />
      </section>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <section>
          <div className="mb-3 flex items-baseline justify-between"><h2 className="text-lg">Waiting to be delivered</h2><Link to="/admin/orders" className="text-[15px] text-g600 hover:text-ink hover:underline">All orders</Link></div>
          <DataTable
            label="Orders waiting to be delivered"
            rows={waiting}
            rowKey={(o) => o.id}
            onOpen={() => navigate('/admin/orders')}
            openLabel={(o) => `Open orders, ${o.id}`}
            empty="No orders are waiting."
            columns={[
              { head: 'Order', cell: (o) => <span className="font-medium">{o.id}</span> },
              { head: 'Customer', cell: (o) => customers.find((c) => c.id === o.customerId)?.name, minor: true },
              { head: 'Status', cell: (o) => <OrderStatusTag status={o.status} /> },
              { head: 'Placed', cell: (o) => formatShortDate(o.placedAt), minor: true },
              { head: 'Total', cell: (o) => formatMoney(orderTotal(o)), align: 'right' },
            ]}
          />
        </section>
        <section>
          <div className="mb-3 flex items-baseline justify-between"><h2 className="text-lg">Low or no stock</h2><Link to="/admin/products" className="text-[15px] text-g600 hover:text-ink hover:underline">All products</Link></div>
          <ul className="divide-y divide-g200 rounded-tile bg-white px-4 ring-1 ring-g200">
            {low.map((p) => (
              <li key={p.slug} className="flex justify-between gap-4 py-3 text-[15px]">
                <span className="min-w-0"><span className="block truncate font-medium">{p.name}</span><span className="text-sm text-g500">{getGame(p.gameSlug)?.name}</span></span>
                <span className={`shrink-0 tabular-nums ${bestOffer(p).stock === 0 ? 'text-bad' : 'text-warn'}`}>{bestOffer(p).stock} left</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
