import { ButtonLink } from '@/components/Button';
import { CartLines } from '@/components/CartLines';
import { EmptyState } from '@/components/EmptyState';
import { OrderSummary } from '@/components/OrderSummary';
import { useCart } from '@/hooks/useCart';

export default function CartPage() {
  const { count, clear } = useCart();
  return (
    <div className="wrap pt-8 pb-20 md:pt-12 md:pb-28">
      <h1 className="text-[32px] leading-tight md:text-[44px]">Your cart</h1>
      {count === 0 ? (
        <EmptyState title="Nothing here yet" action={<ButtonLink to="/browse">Browse products</ButtonLink>}>
          Add something and it stays here, even if you close the tab.
        </EmptyState>
      ) : (
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-16">
          <div>
            <CartLines />
            <button type="button" onClick={clear} className="mt-6 border-t border-transparent py-2 text-[15px] text-g600 underline underline-offset-4 hover:text-bad">
              Empty cart
            </button>
          </div>
          <OrderSummary>
            <ButtonLink to="/checkout" className="w-full">Preview checkout</ButtonLink>
            <p className="mt-3 text-sm text-g500">Payment is switched off. You can walk through the steps without being charged.</p>
          </OrderSummary>
        </div>
      )}
    </div>
  );
}
