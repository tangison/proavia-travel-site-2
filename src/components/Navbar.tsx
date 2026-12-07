'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { MEDIA, PROAVIA_CONTACT } from '../data/proaviaData';
import { useAccessibleModal } from '../lib/useAccessibleModal';
import { BTN } from '../styles/tokens';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenQuote: (subject?: string) => void;
}

interface NavItemConfig {
  label: string;
  overlayLabel: string;
  path: string;
  exact?: boolean;
  matchPrefixes?: string[];
}

const RAIL_LINKS: NavItemConfig[] = [
  { label: 'HOME', overlayLabel: 'Home', path: '/', exact: true },
  {
    label: 'TOURS & EXPERIENCES',
    overlayLabel: 'Tours & Experiences',
    path: '/services/tours/',
    matchPrefixes: ['/services/tours/'],
  },
  {
    label: 'TRANSPORT & CAR HIRE',
    overlayLabel: 'Transport & Car Hire',
    path: '/services/transport-mobility/',
    matchPrefixes: [
      '/services/transport-mobility/',
      '/services/car-hire/',
      '/services/transfers/',
      '/services/shuttles/',
    ],
  },
  {
    label: 'ACCOMMODATION',
    overlayLabel: 'Accommodation',
    path: '/services/accommodation/',
    matchPrefixes: ['/services/accommodation/'],
  },
  {
    label: 'TRAVEL CONCIERGE',
    overlayLabel: 'Travel Concierge',
    path: '/services/travel-concierge/',
    matchPrefixes: [
      '/services/travel-concierge/',
      '/services/flight-ticketing/',
      '/services/visa-handling/',
      '/services/airport-assistance/',
    ],
  },
  {
    label: 'VIP, STAFF & CORPORATE',
    overlayLabel: 'VIP, Staff & Corporate',
    path: '/services/corporate/',
    matchPrefixes: ['/services/corporate/'],
  },
  {
    label: 'CARGO HANDLING',
    overlayLabel: 'Cargo Handling',
    path: '/services/cargo-handling/',
    matchPrefixes: ['/services/cargo-handling/'],
  },
  { label: 'ABOUT US', overlayLabel: 'About Us', path: '/about/', matchPrefixes: ['/about/'] },
  { label: 'GALLERY & FAQS', overlayLabel: 'Gallery & FAQs', path: '/experiences/', matchPrefixes: ['/experiences/'] },
  { label: 'CONTACT', overlayLabel: 'Contact', path: '/contact/', matchPrefixes: ['/contact/'] },
  { label: 'PLAN YOUR TRIP', overlayLabel: 'Plan Your Trip', path: '/plan/', matchPrefixes: ['/plan/'] },
];

const OVERLAY_LINKS: NavItemConfig[] = [
  RAIL_LINKS[0],
  { label: 'ALL SERVICES', overlayLabel: 'All Services', path: '/services/', exact: true },
  RAIL_LINKS[1],
  RAIL_LINKS[2],
  RAIL_LINKS[3],
  RAIL_LINKS[4],
  RAIL_LINKS[5],
  RAIL_LINKS[6],
  RAIL_LINKS[7],
  RAIL_LINKS[8],
  RAIL_LINKS[9],
  RAIL_LINKS[10],
];

function isRouteActive(currentPath: string, item: NavItemConfig): boolean {
  if (item.exact) {
    return currentPath === item.path;
  }
  const prefixes = item.matchPrefixes ?? [item.path];
  return prefixes.some((prefix) => currentPath.startsWith(prefix));
}

const DARK_HOME_IDS = new Set(['top', 'transition', 'journeys', 'facts', 'personal-planning', 'finale', 'contact']);

