import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';

export function ErrorPage() {
  return (
    <div className="wrap flex min-h-[70vh] items-center justify-center">
      <EmptyState heading="h1" title="This page didn’t load" action={<Button onClick={() => window.location.reload()}>Reload the page</Button>}>
        Something went wrong on our side, or your connection dropped. Reloading usually fixes it. Your cart is safe.
      </EmptyState>
    </div>
  );
}
