'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ArrowDown, Pause, Play } from 'lucide-react';
import { MEDIA, PROAVIA_CONTACT } from '../data/proaviaData';
import { BTN } from '../styles/tokens';

interface HeroSectionProps {
  onOpenQuote: (subject?: string) => void;
}

export function HeroSection({ onOpenQuote }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLSpanElement>(null);

  const [videoReady, setVideoReady] = useState(false);
  const [manualPause, setManualPause] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      const entrance = gsap.timeline({ delay: 0.15 });
      entrance
        .fromTo(
          eyebrowRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }
        )
        .fromTo(
          headlineRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.72, ease: 'power3.out' },
          '-=0.32'
        )
        .fromTo(
          sublineRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' },
          '-=0.38'
        )
        .fromTo(
          actionsRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' },
          '-=0.36'
        )
        .fromTo(
          taglineRef.current,
          { opacity: 0, y: 10 },
          { opacity: 0.9, y: 0, duration: 0.55, ease: 'power2.out' },
          '-=0.3'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    video.muted = true;
    video.loop = true;
    video.playbackRate = 1.25;

    const onReady = () => setVideoReady(true);
    video.addEventListener('canplay', onReady);
    video.addEventListener('playing', onReady);

    video.play().catch(() => {});

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) {
          video.pause();
        } else if (!manualPause) {
          video.play().catch(() => {});
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(section);

    return () => {
      video.removeEventListener('canplay', onReady);
      video.removeEventListener('playing', onReady);
      observer.disconnect();
    };
  }, [manualPause]);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (manualPause) {
      setManualPause(false);
      video.play().catch(() => {});
    } else {
      setManualPause(true);
      video.pause();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-labelledby="hero-heading"
      className="relative h-[100svh] min-h-[620px] flex items-center justify-center bg-[var(--pa-obsidian)] text-white overflow-hidden"
    >
      {/* Priority Next Image Poster + Live FPV Aerial Drone Video */}
      <div className="absolute inset-0">
        <Image
          src={MEDIA.heroPoster}
          alt="Aerial drone view of the Namibian desert and Atlantic coast"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center saturate-[0.88] contrast-[1.03]"
        />
        <video
          ref={videoRef}
          aria-hidden="true"
          muted
          loop
          playsInline
          preload="metadata"
          poster={MEDIA.heroPoster}
          className={`absolute inset-0 w-full h-full object-cover object-center scale-[1.06] saturate-[0.86] contrast-[1.08] transition-opacity duration-700 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src={MEDIA.heroVideo} type="video/mp4" />
        </video>
      </div>

      {/* Measured Dual-Axis Navy-Obsidian Contrast Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[var(--pa-navy-deep)]/55 via-[var(--pa-navy)]/25 to-[var(--pa-navy-deep)]/78"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[var(--pa-navy-deep)]/45 via-transparent to-[var(--pa-navy-deep)]/40"
      />

      {/* Centered Monumental Statement with Balanced Laptop Side-Rail Clearance */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-10 lg:pl-[248px] lg:pr-12 xl:px-[264px] pb-16 sm:pb-14 text-center flex flex-col items-center">
        <p
          ref={eyebrowRef}
          className="text-xs font-semibold tracking-[0.12em] text-[var(--pa-champagne)] mb-5 md:mb-8"
        >
          <span>Nationwide Across Namibia · Etosha · Coast · Desert</span>
          <span aria-hidden="true" className="block w-20 h-[1px] mx-auto mt-2.5 pa-gold-line opacity-85" />
        </p>

        <h1
          ref={headlineRef}
          id="hero-heading"
          className="font-display text-[clamp(2.45rem,4.7vw,4.7rem)] leading-[1.01] font-semibold text-white text-balance max-w-4xl drop-shadow-[0_3px_22px_rgba(4,17,29,0.58)]"
        >
          Discover Namibia. Every tour, 4x4, and transfer in one plan.
        </h1>

        <p
          ref={sublineRef}
          className="mt-5 text-sm md:text-base text-white/90 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 max-w-2xl"
        >
          <span>Etosha safaris</span>
          <span aria-hidden="true">·</span>
          <span>Sandwich Harbour 4x4</span>
          <span aria-hidden="true">·</span>
          <span>VIP &amp; staff transport</span>
          <span aria-hidden="true">·</span>
          <span>Unbranded 4x4 hire</span>
          <span aria-hidden="true">·</span>
          <span>All 14 regions</span>
        </p>

        <div
          ref={actionsRef}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <button
            type="button"
            onClick={() => onOpenQuote('General Namibia travel quote')}
            className={`${BTN.ivory} min-h-[48px] px-7 py-3 text-xs sm:text-sm`}
          >
            Get my trip quote
          </button>

          <a
            href="#services"
            className={`${BTN.ghostDark} min-h-[48px] px-6 py-3 text-xs sm:text-sm`}
          >
            See tours and 4x4s
          </a>
        </div>
      </div>

      {/* Bottom Borderless Glass Controls & Official Tagline */}
      <div className="absolute inset-x-0 bottom-4 sm:bottom-5 z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={toggleVideo}
          aria-label={manualPause ? 'Play hero film' : 'Pause hero film'}
          className="inline-flex items-center gap-2 rounded-full min-h-[44px] bg-[var(--pa-navy)]/72 hover:bg-[var(--pa-navy)]/90 backdrop-blur-xl px-4 py-2 text-xs font-semibold tracking-wider text-white/95 hover:text-[var(--pa-champagne)] transition-colors whitespace-nowrap shrink-0"
        >
          {manualPause ? <Play className="w-3.5 h-3.5 text-[var(--pa-champagne)]" /> : <Pause className="w-3.5 h-3.5 text-[var(--pa-champagne)]" />}
          <span>{manualPause ? 'Play film' : 'Pause film'}</span>
        </button>

        <span
          ref={taglineRef}
          className="hidden sm:inline-block text-xs font-semibold tracking-[0.14em] uppercase text-[var(--pa-champagne)]"
        >
          {PROAVIA_CONTACT.tagline}
        </span>

        <a
          href="#transition"
          className="inline-flex items-center gap-1.5 rounded-full min-h-[44px] bg-[var(--pa-navy)]/72 hover:bg-[var(--pa-navy)]/90 backdrop-blur-xl px-4 py-2 text-xs font-semibold tracking-wider text-white/95 hover:text-[var(--pa-champagne)] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="w-3.5 h-3.5 pa-scroll-glide text-[var(--pa-champagne)]" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
