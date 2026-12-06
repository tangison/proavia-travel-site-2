'use client';

import { useLayoutEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MEDIA } from '../data/proaviaData';
import { BTN } from '../styles/tokens';

gsap.registerPlugin(ScrollTrigger);

interface MetricsShowcaseSectionProps {
  onOpenQuote: (subject?: string) => void;
}

export function MetricsShowcaseSection({ onOpenQuote }: MetricsShowcaseSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const imgOneWrapRef = useRef<HTMLDivElement>(null);
  const imgTwoWrapRef = useRef<HTMLDivElement>(null);
  const blocksRef = useRef<(HTMLDivElement | null)[]>([]);
  const storyRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const blocks = blocksRef.current.filter(Boolean) as HTMLDivElement[];
    if (!section || !pin || blocks.length === 0) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const compact = window.innerWidth < 850;

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => (compact ? '+=95%' : '+=175%'),
          scrub: 1,
          pin,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        blocks,
        { opacity: 0, yPercent: 60 },
        { opacity: 1, yPercent: 0, stagger: 0.16, duration: 0.78 },
        0
      )
        .fromTo(
          imgOneWrapRef.current,
          { scale: 1.15 },
          { scale: 1, duration: 1.35 },
          0
        )
        .to(
          imgTwoWrapRef.current,
          { opacity: 1, duration: 0.62 },
          1.0
        )
        .fromTo(
          storyRef.current,
          { opacity: 0, yPercent: 55 },
          { opacity: 1, yPercent: 0, duration: 0.65 },
          0.48
        );
    });

    return () => mm.revert();
  }, []);

  const metrics = [
    {
      eyebrow: 'Practical travel services',
      value: '08',
      title: 'Travel services',
      detail: 'Guided tours, airport transfers, 4x4 car hire, stays, flights, and visa guidance.',
    },
    {
      eyebrow: 'Nationwide coverage',
      value: '14',
      title: 'Namibian regions',
      detail: 'Operating everywhere across Namibia—from Etosha, Zambezi, and Damaraland to Windhoek, Sossusvlei, Fish River Canyon, and the coast.',
    },
    {
      eyebrow: 'Direct accountability',
      value: '01',
      title: 'Local travel team',
      detail: 'One local team coordinating every part of your Namibian trip.',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="facts"
      aria-label="ProAvia by the numbers"
      className="relative bg-[var(--pa-navy)] text-white"
    >
      <div
        ref={pinRef}
        className="relative min-h-[100svh] overflow-hidden flex flex-col justify-between px-6 lg:px-10 py-20 md:py-24"
      >
        {/* Crossfading Backdrops */}
        <div className="absolute inset-0">
          <div ref={imgOneWrapRef} className="absolute inset-0 will-change-transform">
            <Image
              src={MEDIA.sandwichHarbour}
              alt="Aerial view of Sandwich Harbour dunes meeting the Atlantic Ocean"
              fill
              sizes="100vw"
              className="object-cover object-[50%_60%]"
            />
          </div>
          <div ref={imgTwoWrapRef} className="absolute inset-0 opacity-0 will-change-transform">
            <Image
              src={MEDIA.etosha}
              alt=""
              aria-hidden="true"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[var(--pa-navy-deep)]/82 via-[var(--pa-navy)]/48 to-[var(--pa-navy-deep)]/92"
          />
        </div>

        {/* Top 3-Column Metrics Grid */}
        <div className="relative z-10 max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 pt-4">
          {metrics.map((m, idx) => (
            <div
              key={m.title}
              ref={(el) => {
                blocksRef.current[idx] = el;
              }}
              className="flex flex-col gap-2 max-w-xs"
            >
              <span className="text-xs font-medium text-[var(--pa-champagne)]">{m.eyebrow}</span>
              <strong className="font-display text-[clamp(4.5rem,9vw,8.5rem)] leading-[0.82] font-semibold text-white tabular-nums">
                {m.value}
              </strong>
              <span className="text-sm font-semibold text-white tracking-wide mt-1">
                {m.title}
              </span>
              <p className="text-xs md:text-sm text-white/85 leading-relaxed">
                {m.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Narrative Anchor */}
        <div
          ref={storyRef}
          className="relative z-10 max-w-7xl w-full mx-auto pt-12 flex flex-col md:flex-row md:items-end justify-between gap-6 border-t border-white/20"
        >
          <div className="max-w-2xl">
            <span className="block text-xs font-semibold text-[var(--pa-champagne)] mb-2">
              Nationwide Namibia dispatch
            </span>
            <p className="font-display text-2xl md:text-4xl font-semibold text-white leading-snug">
              Combine Etosha safaris, guided tours, unbranded 4x4s, and VIP or staff shuttles across Namibia in one written quote.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenQuote('Custom Namibia trip quote')}
            className={`self-start md:self-end ${BTN.gold} min-h-[48px] px-7 py-3.5 text-sm`}
          >
            Get my trip quote
          </button>
        </div>
      </div>
    </section>
  );
}
