'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { MEDIA, PROAVIA_CONTACT } from '../data/proaviaData';

export function Footer() {
  return (
    <footer
      aria-label="ProAvia footer"
      className="pa-curtain-footer bg-[var(--pa-paper)] text-[var(--pa-ink)] pt-10 md:pt-12 pb-6 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Top Signature Lockup: Oversized Transparent Logo (Zero Box Background) + Tagline + NTB Directory */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[var(--pa-border)]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <Image
              src={MEDIA.logo}
              alt="ProAvia Travel & Tours official logo"
              width={280}
              height={144}
              className="h-28 sm:h-32 md:h-36 w-auto object-contain shrink-0"
            />
            <div>
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[var(--pa-navy)]">
                {PROAVIA_CONTACT.tagline}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-[var(--pa-ink-muted)] max-w-md leading-relaxed">
                ProAvia is a female-owned Namibian company operating nationwide—Etosha safaris, private tours, unbranded 4x4s, VIP transport, staff shuttles, lodge stays, and flights.
              </p>
            </div>
          </div>

          {/* Namibia Tourism Board (NTB) Registration & Accreditation Block */}
          <a
            href={PROAVIA_CONTACT.ntbDirectoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group pa-glass-card rounded-2xl p-4 sm:p-5 max-w-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(7,27,43,0.12)]"
          >
            <div className="flex items-start gap-3">
              <span className="w-11 h-11 rounded-full bg-[var(--pa-navy)] text-[var(--pa-champagne)] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <div>
                <span className="block text-xs font-bold tracking-[0.08em] uppercase text-[var(--pa-gold-accessible)]">
                  Namibia Tourism Board
                </span>
                <span className="mt-0.5 block text-xs sm:text-sm font-semibold text-[var(--pa-navy)] leading-snug">
                  {PROAVIA_CONTACT.ntbCategory}
                </span>
                <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--pa-navy-brand)] group-hover:text-[var(--pa-gold-accessible)] transition-colors">
                  Verify official NTB listing <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </a>
        </div>

        {/* Editorial Middle Grid */}
        <div className="py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 border-b border-[var(--pa-border)]">
          {/* Experiences */}
          <div className="lg:col-span-3">
            <span className="block text-xs font-bold tracking-[0.09em] uppercase text-[var(--pa-gold-accessible)] mb-3.5">
              Journeys and services
            </span>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-y-2 gap-x-4 text-sm font-medium text-[var(--pa-ink)]">
              <li>
                <Link href="/services/tours/" className="hover:text-[var(--pa-navy)] hover:underline underline-offset-4 transition-colors">
                  Tours and expeditions
                </Link>
              </li>
              <li>
                <Link href="/services/car-hire/" className="hover:text-[var(--pa-navy)] hover:underline underline-offset-4 transition-colors">
                  Unbranded 4x4 fleet
                </Link>
              </li>
              <li>
                <Link href="/services/transfers/" className="hover:text-[var(--pa-navy)] hover:underline underline-offset-4 transition-colors">
                  Airport transfers and shuttles
                </Link>
              </li>
              <li>
                <Link href="/services/accommodation/" className="hover:text-[var(--pa-navy)] hover:underline underline-offset-4 transition-colors">
                  Accommodation
                </Link>
              </li>
              <li>
                <Link href="/services/tours/etosha-safari/" className="hover:text-[var(--pa-navy)] hover:underline underline-offset-4 transition-colors">
                  Etosha National Park safaris
                </Link>
              </li>
              <li>
                <Link href="/services/corporate/" className="hover:text-[var(--pa-navy)] hover:underline underline-offset-4 transition-colors">
                  VIP, staff &amp; corporate travel
                </Link>
              </li>
              <li>
                <Link href="/services/travel-concierge/" className="hover:text-[var(--pa-navy)] hover:underline underline-offset-4 transition-colors">
                  Flights, visas, and concierge
                </Link>
              </li>
              <li>
                <Link href="/services/cargo-handling/" className="hover:text-[var(--pa-navy)] hover:underline underline-offset-4 transition-colors">
                  Airport cargo handling
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <span className="block text-xs font-bold tracking-[0.09em] uppercase text-[var(--pa-gold-accessible)] mb-3.5">
              Explore ProAvia
            </span>
            <ul className="space-y-2 text-sm font-medium text-[var(--pa-ink)]">
              <li>
                <Link href="/" className="hover:text-[var(--pa-navy)] hover:underline underline-offset-4 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about/" className="hover:text-[var(--pa-navy)] hover:underline underline-offset-4 transition-colors">
                  About the company
                </Link>
              </li>
              <li>
                <Link href="/experiences/" className="hover:text-[var(--pa-navy)] hover:underline underline-offset-4 transition-colors">
                  Gallery and FAQs
                </Link>
              </li>
              <li>
                <Link href="/plan/" className="hover:text-[var(--pa-navy)] hover:underline underline-offset-4 transition-colors">
                  Trip planner
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-[var(--pa-navy)] hover:underline underline-offset-4 transition-colors">
                  Contact desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Hubs */}
          <div className="lg:col-span-3 space-y-3">
            <span className="block text-xs font-bold tracking-[0.09em] uppercase text-[var(--pa-gold-accessible)]">
              Namibia hubs
            </span>
            <p className="flex items-start gap-2.5 text-sm font-medium text-[var(--pa-ink)]">
              <MapPin className="w-4 h-4 text-[var(--pa-navy)] shrink-0 mt-1" />
              <span>{PROAVIA_CONTACT.streetAddress}</span>
            </p>
            <p className="flex items-start gap-2.5 text-sm font-medium text-[var(--pa-ink)]">
              <MapPin className="w-4 h-4 text-[var(--pa-navy)] shrink-0 mt-1" />
              <span>{PROAVIA_CONTACT.secondaryHub}</span>
            </p>
            <p className="text-xs text-[var(--pa-ink-muted)] pt-1">
              Operating nationwide across all 14 regions of Namibia — Etosha, Sossusvlei, Damaraland, Zambezi, Windhoek, Walvis Bay, Swakopmund & Fish River Canyon.
            </p>
          </div>

          {/* Direct Concierge */}
          <div className="lg:col-span-4 space-y-2.5">
            <span className="block text-xs font-bold tracking-[0.09em] uppercase text-[var(--pa-gold-accessible)]">
              Direct concierge
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              <a
                href={PROAVIA_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 min-h-[48px] px-4 py-2.5 rounded-full bg-white/80 hover:bg-white transition-colors text-[var(--pa-ink)]"
              >
                <MessageCircle className="w-4 h-4 text-[#128C4B] shrink-0" />
                <span className="min-w-0">
                  <strong className="block text-xs font-bold uppercase tracking-wider text-[var(--pa-ink-muted)]">WhatsApp</strong>
                  <small className="block text-xs font-mono-num font-semibold text-[var(--pa-navy)]">{PROAVIA_CONTACT.whatsappDisplay}</small>
                </span>
              </a>

              <a
                href={PROAVIA_CONTACT.phoneHref}
                className="flex items-center gap-3 min-h-[48px] px-4 py-2.5 rounded-full bg-white/80 hover:bg-white transition-colors text-[var(--pa-ink)]"
              >
                <Phone className="w-4 h-4 text-[var(--pa-navy)] shrink-0" />
                <span className="min-w-0">
                  <strong className="block text-xs font-bold uppercase tracking-wider text-[var(--pa-ink-muted)]">Telephone</strong>
                  <small className="block text-xs font-mono-num font-semibold text-[var(--pa-navy)]">{PROAVIA_CONTACT.phoneDisplay}</small>
                </span>
              </a>

              <a
                href={`mailto:${PROAVIA_CONTACT.email}`}
                className="flex items-center gap-3 min-h-[48px] px-4 py-2.5 rounded-full bg-white/80 hover:bg-white transition-colors text-[var(--pa-ink)]"
              >
                <Mail className="w-4 h-4 text-[var(--pa-gold-accessible)] shrink-0" />
                <span className="min-w-0">
                  <strong className="block text-xs font-bold uppercase tracking-wider text-[var(--pa-ink-muted)]">Email</strong>
                  <small className="block text-xs font-semibold text-[var(--pa-navy)] truncate">{PROAVIA_CONTACT.email}</small>
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal, Privacy and Studio Credit */}
        <div className="pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[var(--pa-ink-muted)]">
          <p>© 2026 {PROAVIA_CONTACT.companyName}, {PROAVIA_CONTACT.legalName}. All rights reserved.</p>

          <p className="font-medium text-[var(--pa-ink)]">
            Made with love in Namibia by{' '}
            <a
              href="https://tangison.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--pa-navy)] hover:text-[var(--pa-gold-accessible)] underline underline-offset-4 transition-colors"
            >
              The Tangison Studio
            </a>
          </p>

          <nav aria-label="Legal and social links" className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={PROAVIA_CONTACT.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[44px] hover:text-[var(--pa-navy)] transition-colors font-medium"
            >
              <span>Facebook</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <Link
              href="/privacy/"
              className="inline-flex items-center min-h-[44px] hover:text-[var(--pa-navy)] transition-colors font-medium"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms/"
              className="inline-flex items-center min-h-[44px] hover:text-[var(--pa-navy)] transition-colors font-medium"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/cookies/"
              className="inline-flex items-center min-h-[44px] hover:text-[var(--pa-navy)] transition-colors font-medium"
            >
              Cookie Policy
            </Link>
            <Link
              href="/refund-policy/"
              className="inline-flex items-center min-h-[44px] hover:text-[var(--pa-navy)] transition-colors font-medium"
            >
              Refund Policy
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
