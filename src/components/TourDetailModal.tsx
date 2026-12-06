'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check, MapPin, Clock, X } from 'lucide-react';
import type { TourItem } from '../data/proaviaData';
import { useAccessibleModal } from '../lib/useAccessibleModal';
import { BTN } from '../styles/tokens';

interface TourDetailModalProps {
  tour: TourItem | null;
  onClose: () => void;
  onBookTour: (tour: TourItem) => void;
}

export function TourDetailModal({
  tour,
  onClose,
  onBookTour,
}: TourDetailModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useAccessibleModal(Boolean(tour), dialogRef, onClose, closeBtnRef);

  if (!tour) return null;

  return (
    <div
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-labelledby="tour-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        data-lenis-prevent
        tabIndex={-1}
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto overscroll-contain bg-[var(--pa-paper)] text-[var(--pa-ink)] rounded-2xl md:rounded-[28px] border border-[var(--pa-border)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] bg-[var(--pa-charcoal)] overflow-hidden">
          <Image
            src={tour.image}
            alt={tour.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
          <button
            ref={closeBtnRef}
            type="button"
            aria-label="Close tour details"
            onClick={onClose}
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-[var(--pa-navy-deep)]/85 hover:bg-[var(--pa-navy-deep)] text-white flex items-center justify-center transition-colors shadow-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-8">
          <p className="text-xs font-semibold text-[var(--pa-gold-accessible)] flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>{tour.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{tour.duration}</span>
          </p>

          <h2
            id="tour-modal-title"
            className="mt-2 font-display text-3xl md:text-4xl font-semibold text-[var(--pa-navy)]"
          >
            {tour.title}
          </h2>

          <div className="mt-4 flex flex-wrap items-center gap-6 text-xs text-[var(--pa-ink-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[var(--pa-navy)]" />
              Departs {tour.departureHub}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[var(--pa-navy)]" />
              {tour.duration}
            </span>
          </div>

          <p className="mt-5 text-sm md:text-base text-[var(--pa-ink)] leading-relaxed">
            {tour.description}
          </p>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[var(--pa-border)]">
            <div>
              <h3 className="text-xs font-semibold text-[var(--pa-navy)] mb-3">
                Experience highlights
              </h3>
              <ul className="space-y-2 text-sm text-[var(--pa-ink-muted)]">
                {tour.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[var(--pa-gold-accessible)] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[var(--pa-navy)] mb-3">
                Included arrangements
              </h3>
              <ul className="space-y-2 text-sm text-[var(--pa-ink-muted)]">
                {tour.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[var(--pa-navy)] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[var(--pa-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="block text-xs text-[var(--pa-ink-muted)]">Starting rate per person</span>
              <span className="font-mono-num text-2xl font-semibold text-[var(--pa-navy)] tabular-nums">
                US${tour.startingPriceUsd.toLocaleString()}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={tour.route}
                onClick={() => onClose()}
                className={`${BTN.outlineNavy} min-h-[44px] px-5 py-2.5 text-sm`}
              >
                Full itinerary page
              </Link>
              <button
                type="button"
                onClick={onClose}
                className={`${BTN.outlineLight} min-h-[44px] px-5 py-2.5 text-sm`}
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => onBookTour(tour)}
                className={`${BTN.primary} min-h-[44px] px-6 py-2.5 text-sm`}
              >
                Request booking
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