export function Navbar({ currentPath, onNavigate, onOpenQuote }: NavbarProps) {
  const [editorialNav, setEditorialNav] = useState(false);
  const [onDarkSurface, setOnDarkSurface] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const asideRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevEditorialRef = useRef(editorialNav);

  useAccessibleModal(overlayOpen, overlayRef, () => setOverlayOpen(false), closeBtnRef);

  useEffect(() => {
    let rafId = 0;

    const RAIL_HEIGHT = 472;
    const updateNavState = () => {
      rafId = 0;
      setScrolled(window.scrollY > 36);
      const measuredHeight = asideRef.current?.offsetHeight || 0;
      const effectiveRailHeight = measuredHeight > 120 ? measuredHeight : RAIL_HEIGHT;
      const railBottom = Math.min(
        window.innerHeight - 16,
        window.innerHeight * 0.48 + effectiveRailHeight / 2
      );

      if (currentPath === '/') {
        const headerProbeY = 56;
        const sections = Array.from(document.querySelectorAll('main section[id]')) as HTMLElement[];
        let headerSection: HTMLElement | undefined;

        for (const sec of sections) {
          const rect = sec.getBoundingClientRect();
          if (rect.top <= headerProbeY && rect.bottom > headerProbeY) {
            headerSection = sec;
            break;
          }
        }

        const headerSectionId = headerSection?.id || 'top';
        setOnDarkSurface(DARK_HOME_IDS.has(headerSectionId));

        const servicesEl = document.getElementById('services');
        const servicesTop = servicesEl ? servicesEl.getBoundingClientRect().top : Infinity;
        const clearsHeroControls = window.innerHeight >= 620;
        const showRail = clearsHeroControls && servicesTop > railBottom + 24;
        setEditorialNav(!showRail);
      } else {
        const hero = document.querySelector('main [data-page-hero]') as HTMLElement | null;
        if (hero) {
          const rect = hero.getBoundingClientRect();
          setOnDarkSurface(rect.bottom > 64);
          const fitsInsideHero = rect.bottom >= railBottom + 16;
          setEditorialNav(!fitsInsideHero);
        } else {
          setEditorialNav(true);
          setOnDarkSurface(false);
        }
      }
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateNavState);
      }
    };

    updateNavState();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [currentPath]);

  // Preserve keyboard focus continuity if the desktop left rail hides while holding focus
  useEffect(() => {
    const wasEditorial = prevEditorialRef.current;
    prevEditorialRef.current = editorialNav;
    if (!wasEditorial && editorialNav && !overlayOpen) {
      if (asideRef.current?.contains(document.activeElement)) {
        requestAnimationFrame(() => {
          menuBtnRef.current?.focus();
        });
      }
    }
  }, [editorialNav, overlayOpen]);

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    setOverlayOpen(false);
    if (path === currentPath) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <>
      {/* Left Frosted Ivory Glass Rail (Desktop Hero >= 1024px) */}
      <aside
        ref={asideRef}
        aria-label="Division shortcuts"
        data-lenis-prevent
        className={`fixed left-[clamp(16px,2.2vw,40px)] top-[48%] -translate-y-1/2 z-40 w-[212px] max-h-[calc(100svh-32px)] overflow-y-auto overscroll-contain flex-col items-start gap-2.5 p-[18px_18px] bg-[var(--pa-paper)]/86 backdrop-blur-2xl rounded-2xl shadow-[0_18px_48px_rgba(7,27,43,0.22)] transition-all duration-300 ${
          editorialNav || overlayOpen ? 'hidden' : 'hidden lg:flex'
        }`}
      >
        <Link
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          aria-label="ProAvia home"
          className="group w-full pb-2 flex flex-col items-start transition-opacity hover:opacity-90 rounded-lg focus-visible:outline-2 focus-visible:outline-[var(--pa-navy)] focus-visible:outline-offset-2"
        >
          <Image
            src={MEDIA.logo}
            alt="ProAvia Travel & Tours"
            width={176}
            height={56}
            priority
            className="h-14 w-auto object-contain"
          />
          <span aria-hidden="true" className="block w-full h-[1px] mt-2.5 pa-gold-line opacity-85" />
        </Link>

        <nav aria-label="Primary navigation" className="w-full flex flex-col gap-0.5">
          {RAIL_LINKS.map((item) => {
            const isCurrent = isRouteActive(currentPath, item);
            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={isCurrent ? 'page' : undefined}
                className={`group flex items-center justify-between gap-2 min-h-[33px] py-1 px-2 -mx-2 rounded-lg text-[11px] font-semibold tracking-[0.045em] transition-all duration-200 hover:translate-x-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[var(--pa-navy)] focus-visible:outline-offset-1 ${
                  isCurrent
                    ? 'text-[var(--pa-navy)] bg-[var(--pa-navy)]/[0.06]'
                    : 'text-[var(--pa-ink)]/85 hover:text-[var(--pa-navy)]'
                } ${item.path === '/plan/' ? 'mt-1.5 pt-2 border-t border-[var(--pa-navy)]/12 rounded-t-none' : ''}`}
              >
                <span className="relative">
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`block h-[1.5px] bg-[var(--pa-gold-brand)] transition-transform duration-200 origin-left ${
                      isCurrent ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Semantic Top Header Bar: Frosted Full Bar When Scrolled / Light Sections, Floating Over Hero Edge */}
      {(() => {
        const showFrostedBar = editorialNav && (scrolled || !onDarkSurface);
        return (
          <header
            aria-label="Top navigation header"
            className={`fixed inset-x-0 z-40 px-[clamp(12px,2.2vw,40px)] flex items-center justify-between gap-3 transition-all duration-200 ${
              overlayOpen ? 'hidden' : ''
            } ${
              showFrostedBar
                ? `top-0 py-2.5 sm:py-3 pointer-events-auto backdrop-blur-xl ${
                    onDarkSurface
                      ? 'bg-[var(--pa-navy-deep)]/88 border-b border-white/12 shadow-[0_8px_24px_rgba(4,17,29,0.22)]'
                      : 'bg-[var(--pa-paper)]/94 border-b border-[var(--pa-border)] shadow-[0_6px_24px_rgba(7,27,43,0.08)]'
                  }`
                : 'top-3.5 sm:top-4 pointer-events-none'
            }`}
          >
            <div
              className={`pointer-events-auto items-center gap-3 transition-all duration-200 ${
                editorialNav ? 'flex' : 'flex lg:hidden'
              }`}
            >
              <button
                ref={menuBtnRef}
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={overlayOpen}
                aria-controls="proavia-nav-overlay"
                onClick={() => setOverlayOpen(true)}
                className={`inline-flex items-center gap-2 rounded-full min-h-[44px] px-5 py-2 text-[12px] sm:text-[13px] font-semibold tracking-[0.05em] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  onDarkSurface
                    ? 'bg-[var(--pa-navy)]/82 hover:bg-[var(--pa-navy)]/95 text-[var(--pa-gold-soft)] shadow-[0_8px_24px_rgba(4,17,29,0.28)] focus-visible:outline-[var(--pa-champagne)]'
                    : 'bg-[var(--pa-ivory)]/95 hover:bg-white text-[var(--pa-navy)] border border-[var(--pa-border)]/70 shadow-[0_6px_18px_rgba(7,27,43,0.1)] focus-visible:outline-[var(--pa-navy)]'
                }`}
              >
                <Menu
                  className={`w-4 h-4 ${onDarkSurface ? 'text-[var(--pa-champagne)]' : 'text-[var(--pa-gold-accessible)]'}`}
                  aria-hidden="true"
                />
                <span>MENU</span>
              </button>

              {showFrostedBar && (
                <Link
                  href="/"
                  onClick={(e) => handleLinkClick(e, '/')}
                  aria-label="ProAvia home"
                  className={`hidden md:inline-flex items-center gap-2 px-2 py-1 rounded-lg font-display text-lg font-semibold tracking-[0.02em] transition-colors ${
                    onDarkSurface
                      ? 'text-[var(--pa-ivory)] hover:text-[var(--pa-champagne)]'
                      : 'text-[var(--pa-navy)] hover:text-[var(--pa-gold-accessible)]'
                  }`}
                >
                  <span>ProAvia</span>
                  <span
                    className={`text-[10px] font-sans font-semibold tracking-[0.12em] uppercase ${
                      onDarkSurface ? 'text-[var(--pa-champagne)]' : 'text-[var(--pa-gold-accessible)]'
                    }`}
                  >
                    Namibia
                  </span>
                </Link>
              )}
            </div>

            <div className="pointer-events-auto ml-auto flex items-center gap-2">
              <a
                href={PROAVIA_CONTACT.phoneHref}
                aria-label="Call ProAvia Namibia office"
                className={`hidden sm:inline-flex items-center gap-1.5 rounded-full min-h-[44px] px-4 py-2.5 text-xs font-semibold backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  onDarkSurface
                    ? 'bg-[var(--pa-navy)]/80 hover:bg-[var(--pa-navy)]/95 text-[var(--pa-gold-soft)] shadow-[0_8px_24px_rgba(4,17,29,0.28)] focus-visible:outline-[var(--pa-champagne)]'
                    : 'bg-[var(--pa-ivory)]/95 hover:bg-white text-[var(--pa-navy)] border border-[var(--pa-border)]/70 shadow-[0_6px_18px_rgba(7,27,43,0.1)] focus-visible:outline-[var(--pa-navy)]'
                }`}
              >
                <Phone
                  className={`w-3.5 h-3.5 ${onDarkSurface ? 'text-[var(--pa-champagne)]' : 'text-[var(--pa-gold-accessible)]'}`}
                  aria-hidden="true"
                />
                <span>Call</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenQuote('General Namibia Travel Quote')}
                className={`${BTN.primary} min-h-[44px] px-5 py-2.5 text-xs tracking-[0.03em]`}
              >
                Request a quote
              </button>
            </div>
          </header>
        );
      })()}

      {/* Full-Screen ProAvia Deep Atlantic Navy Glass Editorial Navigation Overlay */}
      <div
        ref={overlayRef}
        id="proavia-nav-overlay"
        data-lenis-prevent
        role={overlayOpen ? 'dialog' : undefined}
        aria-modal={overlayOpen ? true : undefined}
        aria-label="Site navigation"
        aria-hidden={!overlayOpen}
        tabIndex={-1}
        className={`fixed inset-0 z-50 bg-[var(--pa-navy)]/96 backdrop-blur-2xl text-[var(--pa-ivory)] overflow-y-auto overscroll-contain transition-all duration-300 ${
          overlayOpen
            ? 'opacity-100 visible pointer-events-auto'
            : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <div className="max-w-[780px] mx-auto min-h-full px-6 sm:px-10 py-8 flex flex-col">
          <div className="flex items-center justify-between gap-5">
            <span className="text-xs font-bold tracking-[0.1em] text-[var(--pa-champagne)]">
              PROAVIA · {PROAVIA_CONTACT.tagline.toUpperCase()}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setOverlayOpen(false)}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-white/12 hover:bg-white/22 backdrop-blur-md text-xs font-semibold tracking-[0.05em] text-white transition-colors focus-visible:outline-2 focus-visible:outline-[var(--pa-champagne)]"
            >
              <span>CLOSE</span>
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-[clamp(24px,4vh,48px)] mb-4 text-xs font-bold tracking-[0.08em] text-[var(--pa-champagne)]">
            EXPLORE WITH PROAVIA
          </p>

          <nav aria-label="Full site navigation" className="flex flex-col">
            {OVERLAY_LINKS.map((item) => {
              const isCurrent = isRouteActive(currentPath, item);
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`group flex items-baseline justify-between gap-4 border-b border-white/15 py-3 text-[clamp(1.45rem,4vw,2.45rem)] leading-[1.08] font-display font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[var(--pa-champagne)] ${
                    isCurrent
                      ? 'text-white pl-3 border-[var(--pa-champagne)]/60'
                      : 'text-[var(--pa-gold-soft)] hover:text-white hover:pl-3'
                  }`}
                >
                  <span>{item.overlayLabel}</span>
                  {isCurrent && (
                    <span className="text-[11px] font-sans font-semibold tracking-[0.08em] uppercase text-[var(--pa-champagne)] shrink-0">
                      Current
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Direct Contact & Quote Footer Actions (Always available on mobile < 640px) */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setOverlayOpen(false);
                onOpenQuote('General Namibia Travel Quote');
              }}
              className={`${BTN.gold} min-h-[48px] px-7 py-3 text-xs tracking-[0.04em]`}
            >
              Request a quote
            </button>

            <a
              href={PROAVIA_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOverlayOpen(false)}
              className={`${BTN.outlineDark} min-h-[48px] px-5 py-3 text-xs`}
            >
              <MessageCircle className="w-4 h-4 text-[#4ADE80]" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <a
              href={PROAVIA_CONTACT.phoneHref}
              onClick={() => setOverlayOpen(false)}
              className={`${BTN.ghostDark} min-h-[48px] px-5 py-3 text-xs`}
            >
              <Phone className="w-3.5 h-3.5 text-[var(--pa-champagne)]" aria-hidden="true" />
              <span>Call {PROAVIA_CONTACT.phoneDisplay}</span>
            </a>
          </div>

          <p className="mt-auto pt-8 text-xs font-semibold tracking-[0.08em] text-[var(--pa-champagne)]">
            ALL OF NAMIBIA · ETOSHA · COAST · DESERT · VIP & STAFF
          </p>
        </div>
      </div>
    </>
  );
}
