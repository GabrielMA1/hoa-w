import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AvailabilityLabel } from '@/components/Availability';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Button, ButtonLink } from '@/components/Button';
import { Notice } from '@/components/Notices';
import { Picture } from '@/components/Picture';
import { ProductCard } from '@/components/ProductCard';
import { QuantityStepper } from '@/components/QuantityStepper';
import { availability, bestOffer, getCategory, getGame, getProduct, getSeller, products } from '@/data/catalog';
import { formatMoney } from '@/data/format';
import type { Product } from '@/data/types';
import { useCart } from '@/hooks/useCart';
import { NotFoundPage } from './NotFoundPage';

function Gallery({ product }: { product: Product }) {
  const game = getGame(product.gameSlug);
  const images = [...product.images, ...(game ? [{ src: game.image, alt: `Illustration for ${game.name}` }] : [])];
  const [index, setIndex] = useState(0);
  const current = images[index];
  return (
    <div>
      <div className="overflow-hidden rounded-[20px] bg-g100">
        <Picture key={current?.src} src={current?.src ?? ''} alt={current?.alt ?? ''} eager className="aspect-square w-full object-cover sm:aspect-[5/4]" />
      </div>
      <div className="mt-3 flex gap-3" role="group" aria-label="Product images">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            aria-label={`Show image ${i + 1} of ${images.length}`}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={`overflow-hidden rounded-control bg-g100 ring-2 transition-shadow ${i === index ? 'ring-ink' : 'ring-transparent hover:ring-g300'}`}
          >
            <Picture src={img.src} alt="" className="h-18 w-18 object-cover sm:h-20 sm:w-20" />
          </button>
        ))}
      </div>
    </div>
  );
}

function Purchase({ product }: { product: Product }) {
  const { add, setOpen } = useCart();
  const offer = bestOffer(product);
  const stock = availability(product);
  const max = Math.min(product.maxPerOrder, offer.stock);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 2000);
    return () => clearTimeout(t);
  }, [added]);

  return (
    <div className="mt-6">
      <div className="flex items-end justify-between gap-4">
        <p className="text-[34px] leading-none font-semibold tracking-tight tabular-nums">{formatMoney(offer.price)}</p>
        <AvailabilityLabel value={stock} className="text-[15px]" />
      </div>
      {stock === 'out-of-stock' ? (
        <>
          <Button disabled size="lg" className="mt-6 w-full">Out of stock</Button>
          <ButtonLink to={`/browse?category=${product.categoryId}&stock=1`} variant="secondary" className="mt-2.5 w-full">
            See {getCategory(product.categoryId)?.name.toLowerCase()} in stock
          </ButtonLink>
        </>
      ) : (
        <>
          <div className="mt-6 flex gap-2.5">
            {max > 1 && <QuantityStepper value={quantity} max={max} onChange={setQuantity} label="Quantity" />}
            <Button
              className="flex-1"
              onClick={() => {
                add(product, offer, quantity);
                setAdded(true);
                setOpen(true);
              }}
            >
              {added ? 'Added' : 'Add to cart'}
            </Button>
          </div>
          <p className="mt-3 text-sm text-g500">
            {max > 1 ? `Up to ${max} per order. ` : 'One per order. '}Checkout is off during the preview, so nothing will be charged.
          </p>
        </>
      )}
    </div>
  );
}

export default function ProductPage() {
  const { slug = '' } = useParams();
  const product = getProduct(slug);
  if (!product) return <NotFoundPage title="We can’t find that product" text="It may have been removed. Search for it above, or browse what’s here now." />;

  const game = getGame(product.gameSlug);
  const category = getCategory(product.categoryId);
  const seller = getSeller(bestOffer(product).sellerId);
  const others = products.filter((p) => p.slug !== product.slug);
  const related = [
    ...others.filter((p) => p.gameSlug === product.gameSlug),
    ...others.filter((p) => p.gameSlug !== product.gameSlug && p.categoryId === product.categoryId),
  ].slice(0, 4);

  return (
    <div className="wrap pt-6 pb-20 md:pb-28">
      <Breadcrumbs
        items={[
          { label: 'Browse', to: '/browse' },
          { label: game?.name ?? '', to: `/games/${product.gameSlug}` },
          { label: product.name },
        ]}
      />
      <div className="mt-5 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        <Gallery key={product.slug} product={product} />
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Link to={`/games/${product.gameSlug}`} className="inline-block py-1 text-g600 hover:text-ink hover:underline">{game?.name}</Link>
          <h1 className="mt-0.5 text-[32px] leading-[1.1] md:text-[40px]">{product.name}</h1>
          <p className="mt-3 text-lg leading-relaxed text-g600">{product.summary}</p>
          <Purchase key={product.slug} product={product} />
          <dl className="mt-7 border-b border-g200">
            {[
              { label: 'Sold by', value: seller?.name ?? 'Unknown seller' },
              { label: 'Type', value: category?.name ?? '' },
              ...product.specs,
            ].map((s) => (
              <div key={s.label} className="flex justify-between gap-6 border-t border-g200 py-3 text-[15px]">
                <dt className="text-g500">{s.label}</dt>
                <dd className="text-right font-medium">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="mt-14 grid gap-10 border-t border-g200 pt-12 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        <section>
          <h2 className="text-2xl">About this product</h2>
          <div className="mt-4 max-w-[64ch] space-y-4 text-[17px] leading-relaxed text-g600">
            {product.description.map((d) => <p key={d}>{d}</p>)}
          </div>
        </section>
        <Notice className="self-start">
          This is a sample listing for a made-up game. It shows how a product page works and can’t be bought.
        </Notice>
      </div>
      {related.length > 0 && (
        <section className="mt-16 md:mt-20">
          <h2 className="text-[26px]">You may also like</h2>
          <div className="mt-6 grid grid-cols-2 gap-x-3.5 gap-y-9 md:gap-x-5 lg:grid-cols-4">
            {related.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
