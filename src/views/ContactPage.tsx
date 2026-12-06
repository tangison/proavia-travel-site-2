'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MEDIA, PROAVIA_CONTACT } from '../data/proaviaData';
import { ContactSection } from '../components/ContactSection';
import { BTN } from '../styles/tokens';

export function ContactPage() {
  return (
    <div className="bg-[var(--pa-obsidian)] text-white">
      <section
        data-page-hero
        className="relative min-h-[56svh] flex items-end bg-[var(--pa-obsidian)] text-white overflow-hidden"
      >
        <Image
          src={MEDIA.swakopmund}
          alt="Warm sunset sky along the Swakopmund jetty on Namibia's Atlantic coast"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[var(--pa-navy-deep)]/94 via-[var(--pa-navy)]/55 to-[var(--pa-navy)]/35"
        />

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 sm:px-10 lg:pl-[248px] lg:pr-12 xl:pl-60 py-14 md:py-18">
          <p className="text-xs font-semibold tracking-[0.1em] text-[var(--pa-champagne)] mb-3">
            Personal travel assistance · No payment required to enquire
          </p>
          <h1 className="font-display text-[clamp(2.4rem,4.8vw,4.5rem)] leading-[1.03] font-semibold text-white text-balance max-w-3xl">
            Let's make your trip happen.
          </h1>
          <p className="mt-4 text-base md:text-lg text-white/85 max-w-2xl leading-relaxed">
            Tell our Walvis Bay and Windhoek team what you have in mind. We confirm availability, routing, and final written pricing directly.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={PROAVIA_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BTN.gold} min-h-[44px] px-6 py-2.5 text-xs`}
            >
              <span>Message on WhatsApp</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <Link
              href="/plan/"
              className={`${BTN.ghostDark} min-h-[44px] px-6 py-2.5 text-xs`}
            >
              <span>Use trip planner</span>
            </Link>
          </div>
        </div>
      </section>

      <ContactSection />

      {/* What Happens Next Process Strip */}
      <section className="bg-[var(--pa-paper)] text-[var(--pa-ink)] py-16">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
          <span className="block text-xs font-semibold tracking-[0.09em] text-[var(--pa-gold-accessible)] mb-2">
            What happens next?
          </span>
          <h2 className="font-display text-3xl font-semibold text-[var(--pa-navy)] mb-8">
            Written pricing and confirmed dates before you travel.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="pa-glass-card rounded-2xl p-6">
              <span className="text-xs font-semibold text-[var(--pa-gold-accessible)]">Enquiry</span>
              <h3 className="mt-2 text-base font-semibold text-[var(--pa-navy)]">Share your travel plans</h3>
              <p className="mt-1.5 text-sm text-[var(--pa-ink-muted)] leading-relaxed">
                Send your preferred dates, group size, arrival hub, and tour or vehicle needs.
              </p>
            </div>
            <div className="pa-glass-card rounded-2xl p-6">
              <span className="text-xs font-semibold text-[var(--pa-gold-accessible)]">Quotation</span>
              <h3 className="mt-2 text-base font-semibold text-[var(--pa-navy)]">Receive confirmed pricing</h3>
              <p className="mt-1.5 text-sm text-[var(--pa-ink-muted)] leading-relaxed">
                Our Walvis Bay team verifies live availability and issues an itemised written quotation.
              </p>
            </div>
            <div className="pa-glass-card rounded-2xl p-6">
              <span className="text-xs font-semibold text-[var(--pa-gold-accessible)]">Confirmation</span>
              <h3 className="mt-2 text-base font-semibold text-[var(--pa-navy)]">Review and confirm</h3>
              <p className="mt-1.5 text-sm text-[var(--pa-ink-muted)] leading-relaxed">
                A request is never a binding booking until you review inclusions and confirm directly.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
