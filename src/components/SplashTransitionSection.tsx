'use client';

import { useLayoutEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MEDIA } from '../data/proaviaData';

gsap.registerPlugin(ScrollTrigger);

export function SplashTransitionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLElement>(null);
  const mediaOneWrapRef = useRef<HTMLDivElement>(null);
  const mediaTwoWrapRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const ivoryCurtainRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    if (!section || !pin) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const compact = window.innerWidth < 768;

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => (compact ? '+=115%' : '+=240%'),
          scrub: 1.05,
          pin,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        windowRef.current,
        {
          clipPath: compact ? 'inset(0% 44% 0% 44% round 20px)' : 'inset(0% 48% 0% 48% round 28px)',
          opacity: 0.35,
          scale: 0.96,
        },
        {
          clipPath: compact ? 'inset(24% 12% 24% 12% round 20px)' : 'inset(28% 35% 28% 35% round 28px)',
          opacity: 1,
          scale: 1,
          duration: 0.55,
        },
        0
      )
        .to(
          windowRef.current,
          {
            clipPath: compact ? 'inset(14% 0% 14% 0% round 20px)' : 'inset(0% 0% 0% 0% round 28px)',
            duration: 0.8,
          },
          0.53
        )
        .fromTo(
          mediaOneWrapRef.current,
          { scale: 1.24 },
          { scale: 1, duration: 1.0 },
          0.2
        )
        .fromTo(
          mediaTwoWrapRef.current,
          { opacity: 0, scale: 1.22 },
          { opacity: 1, scale: 1, duration: 0.46 },
          1.12
        )
        .fromTo(
          headlineRef.current,
          { opacity: 0, scale: 0.84, y: 0 },
          { opacity: 1, scale: 1, y: 0, duration: 0.55 },
          1.18
        )
        .to(headlineRef.current, { opacity: 0, duration: 0.3 }, 1.91)
        .fromTo(
          ivoryCurtainRef.current,
          { clipPath: 'inset(0 50% 0 50%)' },
          { clipPath: 'inset(0 0% 0 0%)', duration: 0.78 },
          2.0
        );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="transition"
      aria-label="Discover the ProAvia perspective"
      className="relative bg-[var(--pa-navy)] text-white"
    >
      <div
        ref={pinRef}
        className="relative h-[100svh] min-h-[620px] bg-gradient-to-b from-[var(--pa-navy)] via-[var(--pa-navy-brand)] to-[var(--pa-navy-deep)] overflow-hidden isolate flex items-center justify-center"
      >
        {/* Ambient Navy-Champagne Breathing Radial Aura */}
        <div
          aria-hidden="true"
          className="pa-navy-aura absolute w-[78vw] max-w-[900px] aspect-square rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(230,196,134,0.18) 0%, rgba(181,141,61,0.08) 38%, rgba(7,27,43,0) 70%)',
          }}
        />

        {/* Compositor-Only Expanding Photo Window (Clip-Path + GPU Transform Scale, Zero Reflow) */}
        <figure
          ref={windowRef}
          className="relative w-[88vw] h-[78vh] rounded-2xl md:rounded-[28px] overflow-hidden bg-[var(--pa-navy-brand)] ring-1 ring-[var(--pa-champagne)]/35 shadow-[0_26px_70px_rgba(4,17,29,0.55)]"
        >
          <div ref={mediaOneWrapRef} className="absolute inset-0 will-change-transform">
            <Image
              src={MEDIA.sandwichHarbour}
              alt="Golden dunes meet the Atlantic at Sandwich Harbour"
              fill
              sizes="88vw"
              className="object-cover object-[50%_48%]"
            />
          </div>
          <div ref={mediaTwoWrapRef} className="absolute inset-0 opacity-0 will-change-transform">
            <Image
              src={MEDIA.spitzkoppeArch}
              alt=""
              aria-hidden="true"
              fill
              sizes="88vw"
              className="object-cover object-[50%_48%]"
            />
          </div>
          {/* Radial Contrast Vignette */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at 50% 48%, rgba(4,17,29,0.58) 0%, rgba(4,17,29,0.42) 48%, rgba(4,17,29,0.12) 100%)',
            }}
          />
        </figure>

        {/* Center Monumental Statement */}
        <div
          ref={headlineRef}
          className="absolute inset-x-0 top-[48%] -translate-y-1/2 px-6 text-center pointer-events-none z-20"
        >
          <h2 className="font-display text-[clamp(2.6rem,6.8vw,6.25rem)] leading-[0.94] font-semibold text-[var(--pa-ivory)] text-balance max-w-4xl mx-auto drop-shadow-[0_4px_24px_rgba(4,17,29,0.65)]">
            Explore Walvis Bay, Spitzkoppe, and Etosha.
          </h2>
        </div>

        <span className="absolute left-6 lg:left-14 bottom-6 text-xs font-medium tracking-wider text-[var(--pa-champagne)] z-20">
          Direct local coordination
        </span>

        {/* Split-Curtain Warm Ivory Reveal */}
        <div
          ref={ivoryCurtainRef}
          className="absolute inset-0 bg-[var(--pa-paper)] text-[var(--pa-ink)] flex flex-col items-center justify-center gap-5 px-6 text-center z-30 pointer-events-none"
          style={{ clipPath: 'inset(0 50% 0 50%)' }}
        >
          <p className="text-xs font-semibold tracking-[0.12em] text-[var(--pa-navy)]">
            Where every trip begins
          </p>
          <h2 className="font-display text-[clamp(2.5rem,5.7vw,5.4rem)] leading-[0.98] font-semibold text-[var(--pa-ink)] text-balance max-w-4xl">
            Namibia, planned properly.
          </h2>
        </div>
      </div>
    </section>
  );
}
