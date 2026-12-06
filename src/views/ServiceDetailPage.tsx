'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, MessageCircle, Phone, Mail } from 'lucide-react';
import {
  FLEET_VEHICLES,
  PROAVIA_CONTACT,
  SERVICE_SUBPAGES,
} from '../data/proaviaData';
import { BTN } from '../styles/tokens';

interface ServiceDetailPageProps {
  route: string;
  onOpenQuote: (subject?: string) => void;
}

export function ServiceDetailPage({
  route,
  onOpenQuote,
}: ServiceDetailPageProps) {
  const data = SERVICE_SUBPAGES[route] ?? SERVICE_SUBPAGES['/services/'];
  const showFleet =
    route === '/services/car-hire/' ||
    route === '/services/transport-mobility/' ||
    route === '/services/transfers/' ||
    route === '/services/shuttles/' ||
    route === '/services/corporate/';

  return (
    <div className="bg-[var(--pa-paper)] text-[var(--pa-ink)]">
      {/* Dark Atmospheric Page Hero */}
      <section
        data-page-hero
        className="relative min-h-[62svh] flex items-end bg-[var(--pa-obsidian)] text-white overflow-hidden"
      >
        <Image
          src={data.heroImage}
          alt={data.heroAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[var(--pa-navy-deep)]/92 via-[var(--pa-navy)]/50 to-[var(--pa-navy-deep)]/35"
        />

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 sm:px-10 pt-24 pb-16 md:pb-20">
          <p className="text-xs font-semibold tracking-[0.1em] text-[var(--pa-champagne)] mb-3">
            {data.kicker}
          </p>
          <h1 className="font-display text-[clamp(2.4rem,4.8vw,4.4rem)] leading-[1.03] font-semibold text-white text-balance max-w-3xl">
            {data.title}
          </h1>
          <p className="mt-4 text-base md:text-lg text-white/85 max-w-2xl leading-relaxed">
            {data.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenQuote(data.title)}
              className={`${BTN.ivory} min-h-[46px] px-6 py-3 text-sm`}
            >
              <span>Request a quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <Link
              href="/services/"
              className={`${BTN.outlineDark} min-h-[46px] px-6 py-3 text-sm`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All services</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-16 md:py-24 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* What We Provide */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="block text-xs font-semibold tracking-[0.09em] text-[var(--pa-gold-accessible)] mb-2">
                What we provide
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[var(--pa-navy)]">
                {data.whatWeProvideTitle}
              </h2>
            </div>

            <ul className="space-y-3.5 pt-2">
              {data.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 text-sm md:text-base text-[var(--pa-ink-muted)] leading-relaxed"
                >
                  <Check className="w-4 h-4 text-[var(--pa-gold-accessible)] shrink-0 mt-1" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="pt-6 border-t border-[var(--pa-border)]">
              <h3 className="text-sm font-semibold text-[var(--pa-navy)] mb-1.5">
                What we need from you
              </h3>
              <p className="text-sm text-[var(--pa-ink-muted)] leading-relaxed">
                {data.whatWeNeed}
              </p>
            </div>
          </div>

          {/* Frosted Quote Box */}
          <aside className="lg:col-span-5 pa-glass-card rounded-2xl p-6 md:p-8 space-y-5">
            <div>
              <span className="block text-xs font-bold tracking-[0.09em] text-[var(--pa-gold-accessible)]">
                Your quote
              </span>
              <h3 className="mt-1 font-display text-2xl md:text-3xl font-semibold text-[var(--pa-navy)]">
                {data.pricingLabel}
              </h3>
              <p className="mt-2 text-sm text-[var(--pa-ink-muted)] leading-relaxed">
                Share your travel requirements for current pricing, availability, and inclusions. No payment is required to enquire.
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onOpenQuote(data.title)}
                className={`w-full ${BTN.primary} min-h-[46px] px-6 py-3 text-sm`}
              >
                Request a quote
              </button>
              <a
                href={`${PROAVIA_CONTACT.whatsappHref}?text=${encodeURIComponent(
                  `Hello ProAvia, I would like a quote for ${data.title}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full ${BTN.outlineLight} min-h-[46px] px-6 py-3 text-sm`}
              >
                <MessageCircle className="w-4 h-4 text-[#128C4B]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="pt-4 border-t border-[var(--pa-border)] flex flex-wrap gap-4 text-xs text-[var(--pa-ink-muted)]">
              <a href={PROAVIA_CONTACT.phoneHref} className="inline-flex items-center gap-1.5 min-h-[44px] hover:text-[var(--pa-navy)]">
                <Phone className="w-3.5 h-3.5" />
                {PROAVIA_CONTACT.phoneDisplay}
              </a>
              <a href={`mailto:${PROAVIA_CONTACT.email}`} className="inline-flex items-center gap-1.5 min-h-[44px] hover:text-[var(--pa-navy)]">
                <Mail className="w-3.5 h-3.5" />
                {PROAVIA_CONTACT.email}
              </a>
            </div>
          </aside>
        </div>

        {/* Unbranded Fleet Showcase (Single-Level Edge-to-Edge Cards) */}
        {showFleet && (
          <section aria-labelledby="fleet-heading" className="pt-12 border-t border-[var(--pa-border)]">
            <span className="block text-xs font-semibold tracking-[0.09em] text-[var(--pa-gold-accessible)] mb-2">
              Unbranded vehicle fleet
            </span>
            <h2 id="fleet-heading" className="font-display text-3xl md:text-4xl font-semibold text-[var(--pa-navy)]">
              Clean, unbranded vehicles for every Namibian route.
            </h2>
            <p className="mt-2 text-sm md:text-base text-[var(--pa-ink-muted)] max-w-2xl">
              We operate unbranded Toyota Fortuner 4x4s for gravel routes and passenger shuttles for airport and delegation transfers.
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {FLEET_VEHICLES.map((v) => (
                <article
                  key={v.id}
                  className="bg-white border border-[var(--pa-border)] rounded-2xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] bg-[var(--pa-charcoal)] overflow-hidden">
                      <Image
                        src={v.image}
                        alt={v.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-xs text-[var(--pa-gold-accessible)] font-semibold">
                        {v.category}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-[var(--pa-navy)]">
                        {v.name}
                      </h3>
                      <p className="mt-2 text-xs text-[var(--pa-ink-muted)] flex flex-wrap gap-x-2">
                        <span>{v.passengers}</span>
                        <span aria-hidden="true">·</span>
                        <span>{v.luggage}</span>
                        <span aria-hidden="true">·</span>
                        <span>{v.transmission}</span>
                      </p>
                      <p className="mt-3 text-sm text-[var(--pa-ink-muted)] leading-relaxed">
                        {v.idealFor}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => onOpenQuote(`Vehicle Enquiry: ${v.name}`)}
                      className={`w-full ${BTN.dark} min-h-[44px] px-5 py-2.5 text-xs`}
                    >
                      Request availability
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Related Sub-Services */}
        {data.relatedLinks && data.relatedLinks.length > 0 && (
          <section className="pt-12 border-t border-[var(--pa-border)]">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-[var(--pa-navy)] mb-6">
              Explore related services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {data.relatedLinks.map((link) => (
                <Link
                  key={link.route}
                  href={link.route}
                  className="p-6 pa-glass-card rounded-2xl flex flex-col justify-between gap-3 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <h3 className="text-base font-semibold text-[var(--pa-navy)]">
                      {link.label}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--pa-ink-muted)]">{link.note}</p>
                  </div>
                  <span className="text-xs font-semibold text-[var(--pa-gold-accessible)] inline-flex items-center gap-1">
                    Explore service <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Frequently Asked Questions */}
        {data.faqs.length > 0 && (
          <section className="pt-12 border-t border-[var(--pa-border)]">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-[var(--pa-navy)] mb-6">
              Frequently asked questions
            </h2>
            <div className="divide-y divide-[var(--pa-border)] border-t border-b border-[var(--pa-border)]">
              {data.faqs.map((faq) => (
                <div key={faq.q} className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3">
                  <h3 className="md:col-span-5 text-sm font-semibold text-[var(--pa-navy)]">
                    {faq.q}
                  </h3>
                  <p className="md:col-span-7 text-sm text-[var(--pa-ink-muted)] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
