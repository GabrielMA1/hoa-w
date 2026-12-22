import { Info } from 'lucide-react';
import type { ReactNode } from 'react';

export function SampleTag({ className = '' }: { className?: string }) {
  return <span className={`rounded-md bg-white/90 px-2 py-0.5 text-xs font-medium text-g600 ${className}`}>Sample</span>;
}

export function Notice({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex gap-3 rounded-tile bg-accent-soft px-4 py-3.5 text-[15px] leading-relaxed ${className}`}>
      <Info size={18} className="mt-[3px] shrink-0 text-accent-deep" aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}
