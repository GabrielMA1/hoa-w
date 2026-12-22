import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { availability, bestOffer, getCategory, getGame } from '@/data/catalog';
import { formatMoney } from '@/data/format';
import type { Product } from '@/data/types';
import { useCart } from '@/hooks/useCart';
import { AvailabilityLabel } from './Availability';
import { Picture } from './Picture';
import { SampleTag } from './Notices';

export function ProductCard({ product, showGame = true }: { product: Product; showGame?: boolean }) {
  const { add, setOpen } = useCart();
  const offer = bestOffer(product);
  const stock = availability(product);
  const soldOut = stock === 'out-of-stock';
  const image = product.images[0];
  const game = getGame(product.gameSlug);

  return (
    <article className="group relative flex flex-col">
      <div className="relative overflow-hidden rounded-tile bg-g100">
        <Picture
          src={image?.src ?? ''}
          alt=""
          width={800}
          height={800}
          className={`aspect-square w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035] ${soldOut ? 'opacity-55 grayscale' : ''}`}
        />
        <SampleTag className="absolute top-2.5 left-2.5" />
      </div>
      <div className="mt-3 flex min-w-0 flex-1 flex-col">
        <p className="truncate text-[13px] text-g500">{showGame ? game?.name : getCategory(product.categoryId)?.name}</p>
        <h3 className="mt-0.5 text-[15px] leading-snug font-medium tracking-[-0.01em] sm:text-base">
          <Link to={`/product/${product.slug}`} className="after:absolute after:inset-0 after:rounded-tile focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent">
            {product.name}
          </Link>
        </h3>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2.5">
          <div className="min-w-0">
            <p className="text-[17px] leading-tight font-semibold tabular-nums">{formatMoney(offer.price)}</p>
            <AvailabilityLabel value={stock} className="mt-1" />
          </div>
          {!soldOut && (
            <button
              type="button"
              aria-label={`Add ${product.name}${game ? `, ${game.name},` : ''} to cart`}
              onClick={() => {
                add(product, offer);
                setOpen(true);
              }}
              className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-control bg-white text-ink ring-1 ring-g300 transition-colors ring-inset hover:bg-ink hover:text-white hover:ring-ink"
            >
              <Plus size={19} />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
