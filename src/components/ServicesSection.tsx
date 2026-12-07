'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Compass, MapPin, MessageCircle } from 'lucide-react';
import { PROAVIA_CONTACT, SERVICE_DIVISIONS, TOURS, type ServiceOption } from '../data/proaviaData';
import { BTN } from '../styles/tokens';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  onRequestServiceQuote: (serviceTitle: string) => void;
}

export function ServicesSection({
  onRequestServiceQuote,
}: ServicesSectionProps) {
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSequenceActive, setIsSequenceActive] = useState(false);
  const jumpHandlerRef = useRef<((index: number) => void) | null>(null);

  useLayoutEffect(() => {
    const mq = window.matchMedia(
      '(min-width: 1024px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)'
    );
    const updateMatch = () => setIsSequenceActive(mq.matches);
    updateMatch();
    mq.addEventListener('change', updateMatch);
    return () => mq.removeEventListener('change', updateMatch);
  }, []);

  useLayoutEffect(() => {
    const pinWrap = pinWrapRef.current;
    const stage = stageRef.current;
    const progressEl = progressRef.current;
    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];

    if (!isSequenceActive || !pinWrap || !stage || cards.length !== SERVICE_DIVISIONS.length) {
      jumpHandlerRef.current = null;
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(cards.slice(1), { xPercent: 100 });

      const positions = [0];
      const thresholds: number[] = [];

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          id: 'proavia-service-sequence',
          trigger: pinWrap,
          start: () => `top ${Math.max(84, Math.round((window.innerHeight - pinWrap.offsetHeight) / 2))}`,
          end: () => `+=${Math.round(window.innerHeight * 2.6)}`,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressEl) {
              gsap.set(progressEl, { scaleX: self.progress });
            }
            const elapsed = self.progress * tl.duration();
            const currentIdx = thresholds.filter((t) => elapsed >= t).length;
            setActiveIndex(currentIdx);
          },
        },
      });

      tl.to({}, { duration: 0.25 });

      for (let i = 1; i < cards.length; i++) {
        const start = tl.duration();
        thresholds.push(start + 0.35);

        const card = cards[i];
        const prevCard = cards[i - 1];
        const img = card.querySelector('.pv-seq-img');
        const copyChildren = card.querySelectorAll('.pv-seq-copy > *');

        tl.to(card, { xPercent: 0, duration: 0.78, ease: 'power2.inOut' }, start);
        tl.to(prevCard, { xPercent: -8, duration: 0.78, ease: 'power2.inOut' }, start);

        if (img) {
          tl.fromTo(
            img,
            { scale: 1.12, xPercent: -4 },
            { scale: 1, xPercent: 0, duration: 1, ease: 'power2.out', immediateRender: false },
            start
          );
        }

        if (copyChildren.length) {
          tl.fromTo(
            copyChildren,
            { x: 24, y: 14, opacity: 0.7 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.045,
              ease: 'power2.out',
              immediateRender: false,
            },
            start + 0.12
          );
        }

        positions.push(tl.duration());
        tl.to({}, { duration: 0.3 });
      }

      jumpHandlerRef.current = (idx: number) => {
        const trigger = tl.scrollTrigger;
        if (!trigger) {
          setActiveIndex(idx);
          return;
        }
        const progress =
          idx === 0 ? 0 : Math.min(1, (positions[idx] + 0.02) / tl.duration());
        const targetY = trigger.start + (trigger.end - trigger.start) * progress;
        window.scrollTo({ top: targetY, behavior: 'auto' });
        setActiveIndex(idx);
      };
    }, pinWrap);

    ScrollTrigger.sort((a: ScrollTrigger, b: ScrollTrigger) => {
      const x = a.trigger;
      const y = b.trigger;
      if (!x || !y || x === y) return 0;
      return x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });
    ScrollTrigger.refresh();

    return () => {
      jumpHandlerRef.current = null;
      ctx.revert();
      gsap.set(cards, { clearProps: 'all' });
      if (progressEl) {
        gsap.set(progressEl, { scaleX: 0 });
      }
      ScrollTrigger.sort((a: ScrollTrigger, b: ScrollTrigger) => {
      const x = a.trigger;
      const y = b.trigger;
      if (!x || !y || x === y) return 0;
      return x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });
    ScrollTrigger.refresh();
    };
  }, [isSequenceActive]);

  const handleJump = (idx: number) => {
    setActiveIndex(idx);
    if (jumpHandlerRef.current) {
      jumpHandlerRef.current(idx);
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[var(--pa-paper)] text-[var(--pa-ink)] py-20 md:py-28 border-t border-[var(--pa-border)]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Intro */}
        <div className="max-w-2xl mb-8 md:mb-11">
          <h2
            id="services-heading"
            className="font-display text-[clamp(2.25rem,3.8vw,3.75rem)] leading-[1.04] font-semibold text-[var(--pa-navy)] text-balance"
          >
            Namibia, planned around your dates.
          </h2>
          <p className="mt-3 text-base md:text-lg text-[var(--pa-ink-muted)] leading-relaxed">
            Book an Etosha wildlife safari, hire an unbranded Toyota Fortuner 4x4, arrange VIP & staff shuttles, coordinate airport cargo handling, or combine tours and lodges anywhere in Namibia.
          </p>
        </div>

        {/* Pinned Tablist + Horizontal Sequence Stage */}
        <div ref={pinWrapRef}>
        {/* Underlined Category Jump Nav */}
        <div
          role="tablist"
          aria-label="Jump to a service category"
          className="scroll-mt-24 grid grid-cols-2 lg:grid-cols-5 border-b border-[var(--pa-border-strong)] mb-6 md:mb-8"
        >
          {SERVICE_DIVISIONS.map((division, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={division.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleJump(idx)}
                className={`relative text-left flex items-center gap-3 min-h-[56px] py-3 px-4 rounded-full transition-colors ${
                  isActive
                    ? 'text-[var(--pa-navy)]'
                    : 'text-[var(--pa-ink-muted)] hover:text-[var(--pa-navy)]'
                }`}
              >
                <span className="text-xs sm:text-sm font-semibold whitespace-nowrap truncate">
                  {division.shortLabel}
                </span>
                <ArrowRight className="w-3.5 h-3.5 ml-auto shrink-0 opacity-75" />
                <span
                  aria-hidden="true"
                  className={`absolute left-4 right-4 bottom-[-1px] h-[3px] bg-[var(--pa-navy)] origin-left transition-transform duration-300 rounded-full ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Pinned Horizontal Sequence Stage */}
        <div
          ref={stageRef}
          className={`relative ${isSequenceActive ? 'lg:h-[490px]' : ''} overflow-hidden rounded-2xl md:rounded-[28px] bg-[var(--pa-sand)] shadow-[0_18px_46px_rgba(7,27,43,0.1)]`}
        >
          {/* Bottom Progress Indicator */}
          <div
            aria-hidden="true"
            className={`${isSequenceActive ? 'hidden lg:block' : 'hidden'} absolute bottom-0 inset-x-0 h-[3px] bg-white/45 z-30 pointer-events-none`}
          >
            <span
              ref={progressRef}
              className="block w-full h-full bg-[var(--pa-navy)] origin-left"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>

          {SERVICE_DIVISIONS.map((division, idx) => {
            const isMobileVisible = idx === activeIndex;
            const isReversed = idx % 2 === 1;
            const isDarkCard = division.id === 'service-assistance';
            const isWhiteCard = division.id === 'service-transport' || division.id === 'service-cargo';
            const cardSurfaceClass = isDarkCard
              ? 'bg-[var(--pa-navy)] text-[var(--pa-ivory)]'
              : isWhiteCard
                ? 'bg-[var(--pa-ivory)] text-[var(--pa-ink)]'
                : 'bg-[var(--pa-sand)] text-[var(--pa-ink)]';
            return (
              <article
                key={division.id}
                ref={(el) => {
                  cardsRef.current[idx] = el as HTMLDivElement;
                }}
                className={`${
                  isSequenceActive
                    ? 'lg:absolute lg:inset-0 grid'
                    : isMobileVisible
                      ? 'grid lg:min-h-[490px]'
                      : 'hidden'
                } grid-cols-1 lg:grid-cols-12 items-stretch transition-colors duration-300 ${cardSurfaceClass}`}
              >
                {/* Visual Panel */}
                <div
                  className={`lg:col-span-7 relative overflow-hidden bg-[var(--pa-charcoal)] min-h-[280px] lg:min-h-full ${
                    isReversed ? 'lg:order-2' : ''
                  }`}
                >
                  <Image
                    src={division.image}
                    alt={division.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="pv-seq-img object-cover"
                  />
                </div>

                {/* Editorial Copy Panel */}
                <div
                  className={`lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-center items-start ${
                    isReversed ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="pv-seq-copy w-full">
                    <h3
                      className={`font-display text-[clamp(2rem,3.4vw,3.35rem)] leading-[1.04] font-semibold text-balance ${
                        isDarkCard ? 'text-[var(--pa-ivory)]' : 'text-[var(--pa-navy)]'
                      }`}
                    >
                      {division.title}.
                    </h3>

                    <p
                      className={`mt-4 text-sm md:text-base leading-relaxed max-w-[38ch] ${
                        isDarkCard ? 'text-[var(--pa-sand)]/85' : 'text-[var(--pa-ink-muted)]'
                      }`}
                    >
                      {division.summary}
                    </p>

                    {division.rateHighlight ? (
                      <div className="mt-6">
                        <p className="text-sm text-[var(--pa-ink)]">
                          <span>Tours starting from </span>
                          <strong className="font-mono-num text-xl font-bold text-[var(--pa-navy)] tabular-nums">
                            US$59
                          </strong>
                        </p>
                        <Link
                          href="/services/tours/"
                          className={`mt-4 ${BTN.primary} justify-between gap-5 min-h-[48px] px-6 py-3 text-sm`}
                        >
                          <span>See all {TOURS.length} tours</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    ) : (
                      <div className="mt-6 w-full grid gap-2.5">
                        {division.options.map((option: ServiceOption) => {
                          const isSinglePrimary = division.id === 'service-accommodation';
                          return (
                            <Link
                              key={option.id}
                              href={option.route}
                              className={`w-full text-left flex items-center justify-between gap-4 min-h-[54px] px-5 py-2.5 rounded-full transition-all duration-200 hover:-translate-y-0.5 ${
                                isSinglePrimary
                                  ? 'bg-[var(--pa-navy)] hover:bg-[var(--pa-navy-hover)] text-white shadow-[0_8px_22px_rgba(7,27,43,0.22)]'
                                  : isDarkCard
                                    ? 'bg-white/10 hover:bg-white/18 text-[var(--pa-ivory)] backdrop-blur-md'
                                    : 'bg-white/85 hover:bg-white text-[var(--pa-ink)] shadow-[0_4px_14px_rgba(7,27,43,0.06)]'
                              }`}
                            >
                              <span>
                                <strong className="block text-sm font-semibold">
                                  {isSinglePrimary ? 'Explore accommodation' : option.title}
                                </strong>
                                <small
                                  className={`block text-xs ${
                                    isSinglePrimary
                                      ? 'text-white/85'
                                      : isDarkCard
                                        ? 'text-[var(--pa-champagne)]'
                                        : 'text-[var(--pa-ink-muted)]'
                                  }`}
                                >
                                  {option.subtitle}
                                </small>
                              </span>
                              <ArrowRight
                                className={`w-4 h-4 shrink-0 ${
                                  isSinglePrimary
                                    ? 'text-[var(--pa-champagne)]'
                                    : isDarkCard
                                      ? 'text-[var(--pa-champagne)]'
                                      : 'text-[var(--pa-navy)]'
                                }`}
                              />
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        </div>

        {/* Trust Strip & Unified Team Banner */}
        <div className="mt-10 pt-8 border-t border-[var(--pa-border)] flex flex-wrap items-center justify-between gap-6 text-sm text-[var(--pa-ink)]">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <span className="inline-flex items-center gap-2 font-medium">
              <MapPin className="w-4 h-4 text-[var(--pa-gold-accessible)]" />
              Local Namibian team
            </span>
            <span className="inline-flex items-center gap-2 font-medium">
              <MessageCircle className="w-4 h-4 text-[var(--pa-gold-accessible)]" />
              Personal travel assistance
            </span>
            <span className="inline-flex items-center gap-2 font-medium">
              <Compass className="w-4 h-4 text-[var(--pa-gold-accessible)]" />
              Custom journey planning
            </span>
          </div>
          <p className="text-xs text-[var(--pa-ink-muted)]">
            Tour prices in US dollars. ProAvia confirms final prices and booking details before payment.
          </p>
        </div>

        <div className="mt-8 p-7 sm:p-9 bg-gradient-to-br from-[var(--pa-navy)] via-[var(--pa-navy-brand)] to-[var(--pa-navy-deep)] text-white rounded-2xl md:rounded-[28px] flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[0_18px_46px_rgba(7,27,43,0.28)]">
          <div>
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-white">
              All of Namibia. One local team.
            </h3>
            <p className="mt-1.5 text-sm md:text-base text-[var(--pa-sand)]/85">
              Combine tours, transport, and accommodation into a journey that works for you.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/plan/"
              className={`${BTN.navyOnIvory} min-h-[46px] px-6 py-2.5 text-sm`}
            >
              <span>Build my Namibia plan</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={PROAVIA_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BTN.outlineDark} min-h-[46px] px-6 py-2.5 text-sm`}
            >
              <span>WhatsApp us</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
