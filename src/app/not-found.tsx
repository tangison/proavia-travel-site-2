import Link from 'next/link';
import { ArrowLeft, ArrowRight, Compass, Phone } from 'lucide-react';
import { PROAVIA_CONTACT } from '../data/proaviaData';
import { BTN } from '../styles/tokens';

export default function NotFoundPage() {
  return (
    <section
      data-page-hero
      className="min-h-[72svh] flex items-center bg-[var(--pa-navy)] text-white px-6 sm:px-10 py-24"
    >
      <div className="max-w-2xl mx-auto text-center space-y-5">
        <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[var(--pa-champagne)]">
          404 · {PROAVIA_CONTACT.companyName}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white">
          Page not found.
        </h1>
        <p className="text-base text-white/80 leading-relaxed">
          That route does not exist or may have moved. Return to the main site, browse Namibia tours, or build a custom itinerary.
        </p>
        <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className={`${BTN.gold} min-h-[46px] px-6 py-3 text-sm`}>
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
          <Link href="/services/tours/" className={`${BTN.ghostDark} min-h-[46px] px-6 py-3 text-sm`}>
            <span>Browse Namibia tours</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link href="/plan/" className={`${BTN.outlineDark} min-h-[46px] px-6 py-3 text-sm`}>
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>Plan your trip</span>
          </Link>
        </div>
        <p className="pt-4 text-xs text-white/70 inline-flex items-center justify-center gap-2">
          <Phone className="w-3.5 h-3.5 text-[var(--pa-champagne)]" aria-hidden="true" />
          <span>Need help? Reach our Namibia operations desk at {PROAVIA_CONTACT.email}</span>
        </p>
      </div>
    </section>
  );
}
