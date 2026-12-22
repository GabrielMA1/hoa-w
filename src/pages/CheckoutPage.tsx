import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, ButtonLink } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { focusFirstError, TextField } from '@/components/Form';
import { Notice } from '@/components/Notices';
import { OrderSummary } from '@/components/OrderSummary';
import { getGame } from '@/data/catalog';
import { formatMoney } from '@/data/format';
import { useCart } from '@/hooks/useCart';

export default function CheckoutPage() {
  const { lines, count } = useCart();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [finished, setFinished] = useState(false);
  const result = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (finished) result.current?.focus();
  }, [finished]);

  if (count === 0) {
    return (
      <div className="wrap pt-12 pb-28">
        <EmptyState heading="h1" title="There’s nothing to check out" action={<ButtonLink to="/browse">Browse products</ButtonLink>}>
          Your cart is empty. Add a product to preview the checkout.
        </EmptyState>
      </div>
    );
  }

  const needsProfile = lines.filter((l) => l.product.specs.some((s) => s.value === 'Added to your profile'));

  return (
    <div className="wrap pt-8 pb-20 md:pt-12 md:pb-28">
      <h1 className="text-[32px] leading-tight md:text-[44px]">Checkout preview</h1>
      <Notice className="mt-6 max-w-3xl">This is a demonstration. No order is created, no payment is taken, and nothing you type is sent or saved.</Notice>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          const ok = /^\S+@\S+\.\S+$/.test(email);
          setError(ok ? '' : 'Enter an email address, such as name@example.com.');
          setFinished(ok);
          focusFirstError(e.currentTarget);
        }}
        className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-16"
      >
        <div className="space-y-12">
          <section>
            <h2 className="text-2xl">Delivery</h2>
            <div className="mt-5 max-w-md space-y-5">
              <TextField
                label="Email for codes and receipts"
                type="email"
                autoComplete="off"
                placeholder="name@example.com"
                value={email}
                error={error}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setFinished(false);
                }}
              />
              {needsProfile.map((l) => (
                <TextField
                  key={l.offer.id}
                  label={`${getGame(l.product.gameSlug)?.name} player name`}
                  hint={`Where ${l.product.name} would be added. We never ask for a password.`}
                  autoComplete="off"
                />
              ))}
            </div>
          </section>
          <section>
            <h2 className="text-2xl">Payment</h2>
            <p className="mt-3 max-w-[56ch] leading-relaxed text-g600">
              Payment methods will appear here once a payment provider is connected. There is no card form in the preview, so please don’t send card details to anyone claiming to be us.
            </p>
          </section>
          {finished && (
            <div ref={result} tabIndex={-1} className="max-w-2xl rounded-[20px] bg-ink p-6 text-white outline-none md:p-8">
              <h2 className="text-2xl">That’s the end of the preview</h2>
              <p className="mt-2 leading-relaxed text-g300">No order was placed and nothing was charged. In the finished store, this is where your confirmation would appear.</p>
              <ButtonLink to="/browse" variant="inverse" className="mt-5">Keep browsing</ButtonLink>
            </div>
          )}
        </div>
        <OrderSummary>
          <ul className="mb-6 space-y-2 border-t border-g200 pt-5 text-[15px]">
            {lines.map((l) => (
              <li key={l.offer.id} className="flex justify-between gap-4">
                <span className="min-w-0">{l.quantity} × {l.product.name}</span>
                <span className="tabular-nums">{formatMoney(l.offer.price * l.quantity)}</span>
              </li>
            ))}
          </ul>
          <Button type="submit" className="w-full">Finish preview</Button>
          <p className="mt-3 text-sm text-g500">
            See the draft <Link to="/terms" className="underline underline-offset-2">terms</Link> and <Link to="/refunds" className="underline underline-offset-2">refund policy</Link>.
          </p>
        </OrderSummary>
      </form>
    </div>
  );
}
