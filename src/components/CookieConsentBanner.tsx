'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Cookie, X } from 'lucide-react';
import { BTN } from '../styles/tokens';

const CONSENT_STORAGE_KEY = 'proavia-cookie-consent-v1';

export type CookieConsentStatus = 'accepted' | 'declined' | null;

export function CookieConsentBanner() {
  const [status, setStatus] = useState<CookieConsentStatus>('accepted');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (saved === 'accepted' || saved === 'declined') {
        setStatus(saved);
      } else {
        setStatus(null);
      }
    } catch {
      setStatus(null);
    }
  }, []);

  const handleChoice = (choice: 'accepted' | 'declined') => {
    setStatus(choice);
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // ignore storage restrictions
    }
  };

  if (!mounted || status !== null) {
    return null;
  }

  return (
    <aside
      aria-label="Cookie preferences"
      role="region"
      className="fixed bottom-16 right-4 sm:bottom-20 sm:right-6 z-40 w-[calc(100vw-2rem)] max-w-sm pa-glass-light text-[var(--pa-ink)] rounded-2xl p-5 shadow-[0_20px_50px_rgba(7,27,43,0.28)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold tracking-[0.08em] uppercase text-[var(--pa-navy)]">
          <Cookie className="w-4 h-4 text-[var(--pa-gold-accessible)] shrink-0" aria-hidden="true" />
          <span>Cookie preferences</span>
        </div>
        <button
          type="button"
          aria-label="Dismiss cookie notice"
          onClick={() => handleChoice('declined')}
          className="w-9 h-9 -mr-1.5 -mt-1.5 rounded-full hover:bg-[var(--pa-navy)]/8 flex items-center justify-center text-[var(--pa-ink-muted)] hover:text-[var(--pa-navy)] transition-colors"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
      <p className="mt-2 text-xs text-[var(--pa-ink-muted)] leading-relaxed">
        We use essential browser storage so navigation, itinerary planning, and your cookie choice work reliably. Read our{' '}
        <Link href="/cookies/" className="font-semibold text-[var(--pa-navy)] underline underline-offset-2">
          Cookie Policy
        </Link>{' '}
        and{' '}
        <Link href="/privacy/" className="font-semibold text-[var(--pa-navy)] underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => handleChoice('declined')}
          className={`${BTN.outlineLight} min-h-[44px] px-4 py-2 text-xs`}
        >
          Decline
        </button>
        <button
          type="button"
          onClick={() => handleChoice('accepted')}
          className={`${BTN.primary} min-h-[44px] px-4 py-2 text-xs`}
        >
          Accept
        </button>
      </div>
    </aside>
  );
}
