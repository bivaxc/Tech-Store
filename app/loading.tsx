export default function Loading() {
  return (
    <main aria-label="Loading TECH STORE" aria-busy="true" className="mx-auto min-h-[60vh] max-w-screen-2xl px-4 py-10 sm:px-8 lg:px-12">
      <div className="mb-8 h-7 w-48 rounded-xl animate-shimmer" />
      <div className="grid gap-4 lg:grid-cols-[1fr_2fr]">
        <div className="hidden rounded-2xl bg-slate-100 p-5 lg:block">
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className="mb-4 h-5 rounded-lg animate-shimmer" />)}
        </div>
        <div className="min-h-64 rounded-2xl animate-shimmer" />
      </div>
      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border border-slate-100 p-3">
            <div className="aspect-square rounded-xl animate-shimmer" />
            <div className="mt-3 h-4 w-4/5 rounded-lg animate-shimmer" />
            <div className="mt-2 h-4 w-2/5 rounded-lg animate-shimmer" />
          </div>
        ))}
      </div>
      <p className="mt-8 text-center text-xs font-medium text-slate-500">Getting the store ready…</p>
    </main>
  );
}
