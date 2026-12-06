'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ExternalLink, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { MEDIA, PROAVIA_CONTACT } from '../data/proaviaData';
import { BTN } from '../styles/tokens';

interface AboutPageProps {
  onOpenQuote: (subject?: string) => void;
}

export function AboutPage({ onOpenQuote }: AboutPageProps) {
  return (
    <div className="bg-[var(--pa-paper)] text-[var(--pa-ink)]">
      {/* Dark Atmospheric Hero */}
      <section
        data-page-hero
        className="relative min-h-[62svh] flex items-end bg-[var(--pa-obsidian)] text-white overflow-hidden"
      >
        <Image
          src={MEDIA.spitzkoppeSunset}
          alt="Traveller overlooking red granite plains at Spitzkoppe, Namibia"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[var(--pa-navy-deep)]/92 via-[var(--pa-navy)]/55 to-[var(--pa-navy)]/35"
        />

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 sm:px-10 pt-24 pb-16 md:pb-20">
          <p className="text-xs font-semibold tracking-[0.1em] text-[var(--pa-champagne)] mb-3">
            Nationwide · All 14 Regions of Namibia
          </p>
          <h1 className="font-display text-[clamp(2.4rem,4.8vw,4.5rem)] leading-[1.03] font-semibold text-white text-balance max-w-3xl">
            Female-owned travel and tourism in Namibia.
          </h1>
          <p className="mt-4 text-base md:text-lg text-white/85 max-w-2xl leading-relaxed">
            ProAvia is a female-owned Namibian travel and mobility company operating nationwide across all 14 regions—coordinating Etosha safaris, tours, unbranded 4x4 hire, VIP & diplomatic protocols, staff & crew shuttles, and lodges.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenQuote('About ProAvia Travel Enquiry')}
              className={`${BTN.primary} min-h-[46px] px-6 py-3 text-sm`}
            >
              <span>Request a quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <Link
              href="/services/"
              className={`${BTN.outlineDark} min-h-[46px] px-6 py-3 text-sm`}
            >
              <span>Explore our services</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-16 md:py-24 space-y-20">
        {/* Three Core Pillars */}
        <section aria-label="Mission, approach and responsibility" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="pa-glass-card rounded-2xl p-7">
            <span className="text-xs font-semibold tracking-wider text-[var(--pa-gold-accessible)]">
              Purpose
            </span>
            <h2 className="mt-2 font-display text-2xl md:text-3xl font-semibold text-[var(--pa-navy)]">
              Our mission
            </h2>
            <p className="mt-3 text-sm text-[var(--pa-ink-muted)] leading-relaxed">
              We connect leisure guests, VIPs, and corporate teams across Etosha, Sossusvlei, Damaraland, Zambezi, Windhoek, Fish River Canyon, and the Atlantic coast.
            </p>
          </article>

          <article className="pa-glass-card rounded-2xl p-7">
            <span className="text-xs font-semibold tracking-wider text-[var(--pa-gold-accessible)]">
              Coordination
            </span>
            <h2 className="mt-2 font-display text-2xl md:text-3xl font-semibold text-[var(--pa-navy)]">
              Our approach
            </h2>
            <p className="mt-3 text-sm text-[var(--pa-ink-muted)] leading-relaxed">
              Our local team coordinates guided expeditions, unbranded Toyota Fortuner 4x4 rentals, airport transfers, stays, and flight support.
            </p>
          </article>

          <article className="pa-glass-card rounded-2xl p-7">
            <span className="text-xs font-semibold tracking-wider text-[var(--pa-gold-accessible)]">
              Stewardship
            </span>
            <h2 className="mt-2 font-display text-2xl md:text-3xl font-semibold text-[var(--pa-navy)]">
              Responsible travel
            </h2>
            <p className="mt-3 text-sm text-[var(--pa-ink-muted)] leading-relaxed">
              We secure official conservancy and park permits and work directly with local coastal operators and lodges across Namibia.
            </p>
          </article>
        </section>

        {/* Registered Local Team & Imagery Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-12 border-t border-[var(--pa-border)]">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="block text-xs font-semibold tracking-[0.09em] text-[var(--pa-gold-accessible)] mb-2">
                Local business · Namibia
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[var(--pa-navy)]">
                Travel with a local team.
              </h2>
            </div>

            <div className="space-y-4 text-sm md:text-base text-[var(--pa-ink-muted)] leading-relaxed">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[var(--pa-navy)] shrink-0 mt-0.5" />
                <p>
                  <strong className="text-[var(--pa-navy)]">Namibia Tourism Board registered.</strong> ProAvia Travel &amp; Tours operates nationwide across all 14 regions of Namibia as{' '}
                  <strong className="text-[var(--pa-navy)]">{PROAVIA_CONTACT.legalName}</strong>.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[var(--pa-navy)] shrink-0 mt-0.5" />
                <p>
                  <strong className="text-[var(--pa-navy)]">Our offices.</strong> Headquartered at{' '}
                  {PROAVIA_CONTACT.streetAddress}, coordinating operations {PROAVIA_CONTACT.secondaryHub.toLowerCase()}.
                </p>
              </div>
              <p>
                As a female-owned Namibian company, we manage leisure safaris, Etosha expeditions, VIP executive arrivals, daily staff & crew shuttles, and unbranded 4x4 rentals everywhere in Namibia.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact/"
                className={`${BTN.primary} min-h-[46px] px-6 py-2.5 text-sm`}
              >
                <span>Talk to a real person</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={PROAVIA_CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${BTN.outlineLight} min-h-[46px] px-6 py-2.5 text-sm`}
              >
                <span>ProAvia on Facebook</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[var(--pa-charcoal)]">
              <Image
                src={MEDIA.catamaran}
                alt="Guests enjoying a marine catamaran cruise from Walvis Bay"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[var(--pa-charcoal)] mt-6">
              <Image
                src={MEDIA.sandwichHarbour}
                alt="Sandwich Harbour coastal dunes in Erongo Region, Namibia"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Bottom CTA Strip */}
        <section className="bg-[var(--pa-ink)] text-white rounded-2xl md:rounded-[28px] p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="block text-xs font-semibold tracking-[0.09em] text-[var(--pa-champagne)] mb-2">
              Rooted in Namibia
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white">
              Plan your journey with our local team.
            </h2>
            <p className="mt-2 text-sm text-white/85 leading-relaxed">
              Share your dates, group size, and requirements. We confirm availability and current written pricing before any payment.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenQuote('Plan My Namibia Journey')}
              className={`${BTN.gold} min-h-[46px] px-6 py-3 text-sm`}
            >
              Request a quote
            </button>
            <a
              href={PROAVIA_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BTN.outlineDark} min-h-[46px] px-6 py-3 text-sm`}
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp us</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
