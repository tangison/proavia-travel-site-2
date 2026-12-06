'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { MEDIA } from '../data/proaviaData';
import { TripPlannerSection } from '../components/TripPlannerSection';
import { BTN } from '../styles/tokens';

interface PlanPageProps {
  onSendPlanToQuote: (summaryText: string) => void;
}

export function PlanPage({ onSendPlanToQuote }: PlanPageProps) {
  return (
    <div className="bg-[var(--pa-sand)] text-[var(--pa-ink)]">
      <section
        data-page-hero
        className="relative min-h-[54svh] flex items-end bg-[var(--pa-obsidian)] text-white overflow-hidden"
      >
        <Image
          src={MEDIA.spitzkoppeArch}
          alt="Traveller standing under the red granite arch at Spitzkoppe, Namibia"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[var(--pa-navy-deep)]/92 via-[var(--pa-navy)]/50 to-[var(--pa-navy)]/30"
        />

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 sm:px-10 lg:pl-[248px] lg:pr-12 xl:pl-60 py-14 md:py-18">
          <p className="text-xs font-semibold tracking-[0.1em] text-[var(--pa-champagne)] mb-3">
            ProAvia · Namibia itinerary builder
          </p>
          <h1 className="font-display text-[clamp(2.4rem,4.8vw,4.5rem)] leading-[1.03] font-semibold text-white text-balance max-w-3xl">
            Build your Namibian journey around your pace.
          </h1>
          <p className="mt-4 text-base md:text-lg text-white/85 max-w-2xl leading-relaxed">
            Combine desert and marine tours with unbranded 4x4 car hire, private transfers, and lodge stays, then receive one written quote.
          </p>
          <div className="mt-6">
            <Link
              href="/services/tours/"
              className={`${BTN.outlineDark} min-h-[44px] px-5 py-2 text-xs`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Browse all tours</span>
            </Link>
          </div>
        </div>
      </section>

      <TripPlannerSection onSendPlanToQuote={onSendPlanToQuote} />
    </div>
  );
}
