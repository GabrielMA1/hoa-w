import { ChartLine, Gamepad2, LayoutDashboard, Menu, Package, ReceiptText, Shapes, TicketPercent, Users } from 'lucide-react';
import { Suspense, useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { LogoMark } from '@/components/Logo';
import { Sheet } from '@/components/Sheet';
import { AdminProvider } from '@/hooks/useAdmin';
import { useRouteEffects } from '@/hooks/useRouteEffects';

const items = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard },
  { to: '/admin/products', label: 'Products', icon: Package },
  { to: '/admin/orders', label: 'Orders', icon: ReceiptText },
  { to: '/admin/categories', label: 'Categories', icon: Shapes },
  { to: '/admin/games', label: 'Games', icon: Gamepad2 },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/promotions', label: 'Promotions', icon: TicketPercent },
  { to: '/admin/analytics', label: 'Analytics', icon: ChartLine },
];

function Nav({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Admin" className="space-y-0.5">
      {items.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/admin'}
          onClick={onNavigate}
          className={({ isActive }) => `flex h-11 items-center gap-3 rounded-control px-3 text-[15px] ${isActive ? 'bg-ink font-medium text-white' : 'text-g600 hover:bg-g200/60 hover:text-ink'}`}
        >
          <Icon size={18} aria-hidden="true" />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

export default function AdminLayout() {
  useRouteEffects();
  const [menu, setMenu] = useState(false);
  return (
    <AdminProvider>
      <div className="min-h-dvh bg-g50 lg:grid lg:grid-cols-[232px_1fr]">
        <aside className="sticky top-0 hidden h-dvh flex-col border-r border-g200 bg-g100/70 p-4 lg:flex">
          <p className="mb-6 flex items-center gap-2.5 px-3 pt-2 text-[17px] font-semibold tracking-tight">
            <LogoMark className="h-5 w-5" />Admin
          </p>
          <Nav />
          <Link to="/" className="mt-auto rounded-control px-3 py-2.5 text-[15px] text-g600 hover:bg-g200/60 hover:text-ink">Back to the store</Link>
        </aside>
        <div className="min-w-0">
          <header className="sticky top-0 z-20 flex h-14 items-center gap-2 border-b border-g200 bg-white px-3 lg:hidden">
            <button type="button" aria-label="Open admin menu" onClick={() => setMenu(true)} className="flex h-11 w-11 items-center justify-center rounded-control hover:bg-g100"><Menu size={21} /></button>
            <span className="font-semibold">Admin</span>
            <Link to="/" className="ml-auto px-2 py-2 text-[15px] text-g600">Back to the store</Link>
          </header>
          <aside aria-label="Demo notice" className="bg-accent-soft px-5 py-2.5 text-[14px] leading-snug md:px-8">
            <strong className="font-semibold">Demo admin, not secured.</strong> The data is invented. Changes stay in this tab, don’t affect the store, and reset when you reload.
          </aside>
          <main id="main" tabIndex={-1} className="outline-none mx-auto w-full max-w-6xl px-5 pt-7 pb-20 md:px-8 md:pt-9">
            <Suspense fallback={<div className="h-64 animate-pulse rounded-tile bg-g100" role="status" aria-label="Loading" />}>
              <Outlet />
            </Suspense>
          </main>
        </div>
        <Sheet open={menu} onClose={() => setMenu(false)} title="Admin" side="left"><Nav onNavigate={() => setMenu(false)} /></Sheet>
      </div>
    </AdminProvider>
  );
}
