import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ButtonLink } from '@/components/Button';
import { Listing } from '@/components/Listing';
import { Notice } from '@/components/Notices';
import { Picture } from '@/components/Picture';
import { categories, getGame, products } from '@/data/catalog';
import type { Game } from '@/data/types';
import { useFilters } from '@/hooks/useFilters';
import { NotFoundPage } from './NotFoundPage';

function CategoryTabs({ game }: { game: Game }) {
  const { filters, update } = useFilters(game.slug);
  const own = categories.filter((c) => products.some((p) => p.gameSlug === game.slug && p.categoryId === c.id));
  const tab = (active: boolean) =>
    `h-11 shrink-0 border-b-2 px-1 text-[15px] whitespace-nowrap transition-colors ${active ? 'border-ink font-medium' : 'border-transparent text-g600 hover:text-ink'}`;
  const only = filters.categories.length === 1 ? filters.categories[0] : undefined;
  return (
    <div className="no-scrollbar mb-8 flex gap-6 overflow-x-auto border-b border-g200" role="group" aria-label="Categories for this game">
      <button type="button" className={tab(filters.categories.length === 0)} aria-pressed={filters.categories.length === 0} onClick={() => update({ categories: [] })}>
        Everything
      </button>
      {own.map((c) => (
        <button key={c.id} type="button" className={tab(only === c.id)} aria-pressed={only === c.id} onClick={() => update({ categories: [c.id] })}>
          {c.name}
        </button>
      ))}
    </div>
  );
}

export default function GamePage() {
  const { slug = '' } = useParams();
  const game = getGame(slug);
  if (!game) return <NotFoundPage title="We don’t have that game" text="The link may be out of date. All the games we cover are in the marketplace." />;

  return (
    <>
      <div className="relative bg-ink text-white">
        <Picture src={game.image} alt="" eager sizes="(width >= 48rem) 100vw, 850px" className="absolute inset-0 h-full w-full object-cover object-[50%_60%]" />
        <span className="absolute inset-0 bg-linear-to-t from-ink via-ink/65 to-ink/20 md:bg-linear-to-r md:from-ink/90 md:via-ink/50 md:to-transparent" aria-hidden="true" />
        <div className="wrap relative flex min-h-[380px] flex-col justify-end py-9 md:min-h-[440px] md:py-12">
          <p className="text-white/85">{game.sample ? `${game.genre}, sample title` : `${game.genre} by ${game.publisher}`}</p>
          <h1 className="mt-1 text-[42px] leading-none tracking-[-0.035em] md:text-[72px]">{game.name}</h1>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-white/90">{game.description}</p>
        </div>
      </div>
      <div className="wrap pt-6 pb-20 md:pb-28">
        <Breadcrumbs items={[{ label: 'Games', to: '/games' }, { label: game.name }]} />
        {game.status === 'open' ? (
          <div className="mt-6">
            <CategoryTabs game={game} />
            <Listing key={game.slug} game={game.slug} />
          </div>
        ) : (
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
            <div>
              <h2 className="text-[26px] md:text-[34px]">Why there is nothing to buy here</h2>
              <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-g600">{game.notice}</p>
              <p className="mt-4 max-w-[60ch] leading-relaxed text-g600">
                Buying from other sites puts your account at risk, because {game.publisher} can ban accounts and remove items that were sold outside the game.
                Purchase currency and items inside the game itself.
              </p>
              <div className="mt-7 flex flex-wrap gap-2.5">
                <ButtonLink to="/games">See other games</ButtonLink>
                <ButtonLink to="/rules" variant="secondary">Read the marketplace rules</ButtonLink>
              </div>
            </div>
            <Notice className="self-start">
              HallOfAccs is not affiliated with, endorsed by or partnered with {game.publisher}. The picture above is our own illustration, not game artwork.{' '}
              <Link to="/about" className="font-medium underline underline-offset-4">About HallOfAccs</Link>
            </Notice>
          </div>
        )}
      </div>
    </>
  );
}
