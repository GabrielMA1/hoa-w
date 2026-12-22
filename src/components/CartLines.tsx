import { Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getGame } from '@/data/catalog';
import { formatMoney } from '@/data/format';
import { useCart } from '@/hooks/useCart';
import { Picture } from './Picture';
import { QuantityStepper } from './QuantityStepper';

export function CartLines({ onNavigate }: { onNavigate?: () => void }) {
  const { lines, setQuantity, remove } = useCart();
  return (
    <ul className="divide-y divide-g200">
      {lines.map(({ product, offer, quantity, max }) => (
        <li key={offer.id} className="flex gap-4 py-5 first:pt-0 last:pb-0">
          <Link to={`/product/${product.slug}`} onClick={onNavigate} className="shrink-0" tabIndex={-1} aria-hidden="true">
            <Picture src={product.images[0]?.src ?? ''} alt="" className="h-22 w-22 rounded-control object-cover" />
          </Link>
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex justify-between gap-3">
              <div className="min-w-0">
                <Link to={`/product/${product.slug}`} onClick={onNavigate} className="font-medium hover:underline">{product.name}</Link>
                <p className="text-sm text-g500">{getGame(product.gameSlug)?.name}</p>
              </div>
              <p className="font-medium tabular-nums">{formatMoney(offer.price * quantity)}</p>
            </div>
            <div className="mt-auto flex items-center justify-between pt-3">
              {max > 1 ? (
                <QuantityStepper value={quantity} max={max} onChange={(n) => setQuantity(offer.id, n)} label={`Quantity of ${product.name}`} />
              ) : (
                <span className="text-sm text-g500">Limit one per order</span>
              )}
              <button type="button" onClick={() => remove(offer.id)} aria-label={`Remove ${product.name}`} className="-mr-2 flex h-11 w-11 items-center justify-center rounded-control text-g500 hover:bg-g100 hover:text-bad">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
