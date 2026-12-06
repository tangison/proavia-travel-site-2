'use client';

import { useMemo, useState } from 'react';
import { ArrowRight, Check, Mail, MessageCircle, Minus, Plus, RotateCcw } from 'lucide-react';
import {
  PLANNER_ARRANGEMENTS,
  PLANNER_INTERESTS,
  TOURS,
  TRIP_LENGTHS,
  type TourItem,
} from '../data/proaviaData';
import { buildInquiryDispatch } from '../lib/inquiryDispatch';
import { BTN } from '../styles/tokens';

interface TripPlannerSectionProps {
  onSendPlanToQuote: (summaryText: string) => void;
}

export function TripPlannerSection({ onSendPlanToQuote }: TripPlannerSectionProps) {
  const [selectedArrangements, setSelectedArrangements] = useState<string[]>(['tours']);
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['desert', 'coast']);
  const [tripLength, setTripLength] = useState<(typeof TRIP_LENGTHS)[number]>('2 to 3 days');
  const [travellers, setTravellers] = useState<number>(2);
  const [arrivalDate, setArrivalDate] = useState<string>('');

  const toggleItem = (list: string[], setList: (val: string[]) => void, id: string) => {
    if (list.includes(id)) {
      if (list.length === 1) return;
      setList(list.filter((item) => item !== id));
    } else {
      setList([...list, id]);
    }
  };

  const resetPlanner = () => {
    setSelectedArrangements(['tours']);
    setSelectedInterests(['desert', 'coast']);
    setTripLength('2 to 3 days');
    setTravellers(2);
    setArrivalDate('');
  };

  const recommendedTours = useMemo(() => {
    const scored = TOURS.map((tour) => {
      let score = 0;
      if (selectedInterests.includes('desert') && tour.category === 'desert') score += 3;
      if (selectedInterests.includes('coast') && tour.category === 'coast') score += 3;
      if (selectedInterests.includes('culture') && tour.category === 'culture') score += 3;
      if (selectedInterests.includes('wildlife') && tour.category === 'multi-day') score += 4;
      if (tripLength === '8+ days' && tour.category === 'multi-day') score += 3;
      if (tripLength === '1 day' && tour.id === 'ultimate-walvis-day') score += 3;
      if (tour.id === 'sandwich-harbour' && selectedInterests.includes('desert')) score += 2;
      return { tour, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 3).map((item) => item.tour);
  }, [selectedInterests, tripLength]);

  const estimatedPerPerson = useMemo(() => {
    return recommendedTours.reduce((sum, item) => sum + item.startingPriceUsd, 0);
  }, [recommendedTours]);

  const summaryText = useMemo(() => {
    const arrLabels = PLANNER_ARRANGEMENTS.filter((a) =>
      selectedArrangements.includes(a.id)
    ).map((a) => a.label);
    const intLabels = PLANNER_INTERESTS.filter((i) =>
      selectedInterests.includes(i.id)
    ).map((i) => i.label);
    const tourNames = recommendedTours.map((t) => t.title);

    return [
      `Custom Namibia trip plan, ${travellers} ${travellers === 1 ? 'traveller' : 'travellers'}, ${tripLength}`,
      arrivalDate ? `Preferred arrival on ${arrivalDate}` : 'Preferred arrival is flexible',
      `Services requested: ${arrLabels.join(', ')}`,
      `Interests: ${intLabels.join(', ')}`,
      `Suggested experiences: ${tourNames.join(', ')}`,
    ].join('\n');
  }, [selectedArrangements, selectedInterests, recommendedTours, travellers, tripLength, arrivalDate]);

  const plannerDispatch = useMemo(
    () =>
      buildInquiryDispatch({
        reference: 'PLANNER',
        topic: 'Custom Namibia Trip Plan',
        arrivalDate,
        travellers,
        notes: summaryText,
      }),
    [arrivalDate, travellers, summaryText]
  );

  return (
    <section
      id="planner"
      aria-labelledby="planner-heading"
      className="bg-[var(--pa-sand)] text-[var(--pa-ink)] py-20 md:py-28 border-b border-[var(--pa-border)]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[var(--pa-border-strong)]">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[var(--pa-gold-accessible)] mb-2">
              Trip planner
            </p>
            <h2
              id="planner-heading"
              className="font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.06] font-semibold text-[var(--pa-navy)] text-balance"
            >
              Let's make it personal. Choose your interests in three steps.
            </h2>
          </div>

          <button
            type="button"
            onClick={resetPlanner}
            className="self-start inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-white/85 hover:bg-white shadow-[0_4px_14px_rgba(7,27,43,0.06)] text-xs font-semibold text-[var(--pa-ink-muted)] hover:text-[var(--pa-navy)] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset selections</span>
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 7 Cols */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h3 className="text-base font-semibold text-[var(--pa-ink)]">
                What would you like to arrange?
              </h3>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PLANNER_ARRANGEMENTS.map((item) => {
                  const active = selectedArrangements.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        toggleItem(selectedArrangements, setSelectedArrangements, item.id)
                      }
                      className={`text-left px-5 py-4 min-h-[44px] rounded-2xl transition-all duration-150 flex items-start justify-between gap-3 ${
                        active
                          ? 'bg-[var(--pa-navy)] text-white shadow-[0_10px_26px_rgba(7,27,43,0.22)]'
                          : 'bg-[var(--pa-ivory)]/85 hover:bg-white text-[var(--pa-ink)]'
                      }`}
                    >
                      <div>
                        <span className="block text-sm font-semibold">{item.label}</span>
                        <span
                          className={`block mt-1 text-xs ${
                            active ? 'text-white/80' : 'text-[var(--pa-ink-muted)]'
                          }`}
                        >
                          {item.hint}
                        </span>
                      </div>
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          active ? 'bg-[var(--pa-champagne)] text-[var(--pa-navy)]' : 'bg-[var(--pa-border)]/70'
                        }`}
                      >
                        {active && <Check className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-base font-semibold text-[var(--pa-ink)]">
                What interests you?
              </h3>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PLANNER_INTERESTS.map((item) => {
                  const active = selectedInterests.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        toggleItem(selectedInterests, setSelectedInterests, item.id)
                      }
                      className={`text-left px-5 py-4 min-h-[44px] rounded-2xl transition-all duration-150 flex items-start justify-between gap-3 ${
                        active
                          ? 'bg-[var(--pa-navy)] text-white shadow-[0_10px_26px_rgba(7,27,43,0.22)]'
                          : 'bg-[var(--pa-ivory)]/85 hover:bg-white text-[var(--pa-ink)]'
                      }`}
                    >
                      <div>
                        <span className="block text-sm font-semibold">{item.label}</span>
                        <span
                          className={`block mt-1 text-xs ${
                            active ? 'text-white/80' : 'text-[var(--pa-ink-muted)]'
                          }`}
                        >
                          {item.hint}
                        </span>
                      </div>
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          active ? 'bg-[var(--pa-champagne)] text-[var(--pa-navy)]' : 'bg-[var(--pa-border)]/70'
                        }`}
                      >
                        {active && <Check className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-base font-semibold text-[var(--pa-ink)]">
                When and with whom?
              </h3>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[var(--pa-ivory)]/90 p-5 rounded-2xl">
                  <label
                    htmlFor="planner-arrival-date"
                    className="block text-xs font-medium text-[var(--pa-ink-muted)] mb-2"
                  >
                    Optional arrival date
                  </label>
                  <input
                    id="planner-arrival-date"
                    type="date"
                    value={arrivalDate}
                    onChange={(e) => setArrivalDate(e.target.value)}
                    className="w-full text-sm text-[var(--pa-ink)] bg-white border border-[var(--pa-border)] rounded-xl px-3.5 py-2.5 focus-visible:outline-2 focus-visible:outline-[var(--pa-navy)]"
                  />
                </div>

                <div className="bg-[var(--pa-ivory)]/90 p-5 rounded-2xl flex flex-col justify-between">
                  <span className="text-xs font-medium text-[var(--pa-ink-muted)]">
                    Number of travellers
                  </span>
                  <div className="mt-2 flex items-center justify-between">
                    <button
                      type="button"
                      aria-label="Decrease travellers"
                      onClick={() => setTravellers((n) => Math.max(1, n - 1))}
                      className="w-11 h-11 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-[var(--pa-navy)] hover:text-white transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-mono-num text-lg font-semibold tabular-nums">
                      {travellers} {travellers === 1 ? 'Guest' : 'Guests'}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase travellers"
                      onClick={() => setTravellers((n) => Math.min(24, n + 1))}
                      className="w-11 h-11 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-[var(--pa-navy)] hover:text-white transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <span className="block text-xs font-medium text-[var(--pa-ink-muted)] mb-2">
                  Trip length
                </span>
                <div className="flex flex-wrap gap-2">
                  {TRIP_LENGTHS.map((len) => {
                    const selected = tripLength === len;
                    return (
                      <button
                        key={len}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setTripLength(len)}
                        className={`min-h-[44px] px-5 py-2.5 text-xs font-semibold rounded-full transition-all whitespace-nowrap shrink-0 ${
                          selected
                            ? 'bg-[var(--pa-navy)] text-white shadow-[0_6px_18px_rgba(7,27,43,0.22)]'
                            : 'bg-[var(--pa-ivory)]/90 hover:bg-white text-[var(--pa-ink)]'
                        }`}
                      >
                        {len}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Suggested Itinerary */}
          <aside
            aria-label="Your suggested experiences"
            className="lg:col-span-5 bg-gradient-to-br from-[var(--pa-navy)] to-[var(--pa-navy-deep)] text-white rounded-2xl md:rounded-[28px] p-6 md:p-8 lg:sticky lg:top-24 shadow-[0_20px_50px_rgba(4,17,29,0.3)]"
          >
            <p className="text-xs font-semibold text-[var(--pa-champagne)]">
              Your suggested experiences
            </p>
            <h3 className="mt-2 font-display text-3xl font-semibold text-white">
              {travellers} {travellers === 1 ? 'Traveller' : 'Travellers'} · {tripLength}
            </h3>
            <p className="mt-2 text-xs text-white/75 leading-relaxed">
              These are planning suggestions, not a confirmed itinerary or booking. Send your plan to our local team via WhatsApp or email for availability and final pricing.
            </p>

            <div className="mt-6 divide-y divide-white/10 border-t border-b border-white/10">
              {recommendedTours.map((tour: TourItem) => (
                <div key={tour.id} className="py-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-[var(--pa-champagne)]">
                      {tour.categoryLabel} · {tour.duration}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {tour.title}
                    </p>
                    <p className="mt-0.5 text-xs text-white/75">
                      Departs {tour.departureHub}
                    </p>
                  </div>
                  <span className="font-mono-num text-sm font-medium text-[var(--pa-champagne)] whitespace-nowrap shrink-0 tabular-nums">
                    US${tour.startingPriceUsd.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-white/15 flex items-baseline justify-between gap-4">
              <div>
                <span className="block text-xs text-white/80">
                  Estimated tour subtotal per person
                </span>
                <span className="text-xs text-white/70">
                  Final quote confirmed prior to payment
                </span>
              </div>
              <span className="font-mono-num text-2xl font-semibold text-white tabular-nums">
                US${estimatedPerPerson.toLocaleString()}
              </span>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => onSendPlanToQuote(summaryText)}
                className={`w-full ${BTN.gold} min-h-[48px] px-6 py-3 text-sm`}
              >
                <span>Review &amp; send quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={plannerDispatch.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full ${BTN.outlineDark} min-h-[44px] px-4 py-2.5 text-xs`}
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[var(--pa-champagne)]" />
                  <span>WhatsApp plan</span>
                </a>
                <a
                  href={plannerDispatch.mailtoUrl}
                  className={`w-full ${BTN.outlineDark} min-h-[44px] px-4 py-2.5 text-xs`}
                >
                  <Mail className="w-3.5 h-3.5 text-[var(--pa-champagne)]" />
                  <span>Email plan</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
