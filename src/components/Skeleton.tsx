export function PageSkeleton() {
  return (
    <div className="wrap min-h-[70vh] py-10" role="status" aria-label="Loading">
      <div className="h-9 w-64 animate-pulse rounded-lg bg-g100" />
      <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i}>
            <div className="aspect-square animate-pulse rounded-tile bg-g100" />
            <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-g100" />
          </div>
        ))}
      </div>
    </div>
  );
}
