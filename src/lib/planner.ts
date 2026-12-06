import {
  PLANNER_ARRANGEMENTS,
  PLANNER_INTERESTS,
  TOURS,
  TRIP_LENGTHS,
  type TourItem,
} from '../data/proaviaData';

export type TripLength = (typeof TRIP_LENGTHS)[number];

export interface PlannerSelection {
  arrangements: string[];
  interests: string[];
  tripLength: TripLength;
  travellers: number;
  arrivalDate?: string;
}

export function getRecommendedTours(
  selectedInterests: string[],
  tripLength: TripLength
): TourItem[] {
  const scored = TOURS.map((tour) => {
    let score = 0;
    if (selectedInterests.includes('desert') && tour.category === 'desert') score += 3;
    if (selectedInterests.includes('coast') && tour.category === 'coast') score += 3;
    if (selectedInterests.includes('culture') && tour.category === 'culture') score += 3;
    if (
      selectedInterests.includes('wildlife') &&
      (tour.category === 'wildlife' || tour.category === 'multi-day')
    ) {
      score += 4;
    }
    if (tour.id === 'etosha-safari' && selectedInterests.includes('wildlife')) score += 2;
    if (tripLength === '8+ days' && tour.category === 'multi-day') score += 3;
    if (tripLength === '1 day' && tour.id === 'ultimate-walvis-day') score += 3;
    if (tour.id === 'sandwich-harbour' && selectedInterests.includes('desert')) score += 2;
    return { tour, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 3).map((item) => item.tour);
}

export function calculateEstimatedPerPerson(tours: TourItem[]): number {
  return tours.reduce((sum, item) => sum + item.startingPriceUsd, 0);
}

export function buildPlannerSummary(
  selection: PlannerSelection,
  recommendedTours: TourItem[]
): string {
  const arrLabels = PLANNER_ARRANGEMENTS.filter((a) =>
    selection.arrangements.includes(a.id)
  ).map((a) => a.label);
  const intLabels = PLANNER_INTERESTS.filter((i) =>
    selection.interests.includes(i.id)
  ).map((i) => i.label);
  const tourNames = recommendedTours.map((t) => t.title);

  return [
    `Custom Namibia trip plan, ${selection.travellers} ${
      selection.travellers === 1 ? 'traveller' : 'travellers'
    }, ${selection.tripLength}`,
    selection.arrivalDate
      ? `Preferred arrival on ${selection.arrivalDate}`
      : 'Preferred arrival is flexible',
    `Services requested: ${arrLabels.join(', ')}`,
    `Interests: ${intLabels.join(', ')}`,
    `Suggested experiences: ${tourNames.join(', ')}`,
  ].join('\n');
}
