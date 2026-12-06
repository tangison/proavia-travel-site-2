export default function RouteLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[60svh] flex items-center justify-center bg-[var(--pa-paper)] text-[var(--pa-navy)] px-6 py-24"
    >
      <div className="flex flex-col items-center gap-3 text-center">
        <span
          aria-hidden="true"
          className="w-8 h-8 rounded-full border-2 border-[var(--pa-navy)]/20 border-t-[var(--pa-gold-brand)] animate-spin"
        />
        <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[var(--pa-gold-accessible)]">
          Loading ProAvia
        </span>
      </div>
    </div>
  );
}
