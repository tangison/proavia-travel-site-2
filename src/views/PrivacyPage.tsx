'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { MEDIA, PROAVIA_CONTACT } from '../data/proaviaData';
import { BTN } from '../styles/tokens';

const PRIVACY_SECTIONS = [
  {
    title: 'Enquiries and personal details',
    body: 'Your name, contact details, arrival dates, and travel preferences submitted through this site are used strictly to prepare quotations, check availability, and coordinate travel arrangements. Do not submit passport scans, payment card numbers, or financial documents in initial website forms.',
  },
  {
    title: 'External communication channels',
    body: 'When you continue your enquiry on WhatsApp or by email at bookings@proaviainc.com, those platforms apply their own privacy rules alongside ProAvia confidentiality rules.',
  },
  {
    title: 'Booking and payment terms',
    body: 'Displayed tour starting rates are estimates in US dollars. An online enquiry is not a confirmed booking, and no payment is processed upfront. Proavia Tour Car Hire and Transfers CC, registered with the Namibia Tourism Board, confirms availability, inclusions, deposit rules, and cancellation terms in writing before any payment.',
  },
  {
    title: 'Visa and entry guidance',
    body: 'Where ProAvia supplies entry checklists or confirmed itinerary letters for visa applications, immigration authorities make all approval decisions.',
  },
  {
    title: 'Privacy contact',
    body: `Questions regarding your enquiry data or written booking terms may go to ${PROAVIA_CONTACT.email} or ${PROAVIA_CONTACT.streetAddress}.`,
  },
];

export function PrivacyPage() {
  return (
    <div className="bg-[var(--pa-paper)] text-[var(--pa-ink)]">
      <section
        data-page-hero
        className="relative min-h-[48svh] flex items-end bg-[var(--pa-obsidian)] text-white overflow-hidden"
      >
        <Image
          src={MEDIA.skeletonCoast}
          alt="Scenic Skeleton Coast shoreline in Namibia"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[var(--pa-navy-deep)] via-[var(--pa-navy)]/65 to-[var(--pa-navy)]/40"
        />

        <div className="relative z-10 w-full max-w-[1100px] mx-auto px-6 sm:px-10 lg:pl-[248px] lg:pr-12 xl:pl-60 py-14">
          <p className="text-xs font-semibold tracking-[0.1em] text-[var(--pa-champagne)] mb-2">
            ProAvia · Namibia
          </p>
          <h1 className="font-display text-[clamp(2.2rem,4.4vw,4rem)] leading-[1.04] font-semibold text-white">
            Travel with clarity.
          </h1>
          <p className="mt-3 text-base text-white/85 max-w-xl">
            Privacy and booking information for {PROAVIA_CONTACT.legalName}.
          </p>
        </div>
      </section>

      <div className="max-w-[920px] mx-auto px-6 sm:px-10 py-16 md:py-20 space-y-8">
        <Link
          href="/"
          className={`${BTN.outlineNavy} min-h-[44px] px-5 py-2 text-xs`}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return to home</span>
        </Link>

        <div className="divide-y divide-[var(--pa-border)] border-t border-b border-[var(--pa-border)]">
          {PRIVACY_SECTIONS.map((sec) => (
            <section key={sec.title} className="py-6">
              <h2 className="font-display text-2xl font-semibold text-[var(--pa-navy)]">
                {sec.title}
              </h2>
              <p className="mt-2 text-sm md:text-base text-[var(--pa-ink-muted)] leading-relaxed">
                {sec.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
