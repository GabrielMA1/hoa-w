import { useState } from 'react';
import { AdminHead, DataTable, StateTag, TableSearch } from '@/components/AdminKit';
import { Button } from '@/components/Button';
import { OrderStatusTag } from '@/components/OrderStatus';
import { Sheet } from '@/components/Sheet';
import { formatDate, formatMoney } from '@/data/format';
import { orderTotal } from '@/data/sample';
import { useAdmin } from '@/hooks/useAdmin';

export default function CustomersPage() {
  const { customers, orders, save } = useAdmin();
  const [q, setQ] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const rows = customers.filter((c) => `${c.name} ${c.email}`.toLowerCase().includes(q.trim().toLowerCase()));
  const ordersOf = (id: string) => orders.filter((o) => o.customerId === id);
  const spent = (id: string) => ordersOf(id).filter((o) => o.status === 'delivered' || o.status === 'processing').reduce((n, o) => n + orderTotal(o), 0);
  const open = customers.find((c) => c.id === openId);

  return (
    <>
      <AdminHead title="Customers" />
      <div className="mb-4"><TableSearch value={q} onChange={setQ} label="Search customers" /></div>
      <DataTable
        label="Customers"
        rows={rows}
        rowKey={(c) => c.id}
        onOpen={(c) => setOpenId(c.id)}
        openLabel={(c) => `Open ${c.name}`}
        empty="No customers match."
        columns={[
          { head: 'Customer', cell: (c) => <span><span className="block font-medium">{c.name}</span><span className="block text-sm text-g500">{c.email}</span></span> },
          { head: 'Joined', cell: (c) => formatDate(c.joinedAt), minor: true },
          { head: 'Status', cell: (c) => <StateTag on={c.status === 'active'}>{c.status === 'active' ? 'Active' : 'Blocked'}</StateTag> },
          { head: 'Orders', cell: (c) => ordersOf(c.id).length, align: 'right', minor: true },
          { head: 'Spent', cell: (c) => formatMoney(spent(c.id)), align: 'right' },
        ]}
      />
      <Sheet open={open !== undefined} onClose={() => setOpenId(null)} title={open?.name ?? 'Customer'}>
        {open && (
          <>
            <p className="text-g600">{open.email}</p>
            <p className="mt-1 text-sm text-g500">Joined {formatDate(open.joinedAt)}</p>
            <h3 className="mt-7 mb-2">Orders</h3>
            {ordersOf(open.id).length ? (
              <ul className="divide-y divide-g200 border-y border-g200 text-[15px]">
                {ordersOf(open.id).map((o) => (
                  <li key={o.id} className="flex items-center justify-between gap-3 py-3"><span className="font-medium">{o.id}</span><OrderStatusTag status={o.status} /><span className="tabular-nums">{formatMoney(orderTotal(o))}</span></li>
                ))}
              </ul>
            ) : <p className="text-g600">No orders yet.</p>}
            <Button variant="secondary" className="mt-7" onClick={() => save('customers', { ...open, status: open.status === 'active' ? 'blocked' : 'active' }, open.id)}>
              {open.status === 'active' ? 'Block customer' : 'Unblock customer'}
            </Button>
          </>
        )}
      </Sheet>
    </>
  );
}
