import { Menu, ShoppingBag, User } from 'lucide-react';
import { Suspense, useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { CartDrawer } from '@/components/CartDrawer';
import { Footer } from '@/components/Footer';
import { Logo } from '@/components/Logo';
import { SearchBox } from '@/components/SearchBox';
import { Sheet } from '@/components/Sheet';
import { PageSkeleton } from '@/components/Skeleton';
import { categories, games } from '@/data/catalog';
import { useCart } from '@/hooks/useCart';
import { useRouteEffects } from '@/hooks/useRouteEffects';

const nav = [
  { to: '/browse', label: 'Browse' },
  { to: '/games', label: 'Games' },
  { to: '/faq', label: 'How it works' },
  { to: '/support', label: 'Support' },
];

const iconButton = 'relative flex h-11 w-11 items-center justify-center rounded-control hover:bg-g100';

export function SiteLayout() {
  useRouteEffects();
  const { pathname } = useLocation();
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const isHome = pathname === '/';
  const [heroSearch, setHeroSearch] = useState(true);

  // The homepage has its own large search box; the header takes over once that scrolls away.
  useEffect(() => {
    const target = isHome ? document.getElementById('hero-search') : null;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => entry && setHeroSearch(entry.isIntersecting), { rootMargin: '-64px 0px 0px' });
    observer.observe(target);
    return () => {
      observer.disconnect();
      setHeroSearch(true);
    };
  }, [isHome]);

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only z-50 rounded-control bg-ink px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <aside aria-label="Preview notice" className="bg-ink px-5 py-2 text-center text-[13px] text-white">
        Preview store. Listings are samples, checkout is off.
      </aside>
      <header className="sticky top-0 z-30 border-b border-g200 bg-white">
        <div className="wrap flex h-16 items-center gap-1 lg:gap-6">
          <button type="button" className={`${iconButton} -ml-2.5 lg:hidden`} aria-label="Open menu" onClick={() => setMenu(true)}>
            <Menu size={22} />
          </button>
          <Link to="/" aria-label="HallOfAccs home" className="flex h-11 items-center">
            <Logo />
          </Link>
          <nav aria-label="Main" className="ml-2 hidden items-center lg:flex">
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) => `rounded-control px-3 py-2 text-[15px] whitespace-nowrap transition-colors hover:text-ink ${isActive ? 'font-medium text-ink' : 'text-g600'}`}
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto hidden w-full max-w-sm md:block">{(!isHome || !heroSearch) && <SearchBox />}</div>
          <div className="ml-auto flex items-center md:ml-0">
            <Link to="/login" className="hidden h-11 items-center rounded-control px-3 text-[15px] font-medium whitespace-nowrap hover:bg-g100 sm:flex">
              Sign in
            </Link>
            <Link to="/login" aria-label="Sign in" className={`${iconButton} sm:hidden`}>
              <User size={21} />
            </Link>
            <button type="button" className={`${iconButton} -mr-2.5`} aria-label={`Open cart, ${count} ${count === 1 ? 'item' : 'items'}`} onClick={() => setOpen(true)}>
              <ShoppingBag size={21} />
              {count > 0 && (
                <span className="absolute top-1 right-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-accent px-1 text-[11px] leading-none font-semibold text-white tabular-nums">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
        {!isHome && (
          <div className="wrap pb-3 md:hidden">
            <SearchBox />
          </div>
        )}
      </header>

      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Suspense fallback={<PageSkeleton />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />

      <CartDrawer />
      <Sheet open={menu} onClose={() => setMenu(false)} title="Menu" side="left">
        <nav aria-label="Menu" className="flex flex-col" onClick={(e) => (e.target as HTMLElement).closest('a') && setMenu(false)}>
          {[...nav, { to: '/login', label: 'Sign in' }].map((n) => (
            <Link key={n.to} to={n.to} className="py-2.5 text-2xl font-semibold tracking-tight">{n.label}</Link>
          ))}
          <h3 className="mt-7 mb-1 text-sm font-medium tracking-normal text-g500">Categories</h3>
          {categories.map((c) => (
            <Link key={c.id} to={`/browse?category=${c.id}`} className="py-2 text-base">{c.name}</Link>
          ))}
          <h3 className="mt-6 mb-1 text-sm font-medium tracking-normal text-g500">Games</h3>
          {games.map((g) => (
            <Link key={g.slug} to={`/games/${g.slug}`} className="py-2 text-base">{g.name}</Link>
          ))}
        </nav>
      </Sheet>
    </div>
  );
}
