export default function SkeletonDetail() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <div className="h-4 w-24 animate-pulse rounded bg-neutral-200" />

      <div className="mt-4 rounded-2xl border bg-white p-5 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="h-28 w-28 animate-pulse rounded-2xl bg-neutral-200" />
          <div className="flex-1">
            <div className="h-7 w-40 animate-pulse rounded bg-neutral-200" />
            <div className="mt-3 flex gap-2">
              <div className="h-6 w-16 animate-pulse rounded-full bg-neutral-200" />
              <div className="h-6 w-16 animate-pulse rounded-full bg-neutral-200" />
            </div>
            <div className="mt-3 h-4 w-48 animate-pulse rounded bg-neutral-200" />
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border bg-white p-5 shadow-sm">
        <div className="h-5 w-28 animate-pulse rounded bg-neutral-200" />
        <div className="mt-4 space-y-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i}>
              <div className="flex justify-between">
                <div className="h-4 w-24 animate-pulse rounded bg-neutral-200" />
                <div className="h-4 w-10 animate-pulse rounded bg-neutral-200" />
              </div>
              <div className="mt-1 h-2 w-full animate-pulse rounded bg-neutral-200" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
