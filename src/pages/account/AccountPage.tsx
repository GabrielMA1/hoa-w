import { Link } from 'react-router-dom';
import { ButtonLink } from '@/components/Button';
import { OrderList } from '@/components/OrderList';
import { formatDate } from '@/data/format';
import { sampleCustomers, sampleOrders } from '@/data/sample';

export default function AccountPage() {
  const customer = sampleCustomers[0];
  if (!customer) return null;
  const orders = sampleOrders.filter((o) => o.customerId === customer.id);
  const open = orders.find((o) => o.status === 'processing');
  return (
    <div className="grid gap-12 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
      <div className="min-w-0">
        <h1 className="text-[32px] leading-tight md:text-[40px]">Hello, {customer.name.split(' ')[0]}</h1>
        {open && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-5 rounded-[20px] bg-ink p-6 text-white md:p-7">
            <div>
              <p className="text-xl font-semibold">{open.lines[0]?.name}</p>
              <p className="mt-1 text-g300">Your coach will send times within a day.</p>
            </div>
            <ButtonLink to={`/account/orders/${open.id}`} variant="inverse">View order</ButtonLink>
          </div>
        )}
        <div className="mt-10 mb-4 flex items-end justify-between">
          <h2 className="text-2xl">Recent orders</h2>
          <Link to="/account/orders" className="py-1 text-[15px] font-medium hover:text-accent-deep">All orders</Link>
        </div>
        <OrderList orders={orders.slice(0, 3)} />
      </div>
      <aside className="self-start rounded-[20px] bg-g50 p-6">
        <h2 className="text-xl">Your details</h2>
        <dl className="mt-4 space-y-4 text-[15px]">
          {[['Name', customer.name], ['Email', customer.email], ['Member since', formatDate(customer.joinedAt)]].map(([k, v]) => (
            <div key={k}><dt className="text-g500">{k}</dt><dd className="mt-0.5 font-medium">{v}</dd></div>
          ))}
        </dl>
        <p className="mt-6 border-t border-g200 pt-5 text-sm leading-relaxed text-g600">Editing details and signing out will work once accounts are connected.</p>
      </aside>
    </div>
  );
}
