export default function SkeletonCard() {
  return (
    <div className="rounded-2xl border bg-white p-3 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="h-5 w-24 animate-pulse rounded bg-neutral-200" />
        <div className="h-4 w-10 animate-pulse rounded bg-neutral-200" />
      </div>
      <div className="mt-3 h-20 animate-pulse rounded-xl bg-neutral-200" />
      <div className="mt-2 h-4 w-16 animate-pulse rounded bg-neutral-200" />
    </div>
  );
}
