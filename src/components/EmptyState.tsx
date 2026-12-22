import type { ReactNode } from 'react';

interface Props {
  title: string;
  children: ReactNode;
  action?: ReactNode;
  /** Use h1 when this is the whole page. */
  heading?: 'h1' | 'h2';
}

/** An unlit doorway: the brand arch with nothing in it. */
export function EmptyState({ title, children, action, heading: Heading = 'h2' }: Props) {
  return (
    <div className="mx-auto flex max-w-sm flex-col items-center py-14 text-center">
      <span className="arch relative mb-6 block h-24 w-[72px] overflow-hidden bg-g100" aria-hidden="true">
        <span className="arch absolute inset-x-2.5 top-2.5 bottom-0 bg-g200" />
        <span className="absolute inset-x-[18px] bottom-0 h-4 rounded-t bg-white" />
      </span>
      <Heading className="text-xl">{title}</Heading>
      <div className="mt-2 text-[15px] leading-relaxed text-g600">{children}</div>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
