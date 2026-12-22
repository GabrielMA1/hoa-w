import { Link } from 'react-router-dom';
import { Picture } from '@/components/Picture';
import { games, products } from '@/data/catalog';
import { plural } from '@/data/format';

export default function GamesPage() {
  return (
    <div className="wrap pt-8 pb-20 md:pt-12 md:pb-28">
      <h1 className="text-[32px] leading-tight md:text-[44px]">Games</h1>
      <p className="mt-3 max-w-[58ch] text-lg leading-relaxed text-g600">
        Pick a game to see what you can buy for it. Sample titles stand in until real listings are ready.
      </p>
      <ul className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {games.map((g) => {
          const count = products.filter((p) => p.gameSlug === g.slug).length;
          return (
            <li key={g.slug}>
              <Link to={`/games/${g.slug}`} className="group block">
                <span className="block overflow-hidden rounded-tile bg-g100">
                  <Picture src={g.image} alt="" sizes="(width >= 64rem) 410px, (width >= 40rem) 50vw, 100vw" className="aspect-[8/5] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
                </span>
                <span className="mt-3.5 flex items-baseline justify-between gap-4">
                  <span className="text-xl font-semibold tracking-tight">{g.name}</span>
                  <span className="shrink-0 text-sm text-g500">{g.status === 'open' ? plural(count, 'product') : 'No listings'}</span>
                </span>
                <span className="mt-0.5 block text-g600">{g.sample ? `${g.genre}, sample title` : `${g.genre} by ${g.publisher}`}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
