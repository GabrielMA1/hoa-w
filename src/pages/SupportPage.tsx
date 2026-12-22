import { BookOpen, PackageOpen, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ContactForm } from '@/components/ContactForm';
import { Faq } from '@/components/Faq';
import { buyingFaq, refundFaq } from '@/data/faq';

const shortcuts = [
  { to: '/account/orders', icon: PackageOpen, title: 'Find an order', text: 'See status and delivery details' },
  { to: '/refunds', icon: BookOpen, title: 'Refunds', text: 'When you can get your money back' },
  { to: '/rules', icon: ShieldCheck, title: 'What we list', text: 'And what publishers don’t allow' },
];

export default function SupportPage() {
  return (
    <div className="wrap pt-8 pb-20 md:pt-12 md:pb-28">
      <h1 className="text-[32px] leading-tight md:text-[44px]">How can we help?</h1>
      <ul className="mt-8 grid border-y border-g200 md:grid-cols-3 md:divide-x md:divide-g200">
        {shortcuts.map(({ to, icon: Icon, title, text }) => (
          <li key={to} className="border-g200 max-md:border-b max-md:last:border-b-0">
            <Link to={to} className="group flex items-start gap-4 py-5 md:px-6 md:py-7">
              <Icon size={22} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
              <span><span className="block text-lg font-medium group-hover:underline">{title}</span><span className="text-g600">{text}</span></span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-14 grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <section>
          <h2 className="mb-5 text-2xl">Common questions</h2>
          <Faq items={[...buyingFaq, ...refundFaq]} />
        </section>
        <section>
          <h2 className="mb-5 text-2xl">Send a message</h2>
          <ContactForm topics={['An order', 'A product code', 'Coaching booking', 'My account', 'Something else']} />
        </section>
      </div>
    </div>
  );
}
