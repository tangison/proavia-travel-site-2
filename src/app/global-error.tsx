'use client';

export default function GlobalErrorBoundary({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex items-center justify-center bg-[#071b2b] text-[#f7f4ed] px-6 py-16 font-sans antialiased">
        <div className="max-w-lg text-center space-y-5">
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#e6c486]">
            ProAvia Travel &amp; Tours
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-white">
            We could not load this page right now.
          </h1>
          <p className="text-sm sm:text-base text-white/80 leading-relaxed">
            Try again or reach our Walvis Bay travel desk directly at bookings@proaviainc.com or WhatsApp +264 81 810 9185.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-[#b58d3d] hover:bg-[#c6a051] text-[#071b2b] text-sm font-semibold transition-colors"
            >
              Try again
            </button>
            <a
              href="/"
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full border border-white/25 hover:bg-white/10 text-white text-sm font-semibold transition-colors"
            >
              Return home
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
