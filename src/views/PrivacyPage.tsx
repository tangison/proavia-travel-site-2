'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Mail, Phone } from 'lucide-react';
import { MEDIA, PROAVIA_CONTACT } from '../data/proaviaData';
import { BTN } from '../styles/tokens';

const PRIVACY_SECTIONS = [
  {
    title: '1. Information we collect',
    body: `When you request a quote, use the trip planner, or message our travel desk, ${PROAVIA_CONTACT.companyName} (${PROAVIA_CONTACT.legalName}) collects only the contact and itinerary information you voluntarily share: your full name, email address, optional phone or WhatsApp number, preferred arrival dates, traveller or staff count, pickup airport or airstrip anywhere in Namibia (such as WDH, WVB, OND, MPA, ERS, or lodge airstrips), and trip notes. Please do not enter payment card numbers, bank PINs, or passport scans into initial website forms.`,
  },
  {
    title: '2. How we use your personal details',
    body: 'We use your enquiry details strictly to verify live tour, vehicle, transfer, and lodge availability; prepare itemised written quotations; coordinate confirmed ground logistics across Namibia; and respond to your direct follow-up questions. We do not sell, rent, or trade traveller contact details to marketing brokers.',
  },
  {
    title: '3. Third-party service providers and partners',
    body: `To deliver your requested itinerary or dispatch your enquiry, relevant trip details may be shared only as needed with vetted Namibian lodges, conservancy permit authorities, domestic aviation desks, and the direct messaging channels you choose to launch (WhatsApp via Meta Platforms, or email via ${PROAVIA_CONTACT.email}). Hosting and edge delivery operate on Vercel with SSL/TLS encryption.`,
  },
  {
    title: '4. Data retention',
    body: 'Enquiry correspondence and confirmed booking records are retained only for as long as necessary to manage your travel itinerary, resolve post-trip queries, and meet statutory Namibian tourism, tax, and accounting recordkeeping obligations. Unconfirmed enquiry drafts are periodically purged when no longer active.',
  },
  {
    title: '5. Your privacy rights (access, correction, deletion)',
    body: `You may request a copy of the personal contact or booking details we hold about you, ask us to correct inaccurate information, withdraw optional communication consent, or request deletion of enquiry records where no active statutory retention duty applies. Email ${PROAVIA_CONTACT.email} or call ${PROAVIA_CONTACT.phoneDisplay} with your reference code.`,
  },
  {
    title: '6. Booking clarity and privacy contact',
    body: `Online forms prepare enquiries and quotations only—no payment is processed automatically on this site. For any privacy or data protection query, contact ${PROAVIA_CONTACT.legalName} at ${PROAVIA_CONTACT.email} or ${PROAVIA_CONTACT.streetAddress}.`,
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
        <div className="relative z-10 w-full max-w-[1100px] mx-auto px-6 sm:px-10 pt-24 pb-14">
          <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[var(--pa-champagne)] mb-2">
            Legal &amp; Compliance · {PROAVIA_CONTACT.companyName}
          </p>
          <h1 className="font-display text-[clamp(2.2rem,4.4vw,4rem)] leading-[1.04] font-semibold text-white">
            Privacy Policy.
          </h1>
          <p className="mt-3 text-base text-white/85 max-w-2xl">
            How {PROAVIA_CONTACT.legalName} handles enquiry details, third-party travel coordination, retention, and your data rights.
          </p>
        </div>
      </section>

      <div className="max-w-[920px] mx-auto px-6 sm:px-10 py-16 md:py-20 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className={`${BTN.outlineNavy} min-h-[44px] px-5 py-2 text-xs`}>
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Return to home</span>
          </Link>
          <div className="flex flex-wrap gap-3 text-xs font-semibold text-[var(--pa-navy)]">
            <Link href="/terms/" className="hover:text-[var(--pa-gold-accessible)] underline underline-offset-4">
              Terms &amp; Conditions
            </Link>
            <Link href="/cookies/" className="hover:text-[var(--pa-gold-accessible)] underline underline-offset-4">
              Cookie Policy
            </Link>
            <Link href="/refund-policy/" className="hover:text-[var(--pa-gold-accessible)] underline underline-offset-4">
              Refund &amp; Cancellation Policy
            </Link>
          </div>
        </div>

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

        <div className="pa-glass-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-[var(--pa-ink-muted)] leading-relaxed">
            Last updated: December 2026 · {PROAVIA_CONTACT.streetAddress}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${PROAVIA_CONTACT.email}`}
              className={`${BTN.outlineNavy} min-h-[44px] px-4 py-2 text-xs`}
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{PROAVIA_CONTACT.email}</span>
            </a>
            <a
              href={PROAVIA_CONTACT.phoneHref}
              className={`${BTN.outlineLight} min-h-[44px] px-4 py-2 text-xs`}
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{PROAVIA_CONTACT.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
