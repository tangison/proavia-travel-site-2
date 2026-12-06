'use client';

import { useProAviaActions } from './ProAviaShell';
import { AboutPage } from '../views/AboutPage';
import { ExperiencesPage } from '../views/ExperiencesPage';
import { PlanPage } from '../views/PlanPage';
import { ContactPage } from '../views/ContactPage';
import { PrivacyPage } from '../views/PrivacyPage';
import { CookiesPage, RefundPolicyPage, TermsPage } from '../views/LegalPages';
import { ServiceDetailPage } from '../views/ServiceDetailPage';
import { TourSinglePage, ToursDirectoryPage } from '../views/ToursPages';
import { TOURS } from '../data/proaviaData';

export function AboutPageView() {
  const { openQuoteModal } = useProAviaActions();
  return <AboutPage onOpenQuote={(subject) => openQuoteModal(subject)} />;
}

export function ExperiencesPageView() {
  const { openQuoteModal } = useProAviaActions();
  return <ExperiencesPage onOpenQuote={(subject) => openQuoteModal(subject)} />;
}

export function PlanPageView() {
  const { sendPlanToQuote } = useProAviaActions();
  return <PlanPage onSendPlanToQuote={sendPlanToQuote} />;
}

export function ContactPageView() {
  return <ContactPage />;
}

export function PrivacyPageView() {
  return <PrivacyPage />;
}

export function TermsPageView() {
  return <TermsPage />;
}

export function CookiesPageView() {
  return <CookiesPage />;
}

export function RefundPolicyPageView() {
  return <RefundPolicyPage />;
}

export function ServiceDetailView({ route }: { route: string }) {
  const { openQuoteModal } = useProAviaActions();
  return (
    <ServiceDetailPage
      route={route}
      onOpenQuote={(subject) => openQuoteModal(subject)}
    />
  );
}

export function ToursDirectoryView() {
  const { openQuoteModal } = useProAviaActions();
  return (
    <ToursDirectoryPage onOpenQuote={(subject) => openQuoteModal(subject)} />
  );
}

export function TourSingleView({ slug }: { slug: string }) {
  const { openQuoteModal } = useProAviaActions();
  const tour = TOURS.find((t) => t.slug === slug) ?? TOURS[0];
  return (
    <TourSinglePage
      tour={tour}
      onOpenQuote={(subject) => openQuoteModal(subject)}
    />
  );
}
