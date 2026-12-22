import { Link } from 'react-router-dom';
import { Faq } from '@/components/Faq';
import { buyingFaq, refundFaq, rulesFaq } from '@/data/faq';

const groups = [
  { id: 'buying', title: 'Buying and delivery', items: buyingFaq },
  { id: 'rules', title: 'What we list', items: rulesFaq },
  { id: 'refunds', title: 'Refunds and your cart', items: refundFaq },
];

export default function FaqPage() {
  return (
    <div className="wrap pt-8 pb-20 md:pt-12 md:pb-28">
      <h1 className="text-[32px] leading-tight md:text-[44px]">How it works</h1>
      <p className="mt-3 max-w-[58ch] text-lg leading-relaxed text-g600">
        Search for a game, check the details on the listing, pay once for everything in your cart, and receive it the way the listing says.
      </p>
      <div className="mt-12 space-y-14">
        {groups.map((g) => (
          <section key={g.id} id={g.id} className="grid scroll-mt-28 gap-5 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <h2 className="text-2xl">{g.title}</h2>
            <Faq items={g.items} />
          </section>
        ))}
      </div>
      <p className="mt-14 text-lg text-g600">
        Still stuck? <Link to="/support" className="font-medium text-ink underline underline-offset-4 hover:text-accent-deep">Go to support</Link>.
      </p>
    </div>
  );
}
