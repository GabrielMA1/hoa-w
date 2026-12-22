import { NavLink, Outlet } from 'react-router-dom';
import { Notice } from '@/components/Notices';

const tabs = [
  { to: '/account', label: 'Overview', end: true },
  { to: '/account/orders', label: 'Orders', end: false },
  { to: '/support', label: 'Support', end: true },
];

export default function AccountLayout() {
  return (
    <div className="wrap pt-6 pb-20 md:pb-28">
      <Notice>You’re looking at a sample account. Nobody is signed in, and the orders are invented.</Notice>
      <nav aria-label="Account" className="mt-6 flex gap-6 border-b border-g200">
        {tabs.map((t) => (
          <NavLink
            key={t.to}
            to={t.to}
            end={t.end}
            className={({ isActive }) => `-mb-px border-b-2 py-3 text-[15px] ${isActive ? 'border-ink font-medium' : 'border-transparent text-g600 hover:text-ink'}`}
          >
            {t.label}
          </NavLink>
        ))}
      </nav>
      <div className="pt-8 md:pt-10"><Outlet /></div>
    </div>
  );
}
