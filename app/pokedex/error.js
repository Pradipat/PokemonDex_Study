"use client";

export default function ErrorPokedex({ error, reset }) {
    return (
            <main className="mx-auto max-w-5xl px-4 py-8">
                <div className="rounded-2xl border bg-white p-5 shadow-sm">
                    <h1 className="text-lg font-semibold">โหลดข้อมูลไม่สำเร็จ</h1>
                    <p className="mt-2 text-sm text-neutral-600">{error.message}</p>
                    <button
                        onClick={reset}
                        className="mt-4 rounded-lg border px-3 py-2 text-sm hover:bg-neutral-50"
                    >
                        ลองใหม่
                    </button>
                </div>
            </main>
    );
}
