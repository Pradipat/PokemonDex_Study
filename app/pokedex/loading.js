import SkeletonCard from "../components/SkeletonCard";

export default function LoadingPokedex() {
    return (
        <main className="mx-auto max-w-5xl px-4 py-8">
            <div className="mb-6">
                <div className="h-7 w-40 animate-pulse rounded bg-neutral-200" />
                <div className="mt-2 h-4 w-72 animate-pulse rounded bg-neutral-200" />
            </div>

            <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {Array.from({ length: 24 }).map((_, i) => (
                    <SkeletonCard key={i} />
                ))}
            </section>
        </main>
    );
}