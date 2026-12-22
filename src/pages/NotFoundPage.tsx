import { ButtonLink } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { useNotFoundMeta } from '@/hooks/useRouteEffects';

interface Props {
  title?: string;
  text?: string;
}

export function NotFoundPage({ title = 'There’s nothing at this address', text = 'The page may have moved, or the link has a typo. Search above, or start from the marketplace.' }: Props) {
  useNotFoundMeta();
  return (
    <div className="wrap flex min-h-[60vh] items-center justify-center">
      <EmptyState
        heading="h1"
        title={title}
        action={
          <div className="flex flex-wrap justify-center gap-2.5">
            <ButtonLink to="/browse">Browse the marketplace</ButtonLink>
            <ButtonLink to="/" variant="secondary">Go home</ButtonLink>
          </div>
        }
      >
        {text}
      </EmptyState>
    </div>
  );
}
