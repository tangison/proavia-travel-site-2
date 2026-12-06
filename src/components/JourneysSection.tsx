'use client';

import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { TOURS, type TourCategory, type TourItem } from '../data/proaviaData';
import { BTN } from '../styles/tokens';

gsap.registerPlugin(ScrollTrigger);

interface JourneysSectionProps {
  onSelectTour: (tour: TourItem) => void;
  onRequestBooking: (tour: TourItem) => void;
}

const CATEGORIES: { id: TourCategory; label: string }[] = [
  { id: 'all', label: 'All experiences' },
  { id: 'wildlife', label: 'Etosha & wildlife' },
  { id: 'coast', label: 'Coast and marine' },
  { id: 'desert', label: 'Desert and dunes' },
  { id: 'culture', label: 'Culture and heritage' },
  { id: 'multi-day', label: 'Multi-day journeys' },
];

type SortOrder = 'featured' | 'price-asc' | 'price-desc';

export function JourneysSection({
  onSelectTour,
  onRequestBooking,
}: JourneysSectionProps) {
  const mosaicSectionRef = useRef<HTMLDivElement>(null);
  const mosaicPinRef = useRef<HTMLDivElement>(null);
  const mosaicTilesRef = useRef<(HTMLButtonElement | null)[]>([]);
  const mosaicHeadingRef = useRef<HTMLDivElement>(null);

  const [activeCategory, setActiveCategory] = useState<TourCategory>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');

  useLayoutEffect(() => {
    const section = mosaicSectionRef.current;
    const pin = mosaicPinRef.current;
    const tiles = mosaicTilesRef.current.filter(Boolean) as HTMLButtonElement[];
    if (!section || !pin || tiles.length === 0) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const compact = window.innerWidth < 850;

      const mosaicTl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => (compact ? '+=110%' : '+=185%'),
          scrub: 1.05,
          pin,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tiles.forEach((tile, i) => {
        const x = compact
          ? i % 2 === 0
            ? -36
            : 36
          : ((i % 4) - 1.5) * 195;
        const y = compact
          ? Math.floor(i / 2) % 2 === 0
            ? -28
            : 28
          : i < 4
            ? -180
            : 180;

        mosaicTl.fromTo(
          tile,
          { x, y, scale: 0.78, opacity: 0.35, rotation: i % 2 ? -6 : 6 },
          { x: 0, y: 0, scale: 1, opacity: 1, rotation: 0, duration: 1.25, ease: 'power2.out' },
          i * 0.075
        );
      });

      if (mosaicHeadingRef.current) {
        mosaicTl
          .fromTo(
            mosaicHeadingRef.current,
            { opacity: 0, scale: compact ? 1.08 : 1.32, y: compact ? 10 : 34 },
            { opacity: 1, scale: 1, y: 0, duration: 0.6 },
            0.55
          )
          .to(
            mosaicHeadingRef.current,
            { scale: compact ? 1.02 : 1.04, duration: 0.65 },
            1.35
          );
      }
    });

    return () => mm.revert();
  }, []);

  const filteredTours = useMemo(() => {
    const base =
      activeCategory === 'all'
        ? [...TOURS]
        : TOURS.filter((tour) => tour.category === activeCategory);

    if (sortOrder === 'price-asc') {
      base.sort((a, b) => a.startingPriceUsd - b.startingPriceUsd);
    } else if (sortOrder === 'price-desc') {
      base.sort((a, b) => b.startingPriceUsd - a.startingPriceUsd);
    }
    return base;
  }, [activeCategory, sortOrder]);

  return (
    <section
      id="journeys"
      aria-labelledby="journeys-heading"
      className="bg-[var(--pa-obsidian)] text-white"
    >
      {/* Scene 4A: Pinned 8-Tile Staggered Mosaic Wall */}
      <div ref={mosaicSectionRef} className="relative bg-[var(--pa-obsidian)]">
        <div
          ref={mosaicPinRef}
          className="relative h-[100svh] min-h-[600px] overflow-hidden bg-[var(--pa-navy-deep)] flex items-center justify-center"
        >
          <div className="w-full h-full max-w-[1600px] mx-auto px-4 md:px-10 py-10 grid grid-cols-2 md:grid-cols-4 grid-rows-4 md:grid-rows-2 gap-3 md:gap-4">
            {TOURS.slice(0, 8).map((tour, i) => {
              const verticalOffset =
                i === 1 || i === 3 || i === 5
                  ? 'md:-translate-y-6'
                  : i === 2 || i === 4 || i === 6
                    ? 'md:translate-y-4'
                    : '';
              return (
                <button
                  key={tour.id}
                  ref={(el) => {
                    mosaicTilesRef.current[i] = el;
                  }}
                  type="button"
                  onClick={() => onSelectTour(tour)}
                  aria-label={`View ${tour.title} details`}
                  className={`group relative overflow-hidden rounded-2xl bg-[var(--pa-charcoal)] text-left focus-visible:outline-2 focus-visible:outline-white ${verticalOffset}`}
                >
                  <Image
                    src={tour.image}
                    alt={tour.imageAlt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover saturate-[0.82] transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                  />
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                    <div>
                      <span className="block text-xs font-semibold text-white">
                        {tour.shortTitle}
                      </span>
                      <span className="block font-mono-num text-[11px] text-white/85 tabular-nums">
                        From US${tour.startingPriceUsd.toLocaleString()}
                      </span>
                    </div>
                    <span className="text-[11px] text-[var(--pa-champagne)] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap inline-flex items-center gap-1">
                      <span>View</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            ref={mosaicHeadingRef}
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center px-6 z-20"
          >
            <h2 className="font-display text-[clamp(3.25rem,9vw,8.5rem)] leading-[0.9] font-semibold text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.75)]">
              Our journeys
            </h2>
            <p className="mt-2 text-xs md:text-sm font-medium text-white/90 tracking-wide drop-shadow">
              Discover Namibia with ProAvia
            </p>
          </div>
        </div>
      </div>

      {/* Scene 4B: Interactive Tour Directory & Filter Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 md:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/15">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[var(--pa-champagne)] mb-3">
              Tours and expeditions
            </p>
            <h2
              id="journeys-heading"
              className="font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-semibold text-white text-balance"
            >
              Choose a guided tour or plan your own route.
            </h2>
          </div>

          <label className="flex items-center gap-2.5 text-sm text-white/85 self-start lg:self-end">
            <span className="whitespace-nowrap">Sort by</span>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as SortOrder)}
              className="min-h-[44px] bg-[var(--pa-navy-brand)]/80 backdrop-blur-md text-white text-sm rounded-full px-4 py-2 focus-visible:outline-2 focus-visible:outline-[var(--pa-champagne)]"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price, low to high</option>
              <option value="price-desc">Price, high to low</option>
            </select>
          </label>
        </div>

        {/* Frosted Glass Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter experiences by category"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const selected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveCategory(category.id)}
                className={`min-h-[44px] px-5 py-2.5 text-xs md:text-sm font-medium rounded-full transition-all duration-150 whitespace-nowrap shrink-0 ${
                  selected
                    ? 'bg-[var(--pa-navy-hover)] text-white shadow-[0_8px_20px_rgba(7,27,43,0.4)]'
                    : 'bg-white/10 text-white/85 hover:text-white hover:bg-white/18 backdrop-blur-md'
                }`}
              >
                {category.label}
              </button>
            );
          })}
          <span className="ml-auto text-xs text-white/75 tabular-nums">
            Showing {filteredTours.length} of {TOURS.length} experiences
          </span>
        </div>

        {/* Single-Surface Edge-to-Edge Cards Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTours.map((tour, index) => {
            const isFeature = activeCategory === 'all' && sortOrder === 'featured' && index === 0;
            return (
              <article
                key={tour.id}
                className={`group flex flex-col justify-between bg-[var(--pa-charcoal)] border border-white/12 rounded-2xl overflow-hidden transition-colors duration-200 hover:border-white/25 ${
                  isFeature ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectTour(tour)}
                    aria-label={`Inspect ${tour.title} details`}
                    className={`relative block w-full overflow-hidden bg-[var(--pa-navy-deep)] ${
                      isFeature ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <Image
                      src={tour.image}
                      alt={tour.imageAlt}
                      fill
                      sizes={isFeature ? '(max-width: 1024px) 100vw, 50vw' : '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw'}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="p-5 md:p-6">
                    <p className="text-xs text-[var(--pa-champagne)] flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span>{tour.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{tour.duration}</span>
                    </p>

                    <h3 className="mt-2 font-display text-2xl font-semibold text-white leading-snug">
                      <button
                        type="button"
                        onClick={() => onSelectTour(tour)}
                        className="text-left hover:text-[var(--pa-champagne)] transition-colors"
                      >
                        {tour.title}
                      </button>
                    </h3>

                    <p className="mt-2 text-sm text-white/80 leading-relaxed">
                      {tour.summary}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 md:px-6 md:pb-6 pt-3 border-t border-white/12 flex items-center justify-between gap-3">
                  <div>
                    <span className="block text-xs text-white/70">Starting from</span>
                    <span className="font-mono-num text-base font-medium text-white tabular-nums">
                      US${tour.startingPriceUsd.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectTour(tour)}
                      className="min-h-[44px] px-4 py-2 text-xs font-medium text-white/95 bg-white/12 hover:bg-white/22 backdrop-blur-md rounded-full transition-colors whitespace-nowrap shrink-0"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onRequestBooking(tour)}
                      className={`${BTN.ivory} min-h-[44px] px-4 py-2 text-xs`}
                    >
                      <span>Book</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-white/75">
            Starting prices are in US dollars. ProAvia confirms final pricing, inclusions, and availability before payment.
          </p>
          <Link
            href="/services/tours/"
            className={`${BTN.outlineDark} min-h-[44px] px-5 py-2.5 text-xs`}
          >
            <span>Open full tour directory</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
