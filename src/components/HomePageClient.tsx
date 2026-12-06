'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { HeroSection } from './HeroSection';
import { SplashTransitionSection } from './SplashTransitionSection';
import { ServicesSection } from './ServicesSection';
import { JourneysSection } from './JourneysSection';
import { MetricsShowcaseSection } from './MetricsShowcaseSection';
import { AboutSection } from './AboutSection';
import { PersonalPlanningEntry } from './PersonalPlanningEntry';
import { TripPlannerSection } from './TripPlannerSection';
import { FinalCallSection } from './FinalCallSection';
import { ContactSection } from './ContactSection';
import { useProAviaActions } from './ProAviaShell';
import { isModalScrollLocked, MODAL_LOCK_EVENT } from '../lib/useAccessibleModal';

gsap.registerPlugin(ScrollTrigger);

function sortScrollTriggersByDom() {
  ScrollTrigger.sort((a: ScrollTrigger, b: ScrollTrigger) => {
    const x = a.trigger;
    const y = b.trigger;
    if (!x || !y || x === y) return 0;
    return x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
  });
  ScrollTrigger.refresh();
}

export function HomePageClient() {
  const { openQuoteModal, openTourModal, sendPlanToQuote } = useProAviaActions();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    ScrollTrigger.config({ ignoreMobileResize: true });

    const lenis = new Lenis({
      duration: 1.35,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.07,
      anchors: true,
    });

    if (isModalScrollLocked()) {
      lenis.stop();
    }

    const onModalLock = (event: Event) => {
      const custom = event as CustomEvent<{ locked?: boolean }>;
      if (custom.detail?.locked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    window.addEventListener(MODAL_LOCK_EVENT, onModalLock);
    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const rafSort = requestAnimationFrame(sortScrollTriggersByDom);
    const timerSort = window.setTimeout(sortScrollTriggersByDom, 120);
    document.fonts?.ready.then(sortScrollTriggersByDom);
    window.addEventListener('load', sortScrollTriggersByDom, { once: true });

    return () => {
      cancelAnimationFrame(rafSort);
      window.clearTimeout(timerSort);
      window.removeEventListener('load', sortScrollTriggersByDom);
      window.removeEventListener(MODAL_LOCK_EVENT, onModalLock);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      ScrollTrigger.clearScrollMemory();
    };
  }, []);

  return (
    <>
      <HeroSection onOpenQuote={(subject) => openQuoteModal(subject)} />
      <SplashTransitionSection />
      <ServicesSection onRequestServiceQuote={(serviceTitle) => openQuoteModal(serviceTitle)} />
      <JourneysSection
        onSelectTour={openTourModal}
        onRequestBooking={(tour) =>
          openQuoteModal(
            `${tour.title}, starting at US$${tour.startingPriceUsd.toLocaleString()}`,
            `Interested in: ${tour.title}\nDuration: ${tour.duration}\nDeparture hub: ${tour.departureHub}`
          )
        }
      />
      <MetricsShowcaseSection onOpenQuote={(subject) => openQuoteModal(subject)} />
      <AboutSection />
      <PersonalPlanningEntry />
      <TripPlannerSection onSendPlanToQuote={sendPlanToQuote} />
      <FinalCallSection onOpenQuote={(subject) => openQuoteModal(subject)} />
      <ContactSection />
    </>
  );
}
