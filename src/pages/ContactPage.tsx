import { Link } from 'react-router-dom';
import { ContactForm } from '@/components/ContactForm';

export default function ContactPage() {
  const link = 'font-medium text-ink underline underline-offset-4 hover:text-accent-deep';
  return (
    <div className="wrap grid gap-12 pt-8 pb-20 md:pt-12 md:pb-28 lg:grid-cols-2 lg:gap-24">
      <div>
        <h1 className="text-[32px] leading-tight md:text-[44px]">Contact</h1>
        <div className="mt-5 max-w-[50ch] space-y-4 text-lg leading-relaxed text-g600">
          <p>For help with an order, start with <Link to="/support" className={link}>support</Link>. Most answers are already there.</p>
          <p>If you represent a publisher and want something changed or removed, choose “Publisher request” so it reaches the right person.</p>
        </div>
      </div>
      <ContactForm topics={['General question', 'Publisher request', 'Press', 'Report a problem with this site']} />
    </div>
  );
}
