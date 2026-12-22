import { Plus } from 'lucide-react';
import type { Question } from '@/data/faq';

export function Faq({ items }: { items: Question[] }) {
  return (
    <div className="divide-y divide-g200 border-y border-g200">
      {items.map((item) => (
        <details key={item.q} className="faq-item group">
          <summary className="flex list-none items-center justify-between gap-6 py-5 text-[17px] font-medium hover:text-accent-deep">
            {item.q}
            <Plus size={20} className="faq-icon shrink-0 text-g500" aria-hidden="true" />
          </summary>
          <p className="max-w-[62ch] pb-6 leading-relaxed text-g600">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
