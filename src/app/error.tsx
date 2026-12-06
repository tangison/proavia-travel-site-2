'use client';

import Link from 'next/link';
import { ArrowLeft, Mail, RefreshCw } from 'lucide-react';
import { PROAVIA_CONTACT } from '../data/proaviaData';
import { BTN } from '../styles/tokens';

export default function RouteErrorBoundary({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section
      data-page-hero
      className="min-h-[72svh] flex items-center bg-[var(--pa-navy)] text-white px-6 sm:px-10 py-24"
    >
      <div className="max-w-2xl mx-auto text-center space-y-5">
        <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[var(--pa-champagne)]">
          {PROAVIA_CONTACT.companyName}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white">
          Something interrupted this view.
        </h1>
        <p className="text-base text-white/80 leading-relaxed">
          Please try again or return to the ProAvia homepage. If the issue persists, contact our Walvis Bay travel desk directly.
        </p>
        <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className={`${BTN.gold} min-h-[46px] px-6 py-3 text-sm`}
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>Try again</span>
          </button>
          <Link href="/" className={`${BTN.ghostDark} min-h-[46px] px-6 py-3 text-sm`}>
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
          <a
            href={`mailto:${PROAVIA_CONTACT.email}`}
            className={`${BTN.outlineDark} min-h-[46px] px-6 py-3 text-sm`}
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>{PROAVIA_CONTACT.email}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
