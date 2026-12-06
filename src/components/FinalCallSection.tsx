'use client';

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROAVIA_CONTACT } from '../data/proaviaData';
import { BTN } from '../styles/tokens';

gsap.registerPlugin(ScrollTrigger);

interface FinalCallSectionProps {
  onOpenQuote: (subject?: string) => void;
}

export function FinalCallSection({ onOpenQuote }: FinalCallSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    if (!section || !pin) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const compact = window.innerWidth < 850;
      const finale = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => (compact ? '+=75%' : '+=145%'),
          scrub: 1.1,
          pin,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      finale
        .fromTo(eyebrowRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.25 }, 0)
        .fromTo(
          headingRef.current,
          { opacity: 0, scale: compact ? 1.08 : 1.4, yPercent: compact ? 12 : 40 },
          { opacity: 1, scale: 1, yPercent: 0, duration: 0.95 },
          0.06
        )
        .fromTo(copyRef.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.5 }, 0.55)
        .fromTo(actionsRef.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.45 }, 0.8);
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="finale"
      aria-label="Start planning your Namibia journey"
      className="relative bg-gradient-to-b from-[var(--pa-navy)] via-[var(--pa-navy-brand)] to-[var(--pa-obsidian)] text-white overflow-hidden"
    >
      <div
        ref={pinRef}
        className="relative min-h-[90svh] flex flex-col items-center justify-center text-center px-6 lg:px-10 py-24 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pa-navy-aura absolute w-[76vw] max-w-[860px] aspect-square rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(230,196,134,0.18) 0%, rgba(181,141,61,0.07) 42%, rgba(7,27,43,0) 70%)',
          }}
        />

        <span
          ref={eyebrowRef}
          className="relative z-10 text-xs md:text-sm font-semibold text-[var(--pa-champagne)] tracking-[0.12em] mb-5"
        >
          Nationwide Namibia booking, VIP &amp; staff desk
          <span aria-hidden="true" className="block w-24 h-[1px] mx-auto mt-2.5 pa-gold-line opacity-85" />
        </span>

        <h2
          ref={headingRef}
          className="relative z-10 font-display text-[clamp(2.75rem,6.8vw,6.25rem)] leading-[0.95] font-semibold text-white text-balance max-w-4xl"
        >
          Confirm your Namibia dates and vehicles.
        </h2>

        <p
          ref={copyRef}
          className="relative z-10 mt-6 text-base md:text-lg text-[var(--pa-sand)] max-w-xl leading-relaxed"
        >
          Send your arrival airport, dates, and group size. Our team checks live availability and sends written pricing before any payment.
        </p>

        <div
          ref={actionsRef}
          className="relative z-10 mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => onOpenQuote('Confirm Namibia dates and vehicles')}
            className={`${BTN.navyOnIvory} min-h-[48px] px-7 py-3 text-sm`}
          >
            Get my written quote
          </button>
          <a
            href={PROAVIA_CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`${BTN.outlineDark} min-h-[48px] px-7 py-3 text-sm`}
          >
            Message on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
