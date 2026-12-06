'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { EXPERIENCE_FAQS, MEDIA, PROAVIA_CONTACT } from '../data/proaviaData';
import { useAccessibleModal } from '../lib/useAccessibleModal';
import { BTN } from '../styles/tokens';

interface ExperiencesPageProps {
  onOpenQuote: (subject?: string) => void;
}

interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  route: string;
  ctaLabel: string;
  image: string;
  alt: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'sandwich-harbour',
    title: 'Sandwich Harbour',
    caption: 'Coastal sand dunes meet the Atlantic surf south of Walvis Bay.',
    route: '/services/tours/sandwich-harbour/',
    ctaLabel: 'Explore this experience',
    image: MEDIA.sandwichHarbour,
    alt: 'Aerial view of Sandwich Harbour sand dunes meeting the Atlantic Ocean',
  },
  {
    id: 'catamaran',
    title: 'Catamaran excursion',
    caption: 'Morning cruises on Walvis Bay lagoon past Cape fur seals and pelicans.',
    route: '/services/tours/atlantic-catamaran/',
    ctaLabel: 'Explore this experience',
    image: MEDIA.catamaran,
    alt: 'Travellers enjoying a catamaran cruise in Walvis Bay harbour',
  },
  {
    id: 'spitzkoppe',
    title: 'Spitzkoppe',
    caption: 'Red granite domes and natural rock arches across the Erongo plains.',
    route: '/services/tours/spitzkoppe/',
    ctaLabel: 'Explore this experience',
    image: MEDIA.spitzkoppeArch,
    alt: 'Traveller under the natural granite arch at Spitzkoppe',
  },
  {
    id: 'etosha-wildlife',
    title: 'Etosha National Park safaris',
    caption: 'Private 4x4 waterhole game drives and multi-day safaris across Etosha.',
    route: '/services/tours/etosha-safari/',
    ctaLabel: 'Explore Etosha safaris',
    image: MEDIA.etosha,
    alt: 'Elephant and zebras gathered beside an Etosha National Park waterhole',
  },
  {
    id: 'skeleton-coast',
    title: 'Skeleton Coast',
    caption: 'Coastal shipwrecks and the Cape Cross fur seal reserve.',
    route: '/services/tours/skeleton-coast/',
    ctaLabel: 'Explore this experience',
    image: MEDIA.skeletonCoast,
    alt: 'Historic shipwreck on the misty Skeleton Coast beach',
  },
  {
    id: 'swakopmund',
    title: 'Swakopmund',
    caption: 'Swakopmund promenade, wooden jetty, and Mondesa heritage walks.',
    route: '/services/tours/swakopmund/',
    ctaLabel: 'Explore this experience',
    image: MEDIA.swakopmund,
    alt: 'Swakopmund wooden jetty stretching into the Atlantic at dusk',
  },
  {
    id: 'unbranded-fleet',
    title: 'Unbranded 4x4 touring fleet',
    caption: 'Pearl-white Toyota Fortuner 4x4s prepared for self-drive or chauffeur hire.',
    route: '/services/car-hire/',
    ctaLabel: 'Explore car hire',
    image: MEDIA.vehicleFortuner,
    alt: 'Unbranded Toyota Fortuner 4x4 touring SUV along the Namibian coast',
  },
  {
    id: 'coastal-lodges',
    title: 'Desert and coastal stays',
    caption: 'Boutique lodges and self-catering stays matched to your driving route.',
    route: '/services/accommodation/',
    ctaLabel: 'Explore accommodation',
    image: MEDIA.accommodation,
    alt: 'Sunlit Namibian boutique lodge suite opening toward desert dunes',
  },
  {
    id: 'moon-valley',
    title: 'Moon Valley and Welwitschia',
    caption: 'Eroded Swakop River canyons and ancient Welwitschia plants at sunset.',
    route: '/services/tours/moon-valley/',
    ctaLabel: 'Explore this experience',
    image: MEDIA.moonValley,
    alt: 'Group enjoying sunset vistas over Moon Valley in Namibia',
  },
];

