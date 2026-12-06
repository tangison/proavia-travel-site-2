'use client';

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { BrandRevealCurtain } from './BrandRevealCurtain';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { TourDetailModal } from './TourDetailModal';
import { QuoteModal } from './QuoteModal';
import { CookieConsentBanner } from './CookieConsentBanner';
import type { TourItem } from '../data/proaviaData';

interface ProAviaActions {
  currentPath: string;
  navigate: (path: string) => void;
  openQuoteModal: (subject?: string, notes?: string) => void;
  openTourModal: (tour: TourItem) => void;
  sendPlanToQuote: (summaryText: string) => void;
}

const ProAviaContext = createContext<ProAviaActions | null>(null);

export function useProAviaActions(): ProAviaActions {
  const ctx = useContext(ProAviaContext);
  if (!ctx) {
    throw new Error('useProAviaActions must be used within ProAviaShell');
  }
  return ctx;
}

function normalizePath(raw: string | null): string {
  if (!raw || raw === '/') return '/';
  const clean = raw.split('#')[0].split('?')[0] || '/';
  if (clean === '/') return '/';
  const withLead = clean.startsWith('/') ? clean : `/${clean}`;
  return withLead.endsWith('/') ? withLead : `${withLead}/`;
}

function scrollToHashTarget(hash: string): boolean {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  if (!id) return false;
  const target = document.getElementById(id);
  if (!target) return false;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return true;
}

export function ProAviaShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const currentPath = normalizePath(pathname);

  const [selectedTour, setSelectedTour] = useState<TourItem | null>(null);
  const [quoteModalState, setQuoteModalState] = useState<{
    isOpen: boolean;
    subject: string;
    notes: string;
  }>({
    isOpen: false,
    subject: 'Custom Namibia travel quote',
    notes: '',
  });

  useEffect(() => {
    setSelectedTour(null);
    setQuoteModalState((prev) => (prev.isOpen ? { ...prev, isOpen: false } : prev));

    const hash = window.location.hash;
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const rafId = requestAnimationFrame(() => {
      if (!scrollToHashTarget(hash)) {
        window.setTimeout(() => scrollToHashTarget(hash), 140);
      }
    });
    const settleTimer = window.setTimeout(() => {
      scrollToHashTarget(hash);
    }, 180);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
    };
  }, [currentPath]);

  const navigate = useCallback(
    (rawPath: string) => {
      const hashIdx = rawPath.indexOf('#');
      const hashFragment = hashIdx >= 0 ? rawPath.slice(hashIdx) : '';
      const pathPart = hashIdx >= 0 ? rawPath.slice(0, hashIdx) : rawPath;

      if (!pathPart && hashFragment) {
        scrollToHashTarget(hashFragment);
        return;
      }

      const nextPath = normalizePath(pathPart);
      if (nextPath !== currentPath) {
        router.push(hashFragment ? `${nextPath}${hashFragment}` : nextPath);
      } else if (hashFragment) {
        scrollToHashTarget(hashFragment);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [currentPath, router]
  );

  const openQuoteModal = useCallback(
    (subject = 'Custom Namibia travel quote', notes = '') => {
      setQuoteModalState({ isOpen: true, subject, notes });
    },
    []
  );

  const handleRequestTourBooking = useCallback(
    (tour: TourItem) => {
      setSelectedTour(null);
      openQuoteModal(
        `${tour.title}, starting at US$${tour.startingPriceUsd.toLocaleString()}`,
        `Interested in: ${tour.title}\nDuration: ${tour.duration}\nDeparture hub: ${tour.departureHub}`
      );
    },
    [openQuoteModal]
  );

  const sendPlanToQuote = useCallback(
    (summaryText: string) => {
      openQuoteModal('Custom Namibia trip plan', summaryText);
    },
    [openQuoteModal]
  );

  return (
    <ProAviaContext.Provider
      value={{
        currentPath,
        navigate,
        openQuoteModal,
        openTourModal: setSelectedTour,
        sendPlanToQuote,
      }}
    >
      <div className="min-h-screen flex flex-col bg-[var(--pa-paper)] text-[var(--pa-ink)]">
        {currentPath === '/' && <BrandRevealCurtain />}

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-5 focus:py-2 focus:bg-[var(--pa-navy)] focus:text-white focus:rounded-full"
        >
          Skip to content
        </a>

        <Navbar
          currentPath={currentPath}
          onNavigate={navigate}
          onOpenQuote={(subject) => openQuoteModal(subject)}
        />

        <main
          id="main-content"
          className="relative z-10 flex-1 bg-[var(--pa-paper)] shadow-[0_26px_80px_rgba(4,17,29,0.48)]"
        >
          {children}
        </main>

        <Footer />

        <TourDetailModal
          tour={selectedTour}
          onClose={() => setSelectedTour(null)}
          onBookTour={handleRequestTourBooking}
        />

        <CookieConsentBanner />
        <QuoteModal
          isOpen={quoteModalState.isOpen}
          initialSubject={quoteModalState.subject}
          initialNotes={quoteModalState.notes}
          onClose={() => setQuoteModalState((prev) => ({ ...prev, isOpen: false }))}
        />
      </div>
    </ProAviaContext.Provider>
  );
}
