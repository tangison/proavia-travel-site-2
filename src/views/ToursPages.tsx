'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, Clock, MapPin } from 'lucide-react';
import { TOURS, type TourCategory, type TourItem } from '../data/proaviaData';
import { BTN } from '../styles/tokens';

interface ToursDirectoryPageProps {
  onOpenQuote: (subject?: string) => void;
}

const CATEGORIES: { id: TourCategory; label: string }[] = [
  { id: 'all', label: 'All experiences' },
  { id: 'wildlife', label: 'Etosha & wildlife' },
  { id: 'coast', label: 'Coast and marine' },
  { id: 'desert', label: 'Desert routes' },
  { id: 'culture', label: 'Culture and heritage' },
  { id: 'multi-day', label: 'Multi-day circuits' },
];

type SortOrder = 'featured' | 'price-asc' | 'price-desc';

export function ToursDirectoryPage({
  onOpenQuote,
}: ToursDirectoryPageProps) {
  const [activeCategory, setActiveCategory] = useState<TourCategory>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');

  const filteredTours = useMemo(() => {
    const base =
      activeCategory === 'all'
        ? [...TOURS]
        : TOURS.filter((t) => t.category === activeCategory);
    if (sortOrder === 'price-asc') {
      base.sort((a, b) => a.startingPriceUsd - b.startingPriceUsd);
    } else if (sortOrder === 'price-desc') {
      base.sort((a, b) => b.startingPriceUsd - a.startingPriceUsd);
    }
    return base;
  }, [activeCategory, sortOrder]);

  return (
    <div className="bg-[var(--pa-paper)] text-[var(--pa-ink)]">
      <section
        data-page-hero
        className="relative min-h-[60svh] flex items-end bg-[var(--pa-obsidian)] text-white overflow-hidden"
      >
        <Image
          src={TOURS[0].image}
          alt={TOURS[0].imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[var(--pa-navy-deep)]/92 via-[var(--pa-navy)]/45 to-[var(--pa-navy-deep)]/30"
        />
        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 sm:px-10 pt-24 pb-16 md:pb-20">
          <p className="text-xs font-semibold tracking-[0.1em] text-[var(--pa-champagne)] mb-3">
            ProAvia · Namibia tours and expeditions
          </p>
          <h1 className="font-display text-[clamp(2.4rem,4.8vw,4.5rem)] leading-[1.03] font-semibold text-white text-balance max-w-3xl">
            Guided Namibia tours and expeditions.
          </h1>
          <p className="mt-4 text-base md:text-lg text-white/85 max-w-2xl leading-relaxed">
            Book an Etosha National Park safari, a coastal or desert expedition, or a custom multi-day route departing anywhere in Namibia.
          </p>
        </div>
      </section>

      <div className="max-w-[1240px] mx-auto px-6 sm:px-10 py-16 md:py-24">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[var(--pa-border)]">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveCategory(c.id)}
                className={`min-h-[44px] px-5 py-2.5 text-xs font-semibold rounded-full transition-all ${
                  activeCategory === c.id
                    ? 'bg-[var(--pa-navy)] text-white shadow-[0_6px_18px_rgba(7,27,43,0.22)]'
                    : 'bg-white/85 hover:bg-white text-[var(--pa-ink)]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-[var(--pa-ink-muted)] tabular-nums">
              {filteredTours.length} experiences
            </span>
            <select
              aria-label="Sort experiences"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as SortOrder)}
              className="min-h-[44px] bg-white/90 text-[var(--pa-ink)] text-xs font-semibold rounded-full px-4 py-2 shadow-sm"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price, low to high</option>
              <option value="price-desc">Price, high to low</option>
            </select>
          </div>
        </div>

        {/* Edge-to-Edge Single-Surface Tour Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTours.map((tour: TourItem) => (
            <article
              key={tour.id}
              className="pa-glass-card rounded-2xl overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <Link
                  href={tour.route}
                  className="relative block aspect-[4/3] bg-[var(--pa-navy)] overflow-hidden"
                >
                  <Image
                    src={tour.image}
                    alt={tour.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </Link>
                <div className="p-6">
                  <p className="text-xs font-semibold text-[var(--pa-gold-accessible)]">
                    {tour.categoryLabel} · {tour.duration}
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl font-semibold text-[var(--pa-navy)]">
                    <Link
                      href={tour.route}
                      className="hover:text-[var(--pa-gold-accessible)] transition-colors"
                    >
                      {tour.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm text-[var(--pa-ink-muted)] leading-relaxed">
                    {tour.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-[var(--pa-border)] flex items-center justify-between gap-3">
                <div>
                  <span className="block text-[11px] text-[var(--pa-ink-muted)]">Starting from</span>
                  <span className="font-mono-num text-lg font-bold text-[var(--pa-ink)] tabular-nums">
                    US${tour.startingPriceUsd.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href={tour.route}
                    className={`${BTN.outlineLight} min-h-[44px] px-4 py-2 text-xs`}
                  >
                    View details
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenQuote(`${tour.title}, starting at US$${tour.startingPriceUsd.toLocaleString()}`)
                    }
                    className={`${BTN.primary} min-h-[44px] px-4 py-2 text-xs`}
                  >
                    Request booking
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-xs text-[var(--pa-ink-muted)]">
          Starting prices are in US dollars. Final pricing, inclusions, and availability are confirmed before booking.
        </p>
      </div>
    </div>
  );
}

export function TourSinglePage({
  tour,
  onOpenQuote,
}: {
  tour: TourItem;
  onOpenQuote: (subject?: string) => void;
}) {
  return (
    <div className="bg-[var(--pa-paper)] text-[var(--pa-ink)]">
      <section
        data-page-hero
        className="relative min-h-[65svh] flex items-end bg-[var(--pa-obsidian)] text-white overflow-hidden"
      >
        <Image
          src={tour.image}
          alt={tour.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[var(--pa-navy-deep)]/92 via-[var(--pa-navy)]/50 to-[var(--pa-navy)]/30"
        />
        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 sm:px-10 pt-24 pb-16 md:pb-20">
          <p className="text-xs font-semibold tracking-[0.1em] text-[var(--pa-champagne)] mb-3">
            ProAvia · {tour.categoryLabel}
          </p>
          <h1 className="font-display text-[clamp(2.4rem,4.8vw,4.5rem)] leading-[1.03] font-semibold text-white text-balance max-w-3xl">
            {tour.title}
          </h1>
          <p className="mt-4 text-base md:text-lg text-white/85 max-w-2xl leading-relaxed">
            {tour.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() =>
                onOpenQuote(`${tour.title}, starting at US$${tour.startingPriceUsd.toLocaleString()}`)
              }
              className={`${BTN.primary} min-h-[46px] px-6 py-3 text-sm`}
            >
              <span>Request booking</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              href="/services/tours/"
              className={`${BTN.outlineDark} min-h-[46px] px-6 py-3 text-sm`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All tours</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-[1160px] mx-auto px-6 sm:px-10 py-16 md:py-24 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap gap-6 text-xs text-[var(--pa-ink-muted)] pb-6 border-b border-[var(--pa-border)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[var(--pa-navy)]" />
                Departs {tour.departureHub}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[var(--pa-navy)]" />
                {tour.duration}
              </span>
              <span>{tour.availability}</span>
            </div>

            <div>
              <h2 className="font-display text-3xl font-semibold text-[var(--pa-navy)]">
                Experience overview
              </h2>
              <p className="mt-3 text-base text-[var(--pa-ink-muted)] leading-relaxed">
                {tour.description}
              </p>
              <p className="mt-3 text-sm text-[var(--pa-ink-muted)] leading-relaxed">
                {tour.overviewNote}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[var(--pa-border)]">
              <div>
                <h3 className="text-xs font-bold tracking-wider text-[var(--pa-gold-accessible)] mb-3">
                  Highlights
                </h3>
                <ul className="space-y-2 text-sm text-[var(--pa-ink-muted)]">
                  {tour.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[var(--pa-gold-accessible)] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-bold tracking-wider text-[var(--pa-navy)] mb-3">
                  Inclusions
                </h3>
                <ul className="space-y-2 text-sm text-[var(--pa-ink-muted)]">
                  {tour.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[var(--pa-navy)] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-[var(--pa-border)]">
              <h3 className="text-sm font-semibold text-[var(--pa-navy)] mb-2">
                Before you book
              </h3>
              <ul className="space-y-1.5 text-sm text-[var(--pa-ink-muted)]">
                {tour.beforeYouBook.map((note) => (
                  <li key={note}>· {note}</li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5 pa-glass-card rounded-2xl p-6 md:p-8 space-y-5">
            <div>
              <span className="block text-xs font-semibold text-[var(--pa-gold-accessible)]">
                Starting rate per person
              </span>
              <div className="mt-1 font-mono-num text-3xl font-bold text-[var(--pa-navy)] tabular-nums">
                US${tour.startingPriceUsd.toLocaleString()}
              </div>
              <p className="mt-2 text-xs text-[var(--pa-ink-muted)] leading-relaxed">
                Share your dates and group size. Our team sends a written itinerary and quote for review before any payment.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenQuote(`${tour.title}, starting at US$${tour.startingPriceUsd.toLocaleString()}`)
              }
              className={`w-full ${BTN.primary} min-h-[48px] px-6 py-3 text-sm`}
            >
              Request booking for this tour
            </button>
          </aside>
        </div>
      </div>
    </div>
  );
}
