'use client';

import { useLayoutEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { MEDIA, PROAVIA_CONTACT } from '../data/proaviaData';
import { BTN } from '../styles/tokens';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const claimRef = useRef<HTMLHeadingElement>(null);
  const momentOneRef = useRef<HTMLElement>(null);
  const momentTwoRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (claimRef.current) {
        gsap.fromTo(
          claimRef.current,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 72%',
              once: true,
            },
          }
        );
      }

      if (momentOneRef.current) {
        gsap.fromTo(
          momentOneRef.current,
          { x: 90, y: 60, opacity: 0.2 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: momentOneRef.current,
              start: 'top 85%',
              end: 'top 32%',
              scrub: 1,
            },
          }
        );
      }

      if (momentTwoRef.current) {
        gsap.fromTo(
          momentTwoRef.current,
          { x: -90, y: 70, opacity: 0.2 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: momentTwoRef.current,
              start: 'top 85%',
              end: 'top 32%',
              scrub: 1,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="bg-[var(--pa-paper)] text-[var(--pa-ink)] py-16 md:py-24 overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Top Index & Centered Editorial Claim */}
        <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-[var(--pa-ink-muted)]">
          <span>Why ProAvia</span>
          <span>All 14 Regions · Namibia</span>
        </div>

        <h2
          ref={claimRef}
          id="about-heading"
          className="mt-9 mb-12 mx-auto max-w-4xl text-center font-display text-[clamp(1.9rem,3.3vw,3.15rem)] leading-[1.08] font-semibold text-[var(--pa-navy)] text-balance"
        >
          <span className="block text-xs font-sans font-semibold tracking-[0.12em] text-[var(--pa-gold-accessible)] mb-3">
            Local expertise
          </span>
          Etosha safaris, guided tours, unbranded 4x4s, and VIP & staff logistics arranged nationwide across Namibia.
        </h2>

        {/* 3-Column Editorial Moments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-6 lg:gap-8">
          <figure ref={momentOneRef} className="m-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--pa-charcoal)]">
              <Image
                src={MEDIA.catamaran}
                alt="Guests on a catamaran excursion in Namibia"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs font-semibold text-[var(--pa-ink)] leading-snug">
              Walvis Bay catamaran cruises for private groups.
            </figcaption>
          </figure>

          <figure ref={momentTwoRef} className="m-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--pa-charcoal)]">
              <Image
                src={MEDIA.spitzkoppeSunset}
                alt="Traveller overlooking Spitzkoppe at sunset"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs font-semibold text-[var(--pa-ink)] leading-snug">
              Guided desert trips to Spitzkoppe and Sossusvlei.
            </figcaption>
          </figure>

          <div className="flex flex-col gap-5 p-2 md:p-4">
            <div>
              <span className="block text-xs font-semibold tracking-wider text-[var(--pa-gold-accessible)] mb-1">
                Nationwide operations
              </span>
              <p className="text-sm text-[var(--pa-ink-muted)] leading-relaxed">
                Headquartered in Walvis Bay with operations serving Etosha, Windhoek, Sossusvlei, Damaraland, Zambezi, and every corner of Namibia.
              </p>
            </div>
            <div>
              <span className="block text-xs font-semibold tracking-wider text-[var(--pa-gold-accessible)] mb-1">
                Your pace
              </span>
              <p className="text-sm text-[var(--pa-ink-muted)] leading-relaxed">
                Travel arranged around your dates and priorities, with direct team support throughout your trip.
              </p>
            </div>
          </div>
        </div>

        {/* Credentials and Group Travel Trustline */}
        <div className="mt-10 pt-8 border-t border-[var(--pa-border)] flex flex-wrap items-center justify-between gap-6">
          <div>
            <span className="block text-xs font-semibold tracking-wider text-[var(--pa-gold-accessible)]">
              {PROAVIA_CONTACT.ntbCategory}
            </span>
            <strong className="mt-1 block text-sm md:text-base font-semibold text-[var(--pa-navy)]">
              ProAvia operates as {PROAVIA_CONTACT.legalName}, a female-owned Namibian company.
            </strong>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/services/corporate/"
              className={`${BTN.outlineNavy} min-h-[44px] px-5 py-2 text-xs`}
            >
              <span>VIP, staff &amp; corporate</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <Link
              href="/about/"
              className={`${BTN.outlineLight} min-h-[44px] px-5 py-2 text-xs`}
            >
              About ProAvia
            </Link>

            <Link
              href="/contact/"
              className={`${BTN.outlineLight} min-h-[44px] px-5 py-2 text-xs`}
            >
              Contact our team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
