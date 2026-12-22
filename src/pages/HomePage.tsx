import { ArrowRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AvailabilityLabel } from '@/components/Availability';
import { ButtonLink } from '@/components/Button';
import { Faq } from '@/components/Faq';
import { Picture } from '@/components/Picture';
import { ProductCard } from '@/components/ProductCard';
import { SearchBox } from '@/components/SearchBox';
import { availability, bestOffer, categories, games, getGame, products, sortProducts } from '@/data/catalog';
import { buyingFaq, rulesFaq } from '@/data/faq';
import { formatMoney, formatShortDate } from '@/data/format';
import { asset } from '@/data/site';
import type { Product } from '@/data/types';
import { useCart } from '@/hooks/useCart';

const openGames = games.filter((g) => g.status === 'open');
const closedGames = games.filter((g) => g.status === 'closed');
const featured = products.filter((p) => p.featured).slice(0, 8);
const recent = sortProducts(products, 'newest').slice(0, 6);
const specimen = products.find((p) => p.slug === 'kestrel-division-coaching-hour') ?? products[0];

function SectionHead({ title, link }: { title: string; link?: { to: string; label: string } }) {
  return (
    <div className="flex items-end justify-between gap-6">
      <h2 className="text-[26px] leading-tight md:text-[34px]">{title}</h2>
      {link && (
        <Link to={link.to} className="group inline-flex shrink-0 items-center gap-1.5 py-2 text-[15px] font-medium hover:text-accent-deep">
          {link.label}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section className="relative bg-[#e2e7f0]">
      <picture>
        <source media="(width >= 64rem)" srcSet={asset('assets/brand/hall-wide.webp')} width={2400} height={1000} />
        <img
          src={asset('assets/brand/hall.webp')}
          alt="A pale hall of arched alcoves holding a gift card, a key and a supply case"
          width={1000}
          height={900}
          fetchPriority="high"
          className="mt-0 h-64 w-full object-cover object-[50%_70%] sm:h-88 lg:absolute lg:inset-0 lg:h-full lg:object-left"
        />
      </picture>
      <div className="wrap relative z-20 flex flex-col justify-center bg-white pt-9 pb-4 lg:min-h-[600px] lg:bg-transparent lg:py-16">
        <div className="lg:w-[41%] lg:min-w-[440px]">
          <h1 className="text-[40px] leading-[1.03] tracking-[-0.04em] sm:text-[54px] xl:text-[66px]">Digital goods for the games you play</h1>
          <p className="mt-5 max-w-[440px] text-lg leading-relaxed text-g600">
            Keys, gift cards, top-ups and in-game items in one marketplace, listed only where the publisher allows it.
          </p>
          <div id="hero-search" className="mt-7 max-w-[440px]">
            <SearchBox size="lg" />
          </div>
          <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[15px] text-g600">
            {categories.slice(0, 3).map((c) => (
              <Link key={c.id} to={`/browse?category=${c.id}`} className="py-1 underline decoration-g300 underline-offset-4 hover:text-ink hover:decoration-ink">
                {c.name}
              </Link>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}

function FeaturedGames() {
  return (
    <section className="wrap pt-14 md:pt-20">
      <SectionHead title="Featured games" link={{ to: '/games', label: 'All games' }} />
      <div className="mt-7 grid auto-rows-[190px] grid-cols-2 gap-3 md:auto-rows-[250px] md:grid-cols-4 md:gap-4">
        {openGames.map((g, i) => (
          <Link
            key={g.slug}
            to={`/games/${g.slug}`}
            className={`group relative overflow-hidden rounded-tile bg-ink text-white ${i === 0 ? 'col-span-2 row-span-2 max-md:row-span-1' : ''}`}
          >
            <Picture src={g.image} alt="" sizes={i === 0 ? '(width >= 48rem) 830px, 100vw' : '(width >= 48rem) 400px, 304px'} className="absolute inset-0 h-full w-full object-cover object-[68%_50%] transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
            <span className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-ink/85 to-transparent" aria-hidden="true" />
            <span className="absolute inset-x-0 bottom-0 block p-4 md:p-5">
              <span className={`block font-semibold tracking-tight ${i === 0 ? 'text-2xl md:text-[32px]' : 'text-lg leading-tight md:text-xl'}`}>{g.name}</span>
              {i === 0 && <span className="mt-1.5 hidden max-w-[36ch] text-white/85 md:block">{g.tagline}</span>}
              <span className="mt-0.5 block text-sm text-white/80 md:mt-1">{g.genre}</span>
            </span>
          </Link>
        ))}
      </div>
      {closedGames.map((g) => (
        <Link key={g.slug} to={`/games/${g.slug}`} className="group mt-4 flex items-center gap-4 rounded-tile bg-g50 p-3 pr-5 transition-colors hover:bg-g100">
          <Picture src={g.image} alt="" sizes="90px" className="h-14 w-20 shrink-0 rounded-lg object-cover" />
          <span className="min-w-0 flex-1 text-[15px] leading-snug">
            <span className="font-medium">Looking for {g.name}?</span>{' '}
            <span className="text-g600">{g.publisher}’s rules don’t allow resale, so there are no listings. See what that means.</span>
          </span>
          <ArrowRight size={18} className="shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      ))}
    </section>
  );
}

function Categories() {
  return (
    <section className="mt-16 overflow-hidden border-b border-g300 bg-g100 pt-14 md:mt-24 md:pt-20">
      <div className="wrap">
        <SectionHead title="Popular categories" />
      </div>
      <ul className="no-scrollbar wrap mt-9 flex snap-x scroll-px-5 gap-4 overflow-x-auto lg:grid lg:grid-cols-6 lg:gap-5">
        {categories.map((c) => (
          <li key={c.id} className="w-40 shrink-0 snap-start sm:w-44 lg:w-auto">
            <Link to={`/browse?category=${c.id}`} className="group block rounded-t-full">
              <span className="block pb-4 text-center">
                <span className="block font-medium">{c.name}</span>
              </span>
              <span className="arch relative block aspect-[3/4] overflow-hidden bg-g200 ring-1 ring-g300/70 ring-inset">
                <Picture src={c.image} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function RecentRow({ product }: { product: Product }) {
  const { add, setOpen } = useCart();
  const offer = bestOffer(product);
  return (
    <li className="relative flex items-center gap-4 border-t border-g200 py-4">
      <Picture src={product.images[0]?.src ?? ''} alt="" className="h-16 w-16 shrink-0 rounded-control object-cover" />
      <div className="min-w-0 flex-1">
        <Link to={`/product/${product.slug}`} className="line-clamp-2 leading-snug font-medium after:absolute after:inset-0 hover:underline">{product.name}</Link>
        <p className="truncate text-sm text-g500">
          {getGame(product.gameSlug)?.name}<span className="max-sm:hidden">, added {formatShortDate(product.addedAt)}</span>
        </p>
      </div>
      <p className="font-semibold tabular-nums">{formatMoney(offer.price)}</p>
      <button
        type="button"
        aria-label={`Add ${product.name} to cart`}
        onClick={() => {
          add(product, offer);
          setOpen(true);
        }}
        className="relative z-10 flex h-11 w-11 items-center justify-center rounded-control ring-1 ring-g300 transition-colors ring-inset hover:bg-ink hover:text-white hover:ring-ink"
      >
        <Plus size={19} />
      </button>
    </li>
  );
}

const promises = [
  { title: 'Permission first', text: 'A game opens for listings after its publisher’s terms are checked. If they say no, the page says so.' },
  { title: 'The seller is named', text: 'Each listing shows who sells it, so you know who is responsible for your order.' },
  { title: 'Your login stays yours', text: 'Nothing here needs your game password, including top-ups and coaching.' },
];

function WhyUs() {
  if (!specimen) return null;
  const rows: [string, string][] = [
    ['Sold by', 'HallOfAccs'],
    ...specimen.specs.map((s): [string, string] => [s.label, s.value]),
    ['Refunds', 'Set out in the refund policy'],
  ];
  return (
    <section className="mt-20 bg-ink text-white md:mt-28">
      <div className="wrap grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-24 lg:py-24">
        <div>
          <h2 className="max-w-[15ch] text-[32px] leading-[1.08] md:text-[46px]">Know what you’re buying before you pay</h2>
          <dl className="mt-10 space-y-7">
            {promises.map((p) => (
              <div key={p.title} className="max-w-[52ch]">
                <dt className="text-lg font-medium">{p.title}</dt>
                <dd className="mt-1 leading-relaxed text-g300">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mx-auto w-full max-w-md overflow-hidden rounded-[20px] bg-white text-ink">
          <div className="flex items-center gap-4 p-5">
            <Picture src={specimen.images[0]?.src ?? ''} alt="" className="h-20 w-20 rounded-control object-cover" />
            <div className="min-w-0">
              <p className="text-sm text-g500">Sample listing, {getGame(specimen.gameSlug)?.name}</p>
              <p className="mt-0.5 text-lg leading-snug font-semibold">{specimen.name}</p>
            </div>
          </div>
          <dl className="px-5">
            {rows.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 border-t border-g200 py-3 text-[15px]">
                <dt className="text-g500">{k}</dt>
                <dd className="text-right font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex items-center justify-between gap-4 border-t border-g200 bg-g50 p-5">
            <div>
              <p className="text-2xl font-semibold tabular-nums">{formatMoney(bestOffer(specimen).price)}</p>
              <AvailabilityLabel value={availability(specimen)} className="mt-0.5" />
            </div>
            <ButtonLink to={`/product/${specimen.slug}`}>Open listing</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

const steps = [
  { title: 'Find it', text: 'Search by game or browse by type.' },
  { title: 'Check it', text: 'Read the region, platform and delivery details.' },
  { title: 'Pay', text: 'One checkout for your whole cart. Opens at launch.' },
  { title: 'Receive it', text: 'By email, on your profile, or at a time you book.' },
];

function HowItWorks() {
  return (
    <section className="wrap pt-20 md:pt-28">
      <SectionHead title="How the marketplace works" />
      <ol className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-4 border-t-2 border-ink pt-5 lg:block">
            <span className="text-[40px] leading-none font-semibold tracking-tight text-accent tabular-nums lg:block">{i + 1}</span>
            <div className="lg:mt-6">
              <h3 className="text-xl">{s.title}</h3>
              <p className="mt-1.5 leading-relaxed text-g600">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function HomePage() {
  const homeFaq = [...buyingFaq.slice(0, 3), ...rulesFaq.slice(0, 3)];
  return (
    <>
      <Hero />
      <FeaturedGames />
      <Categories />
      <section className="wrap pt-16 md:pt-24">
        <SectionHead title="Featured products" link={{ to: '/browse', label: 'See all' }} />
        <div className="mt-7 grid grid-cols-2 gap-x-3.5 gap-y-9 md:gap-x-5 lg:grid-cols-4 lg:gap-y-11">
          {featured.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>
      <section className="wrap pt-16 md:pt-24">
        <SectionHead title="Recently added" link={{ to: '/browse?sort=newest', label: 'Newest first' }} />
        <ul className="mt-6 border-b border-g200 lg:grid lg:grid-cols-2 lg:gap-x-12">
          {recent.map((p) => <RecentRow key={p.slug} product={p} />)}
        </ul>
      </section>
      <WhyUs />
      <HowItWorks />
      <section className="wrap grid gap-8 pt-20 pb-20 md:pt-28 md:pb-28 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
        <div>
          <h2 className="text-[26px] leading-tight md:text-[34px]">Questions people ask first</h2>
          <p className="mt-3 text-g600">
            More answers are on the <Link to="/faq" className="font-medium text-ink underline underline-offset-4 hover:text-accent-deep">questions page</Link>.
          </p>
        </div>
        <Faq items={homeFaq} />
      </section>
    </>
  );
}