export function ExperiencesPage({ onOpenQuote }: ExperiencesPageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useAccessibleModal(lightboxIndex !== null, lightboxRef, () => setLightboxIndex(null), closeBtnRef);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onArrowKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setLightboxIndex((i) => (i === null ? null : (i + 1) % GALLERY_ITEMS.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) =>
          i === null ? null : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', onArrowKey);
    return () => window.removeEventListener('keydown', onArrowKey);
  }, [lightboxIndex]);

  const activeItem = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <div className="bg-[var(--pa-paper)] text-[var(--pa-ink)]">
      {/* Hero */}
      <section
        data-page-hero
        className="relative min-h-[60svh] flex items-end bg-[var(--pa-obsidian)] text-white overflow-hidden"
      >
        <Image
          src={MEDIA.moonValley}
          alt="Travellers overlooking Moon Valley canyon in Namibia at sunset"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[var(--pa-navy-deep)]/92 via-[var(--pa-navy)]/50 to-[var(--pa-navy)]/30"
        />

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 sm:px-10 pt-24 pb-16 md:pb-20">
          <p className="text-xs font-semibold tracking-[0.1em] text-[var(--pa-champagne)] mb-3">
            Nationwide · All 14 Regions of Namibia
          </p>
          <h1 className="font-display text-[clamp(2.4rem,4.8vw,4.5rem)] leading-[1.03] font-semibold text-white text-balance max-w-3xl">
            Etosha safaris, desert routes, and local answers.
          </h1>
          <p className="mt-4 text-base md:text-lg text-white/85 max-w-2xl leading-relaxed">
            Browse photos from our wildlife, desert, and coastal routes across Namibia and read practical answers before booking leisure, VIP, or staff transport.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-[1240px] mx-auto px-6 sm:px-10 py-16 md:py-24 space-y-20">
        {/* Visual Gallery (Single-level edge-to-edge cards) */}
        <section aria-labelledby="gallery-heading">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[var(--pa-border)]">
            <div>
              <span className="block text-xs font-semibold tracking-[0.09em] text-[var(--pa-gold-accessible)] mb-2">
                Namibia route gallery
              </span>
              <h2 id="gallery-heading" className="font-display text-3xl md:text-4xl font-semibold text-[var(--pa-navy)]">
                Etosha wildlife, desert drives, and coastal routes across Namibia.
              </h2>
            </div>
            <p className="text-xs text-[var(--pa-ink-muted)]">Select any photograph to inspect details</p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_ITEMS.map((item, idx) => (
              <article
                key={item.id}
                className="pa-glass-card rounded-2xl overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Inspect ${item.title} photograph`}
                    className="relative block w-full aspect-[4/3] bg-[var(--pa-charcoal)] overflow-hidden text-left"
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                  </button>
                  <div className="p-5">
                    <h3 className="font-display text-2xl font-semibold text-[var(--pa-ink)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--pa-ink-muted)] leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <Link
                    href={item.route}
                    className={`${BTN.outlineNavy} min-h-[44px] px-4 py-2 text-xs`}
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section aria-labelledby="experiences-faq-heading" className="pt-12 border-t border-[var(--pa-border)]">
          <span className="block text-xs font-semibold tracking-[0.09em] text-[var(--pa-gold-accessible)] mb-2">
            Frequently asked questions
          </span>
          <h2 id="experiences-faq-heading" className="font-display text-3xl md:text-4xl font-semibold text-[var(--pa-navy)] mb-8">
            Practical answers before you book.
          </h2>

          <div className="divide-y divide-[var(--pa-border)] border-t border-b border-[var(--pa-border)]">
            {EXPERIENCE_FAQS.map((faq) => (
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

        {/* Bottom CTA */}
        <section className="pa-glass-card rounded-2xl p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold text-[var(--pa-navy)]">
              Plan your journey.
            </h2>
            <p className="mt-1.5 text-sm text-[var(--pa-ink-muted)]">
              Share your dates, group size, and requirements. Our team confirms live availability and current pricing.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenQuote('Namibia Experiences & Safari Quote')}
              className={`${BTN.primary} min-h-[46px] px-6 py-3 text-sm`}
            >
              Request a quote
            </button>
            <a
              href={PROAVIA_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BTN.outlineLight} min-h-[46px] px-6 py-3 text-sm`}
            >
              WhatsApp us
            </a>
          </div>
        </section>
      </div>

      {/* Accessible Focus-Trapped Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            ref={lightboxRef}
            data-lenis-prevent
            tabIndex={-1}
            className="relative w-full max-w-4xl bg-[var(--pa-obsidian)] border border-white/15 rounded-2xl md:rounded-[28px] overflow-hidden text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeBtnRef}
              type="button"
              aria-label="Close photograph"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-3 right-3 z-20 w-11 h-11 rounded-full bg-black/75 hover:bg-black text-white flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/10] bg-black">
              <Image
                src={activeItem.image}
                alt={activeItem.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
              <button
                type="button"
                aria-label="Previous photograph"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next photograph"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-semibold text-white">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-sm text-white/80">{activeItem.caption}</p>
              </div>
              <Link
                href={activeItem.route}
                onClick={() => setLightboxIndex(null)}
                className={`${BTN.primary} min-h-[44px] px-5 py-2.5 text-xs`}
              >
                <span>{activeItem.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
