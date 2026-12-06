'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Mail, Phone } from 'lucide-react';
import { MEDIA, PROAVIA_CONTACT } from '../data/proaviaData';
import { BTN } from '../styles/tokens';

interface LegalSection {
  title: string;
  body: string;
}

interface LegalTemplateProps {
  kicker: string;
  title: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  sections: LegalSection[];
  extraTopContent?: React.ReactNode;
}

function LegalDocumentTemplate({
  kicker,
  title,
  subtitle,
  heroImage,
  heroAlt,
  sections,
  extraTopContent,
}: LegalTemplateProps) {
  return (
    <div className="bg-[var(--pa-paper)] text-[var(--pa-ink)]">
      <section
        data-page-hero
        className="relative min-h-[48svh] flex items-end bg-[var(--pa-obsidian)] text-white overflow-hidden"
      >
        <Image
          src={heroImage}
          alt={heroAlt}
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
            {kicker}
          </p>
          <h1 className="font-display text-[clamp(2.2rem,4.4vw,4rem)] leading-[1.04] font-semibold text-white">
            {title}
          </h1>
          <p className="mt-3 text-base text-white/85 max-w-2xl">{subtitle}</p>
        </div>
      </section>

      <div className="max-w-[920px] mx-auto px-6 sm:px-10 py-16 md:py-20 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className={`${BTN.outlineNavy} min-h-[44px] px-5 py-2 text-xs`}>
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Return to home</span>
          </Link>
          <div className="flex flex-wrap gap-3 text-xs font-semibold text-[var(--pa-navy)]">
            <Link href="/privacy/" className="hover:text-[var(--pa-gold-accessible)] underline underline-offset-4">
              Privacy Policy
            </Link>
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

        {extraTopContent}

        <div className="divide-y divide-[var(--pa-border)] border-t border-b border-[var(--pa-border)]">
          {sections.map((sec) => (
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
            Effective December 2026 · {PROAVIA_CONTACT.legalName} · {PROAVIA_CONTACT.streetAddress}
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

const TERMS_SECTIONS: LegalSection[] = [
  {
    title: '1. Scope of services and company identity',
    body: `${PROAVIA_CONTACT.companyName} is operated by ${PROAVIA_CONTACT.legalName}, registered with the Namibia Tourism Board. We coordinate Etosha wildlife safaris, guided desert and coastal tours, unbranded 4x4 vehicle hire, discreet VIP & diplomatic transport, staff and crew shuttles, airport and airstrip transfers, lodge accommodation, and flight or visa checklist support nationwide across all 14 regions of Namibia.`,
  },
  {
    title: '2. Quotations, pricing, and confirmation',
    body: 'Displayed starting rates on this website are indicative estimates in US dollars (US$) and may vary by season, group size, fuel surcharges, conservancy fees, and vehicle class. Submitting a quote request or itinerary plan does not create a confirmed booking. A booking becomes binding only after our Namibia operations desk confirms live availability in writing and applicable deposit terms are satisfied.',
  },
  {
    title: '3. Traveller and driver responsibilities',
    body: 'Travellers are responsible for holding valid passports (minimum 6 months validity and required blank pages), appropriate entry visas, travel and medical insurance, and—for self-drive 4x4 hire—an eligible valid driver licence or International Driving Permit. Drivers must obey Namibian traffic laws, park speed limits, and gravel road safety briefings.',
  },
  {
    title: '4. Third-party operators and itinerary adjustments',
    body: 'Where accommodation, marine charters, flights, or specialised excursions are fulfilled with vetted Namibian partner operators, their operational safety rules apply alongside ProAvia coordination. Tidal windows (such as Sandwich Harbour low-tide beach crossings), wildlife movement, or weather conditions may require timing adjustments in the interest of guest safety.',
  },
  {
    title: '5. Limitation of liability',
    body: 'To the fullest extent permitted by applicable law, ProAvia coordinates travel logistics with reasonable local care and skill but is not liable for indirect losses, airline schedule disruptions, border delays, or events beyond reasonable operational control (force majeure).',
  },
  {
    title: '6. Acceptable website use and governing law',
    body: 'You agree not to submit fraudulent enquiries, scrape automated inventory, or disrupt site infrastructure. These Terms & Conditions and any bookings arranged hereunder are governed by the laws of the Republic of Namibia, with jurisdiction in the courts of Namibia.',
  },
];

export function TermsPage() {
  return (
    <LegalDocumentTemplate
      kicker={`Legal & Compliance · ${PROAVIA_CONTACT.companyName}`}
      title="Terms & Conditions."
      subtitle={`Service terms, written quotation rules, traveller responsibilities, and Namibian governing law for ${PROAVIA_CONTACT.legalName}.`}
      heroImage={MEDIA.sandwichHarbour}
      heroAlt="Golden Namib dunes along the Sandwich Harbour coastline"
      sections={TERMS_SECTIONS}
    />
  );
}

const COOKIE_SECTIONS: LegalSection[] = [
  {
    title: '1. Essential browser storage',
    body: 'We use strictly necessary browser storage (localStorage and sessionStorage) to remember your cookie consent choice and avoid replaying the introductory brand curtain on repeat page views within the same browser session. These lightweight technical keys do not store sensitive personal data.',
  },
  {
    title: '2. Preference and functional state',
    body: 'Interactive features—such as your selected trip planner interests, traveller count, and enquiry channel preference—remain solely inside your active browser session while you build a quotation.',
  },
  {
    title: '3. Analytics and advertising cookies',
    body: 'ProAvia does not deploy invasive third-party advertising trackers or cross-site behavioural profiling cookies. If privacy-respecting performance telemetry is enabled on Vercel, it operates without storing personal profiles.',
  },
  {
    title: '4. Managing or withdrawing your consent',
    body: 'You can accept or decline optional storage at any time using the preference control above or by clearing site data in your browser settings. Declining optional storage will never block access to tours, pricing estimates, or direct booking contact.',
  },
];

export function CookiesPage() {
  const [savedChoice, setSavedChoice] = useState<'accepted' | 'declined' | null>(null);

  useEffect(() => {
    try {
      const val = window.localStorage.getItem('proavia-cookie-consent-v1');
      if (val === 'accepted' || val === 'declined') {
        setSavedChoice(val);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const updateChoice = (choice: 'accepted' | 'declined') => {
    setSavedChoice(choice);
    try {
      window.localStorage.setItem('proavia-cookie-consent-v1', choice);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <LegalDocumentTemplate
      kicker={`Legal & Compliance · ${PROAVIA_CONTACT.companyName}`}
      title="Cookie Policy."
      subtitle="Transparent explanation of essential storage, site preferences, and how to update your cookie choice."
      heroImage={MEDIA.catamaran}
      heroAlt="Guests aboard a Walvis Bay marine catamaran excursion"
      sections={COOKIE_SECTIONS}
      extraTopContent={
        <div className="pa-glass-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[var(--pa-navy)] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[var(--pa-navy)]">
                Your current cookie preference:{' '}
                <span className="capitalize text-[var(--pa-gold-accessible)]">
                  {savedChoice ?? 'Not yet set'}
                </span>
              </p>
              <p className="text-xs text-[var(--pa-ink-muted)] mt-0.5">
                Update your preference below at any time.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={() => updateChoice('declined')}
              className={`${savedChoice === 'declined' ? BTN.dark : BTN.outlineLight} min-h-[44px] px-4 py-2 text-xs`}
            >
              Decline optional
            </button>
            <button
              type="button"
              onClick={() => updateChoice('accepted')}
              className={`${savedChoice === 'accepted' ? BTN.primary : BTN.outlineNavy} min-h-[44px] px-4 py-2 text-xs`}
            >
              Accept preferences
            </button>
          </div>
        </div>
      }
    />
  );
}

const REFUND_SECTIONS: LegalSection[] = [
  {
    title: '1. Written confirmation before payment',
    body: 'Website quote requests require zero upfront card payment. Once our Namibia operations team confirms live availability, your itemised written quotation specifies the exact deposit requirement, balance due date, and supplier-specific cancellation schedule before you confirm.',
  },
  {
    title: '2. Standard cancellation schedule (day tours & excursions)',
    body: 'Unless stricter partner permit rules apply and are disclosed on your written invoice: cancellations received 14+ days prior to departure qualify for a full refund less documented third-party bank or card processing charges; cancellations 7–13 days prior incur a 50% fee; cancellations within 6 days or no-shows are non-refundable.',
  },
  {
    title: '3. Multi-day circuits, lodges & unbranded 4x4 car hire',
    body: 'Multi-day safaris, lodge allocations, peak-season vehicle hires, VIP/staff transport contracts, and domestic flight tickets follow confirmed supplier terms provided on your booking confirmation (typically 30+ days notice for peak-season refunds, while non-refundable airfare or park permits follow issuer rules).',
  },
  {
    title: '4. Itinerary modifications and date changes',
    body: `Need to adjust arrival flights, pickup airports or airstrips anywhere in Namibia, or tour dates? Contact ${PROAVIA_CONTACT.email} or WhatsApp ${PROAVIA_CONTACT.whatsappDisplay} as early as possible. We accommodate date changes free of ProAvia administration fees whenever vehicle and partner lodge availability permits.`,
  },
  {
    title: '5. Weather, tides & operator cancellations',
    body: 'If severe coastal swells, fog, park access closures, or mechanical conditions prevent a confirmed excursion from operating safely and no alternative departure suits your dates, you receive a choice of rescheduling or a full refund of the unrendered service portion.',
  },
  {
    title: '6. Refund processing timelines and disputes',
    body: `Approved refunds are processed back to the original payment method within 7 to 14 business days of written cancellation confirmation (international SWIFT wire settlement times may add 3–5 banking days). Any billing or service dispute may be escalated directly to ${PROAVIA_CONTACT.email} for prompt management review.`,
  },
];

export function RefundPolicyPage() {
  return (
    <LegalDocumentTemplate
      kicker={`Legal & Compliance · ${PROAVIA_CONTACT.companyName}`}
      title="Refund & Cancellation Policy."
      subtitle="Clear cancellation notice windows, date modification rules, weather protections, and refund processing timelines."
      heroImage={MEDIA.spitzkoppeArch}
      heroAlt="Red granite arch at Spitzkoppe in Erongo Region, Namibia"
      sections={REFUND_SECTIONS}
    />
  );
}
