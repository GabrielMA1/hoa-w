import { useNavigate } from 'react-router-dom';
import { formatMoney } from '@/data/format';
import { useCart } from '@/hooks/useCart';
import { Button } from './Button';
import { CartLines } from './CartLines';
import { EmptyState } from './EmptyState';
import { Sheet } from './Sheet';

export function CartDrawer() {
  const { isOpen, setOpen, count, subtotal } = useCart();
  const navigate = useNavigate();
  const close = () => setOpen(false);
  const go = (to: string) => {
    close();
    navigate(to);
  };

  return (
    <Sheet
      open={isOpen}
      onClose={close}
      title={count ? `Your cart (${count})` : 'Your cart'}
      footer={
        count > 0 && (
          <>
            <div className="flex items-baseline justify-between">
              <span className="text-g600">Subtotal</span>
              <span className="text-xl font-semibold tabular-nums">{formatMoney(subtotal)}</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Button variant="secondary" onClick={() => go('/cart')}>View cart</Button>
              <Button onClick={() => go('/checkout')}>Preview checkout</Button>
            </div>
          </>
        )
      }
    >
      {count > 0 ? (
        <CartLines onNavigate={close} />
      ) : (
        <EmptyState title="Your cart is empty" action={<Button onClick={() => go('/browse')}>Browse products</Button>}>
          Add something and it stays here, even if you close the tab.
        </EmptyState>
      )}
    </Sheet>
  );
}
