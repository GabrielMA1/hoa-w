import { Link } from 'react-router-dom';
import { Logo } from './Logo';

const columns = [
  {
    title: 'Marketplace',
    links: [
      ['Browse', '/browse'],
      ['Games', '/games'],
      ['Gift cards', '/browse?category=gift-cards'],
      ['Top-ups', '/browse?category=top-ups'],
    ],
  },
  {
    title: 'Help',
    links: [
      ['Support', '/support'],
      ['Questions', '/faq'],
      ['Refunds', '/refunds'],
      ['Contact', '/contact'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About', '/about'],
      ['Marketplace rules', '/rules'],
      ['Terms', '/terms'],
      ['Privacy', '/privacy'],
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="wrap grid gap-12 py-14 md:grid-cols-[1.4fr_2fr] md:py-16">
        <div>
          <Link to="/" aria-label="HallOfAccs home" className="inline-block py-1"><Logo /></Link>
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-g300">
            Keys, top-ups and items for the games you play, listed only where the publisher allows it.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="text-[15px] font-medium tracking-normal">{c.title}</h2>
              <ul className="mt-2.5">
                {c.links.map(([label, to]) => (
                  <li key={to}>
                    <Link to={to} className="inline-block py-1.5 text-[15px] text-g300 transition-colors hover:text-white">{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="wrap">
        <div className="flex flex-col gap-2 border-t border-white/15 py-6 text-sm text-g300 md:flex-row md:justify-between md:gap-10">
          <p>© 2026 HallOfAccs</p>
          <p className="max-w-[68ch] md:text-right">
            HallOfAccs is independent and not affiliated with or endorsed by any game publisher. Names and trademarks belong to their owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
