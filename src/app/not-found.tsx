import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BTN } from '../styles/tokens';

export default function NotFoundPage() {
  return (
    <section
      data-page-hero
      className="min-h-[72svh] flex items-center bg-[var(--pa-navy)] text-white px-6 sm:px-10 py-24"
    >
      <div className="max-w-2xl mx-auto text-center space-y-5">
        <p className="text-xs font-semibold tracking-[0.1em] text-[var(--pa-champagne)]">
          ProAvia Travel &amp; Tours
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white">
          Page not found.
        </h1>
        <p className="text-base text-white/80 leading-relaxed">
          That route does not exist. Return to the main site or browse all guided Namibia tours.
        </p>
        <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className={`${BTN.gold} min-h-[46px] px-6 py-3 text-sm`}>
            <ArrowLeft className="w-4 h-4" />
            <span>Back to home</span>
          </Link>
          <Link href="/services/tours/" className={`${BTN.ghostDark} min-h-[46px] px-6 py-3 text-sm`}>
            <span>Browse Namibia tours</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
