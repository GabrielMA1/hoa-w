import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ButtonLink } from '@/components/Button';
import { OrderStatusTag } from '@/components/OrderStatus';
import { Picture } from '@/components/Picture';
import { getGame, getProduct } from '@/data/catalog';
import { formatDate, formatMoney } from '@/data/format';
import { orderTotal, sampleCustomers, sampleOrders } from '@/data/sample';
import { NotFoundPage } from '../NotFoundPage';

export default function OrderPage() {
  const { id } = useParams();
  const order = sampleOrders.find((o) => o.id === id && o.customerId === sampleCustomers[0]?.id);
  if (!order) return <NotFoundPage title="We can’t find that order" text="Check the order number, or go back to your orders." />;
  return (
    <>
      <Breadcrumbs items={[{ label: 'Orders', to: '/account/orders' }, { label: order.id }]} />
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <h1 className="text-[32px] leading-tight md:text-[40px]">Order {order.id}</h1>
        <OrderStatusTag status={order.status} />
      </div>
      <div className="mt-8 grid gap-12 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
        <div className="min-w-0">
          <ul className="divide-y divide-g200 border-y border-g200">
            {order.lines.map((l) => {
              const p = getProduct(l.productSlug);
              return (
                <li key={l.productSlug} className="flex items-center gap-4 py-4">
                  <Picture src={p?.images[0]?.src ?? ''} alt="" className="h-18 w-18 rounded-control object-cover" />
                  <div className="min-w-0 flex-1">
                    <Link to={`/product/${l.productSlug}`} className="font-medium hover:underline">{l.name}</Link>
                    <p className="text-sm text-g500">{p && getGame(p.gameSlug)?.name}, quantity {l.quantity}</p>
                  </div>
                  <p className="font-medium tabular-nums">{formatMoney(l.unitPrice * l.quantity)}</p>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 flex justify-between text-lg font-semibold"><span>Total</span><span className="tabular-nums">{formatMoney(orderTotal(order))}</span></p>
        </div>
        <aside>
          <h2 className="text-xl">Progress</h2>
          <ol className="mt-5">
            {order.events.map((e, i) => (
              <li key={e.label} className="relative flex gap-4 pb-6 last:pb-0">
                {i < order.events.length - 1 && <span className="absolute top-3 bottom-[-4px] left-[5px] w-0.5 bg-g200" aria-hidden="true" />}
                <span className="relative mt-1.5 h-3 w-3 shrink-0 rounded-full bg-ink" aria-hidden="true" />
                <span><span className="block font-medium">{e.label}</span><span className="text-sm text-g500">{formatDate(e.at)}</span></span>
              </li>
            ))}
          </ol>
          <ButtonLink to="/support" variant="secondary" className="mt-8 w-full">Get help with this order</ButtonLink>
        </aside>
      </div>
    </>
  );
}
