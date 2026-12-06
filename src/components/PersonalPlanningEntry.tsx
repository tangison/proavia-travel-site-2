'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MEDIA, PROAVIA_CONTACT } from '../data/proaviaData';
import { BTN } from '../styles/tokens';

export function PersonalPlanningEntry() {
  return (
    <section
      id="personal-planning"
      aria-label="Personal travel planning"
      className="bg-[var(--pa-obsidian)] text-white grid grid-cols-1 lg:grid-cols-2 items-stretch min-h-[440px]"
    >
      <div className="p-4 sm:p-6 lg:p-8 flex">
        <div className="relative w-full min-h-[300px] lg:min-h-full overflow-hidden rounded-2xl md:rounded-[28px] bg-[var(--pa-navy-deep)]">
          <Image
            src={MEDIA.spitzkoppeArch}
            alt="Traveller beneath the rock arch at Spitzkoppe, Namibia"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[50%_48%]"
          />
        </div>
      </div>

      <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center items-start">
        <small className="text-xs font-semibold tracking-[0.14em] text-[var(--pa-champagne)]">
          Custom itineraries
        </small>
        <h2 className="mt-3 font-display text-[clamp(2.25rem,4.2vw,4rem)] leading-[1.03] font-semibold text-white text-balance">
          Your trip. Your pace.
        </h2>
        <p className="mt-4 text-sm md:text-base text-white/85 max-w-lg leading-relaxed">
          Plan a coastal weekend or a multi-day Namibian safari built around your schedule.
        </p>

        <p className="mt-5 text-xs font-medium text-[var(--pa-champagne)] flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span>Experiences</span>
          <span aria-hidden="true">·</span>
          <span>Transport</span>
          <span aria-hidden="true">·</span>
          <span>Accommodation</span>
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <Link
            href="/plan/"
            className={`${BTN.gold} min-h-[48px] px-6 py-3 text-sm`}
          >
            <span>Build my custom itinerary</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <a
            href={`${PROAVIA_CONTACT.whatsappHref}?text=${encodeURIComponent(
              'Hello ProAvia, I would like help planning my Namibia trip.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`${BTN.ghostDark} min-h-[48px] px-6 py-3 text-sm`}
          >
            Talk to our team
          </a>
        </div>
      </div>
    </section>
  );
}
