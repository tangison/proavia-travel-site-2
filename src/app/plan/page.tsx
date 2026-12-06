import type { Metadata } from 'next';
import { PlanPageView } from '../../components/SubpageViews';
import { MEDIA } from '../../data/proaviaData';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Custom Namibia Trip Planner',
  description:
    'Combine Namibia guided tours, unbranded 4x4 car hire, airport transfers, and lodge stays into one written quote.',
  path: '/plan/',
  image: MEDIA.spitzkoppeArch,
  imageAlt: 'Traveller beneath the red granite arch at Spitzkoppe, Namibia',
});

export default function PlanRoutePage() {
  return <PlanPageView />;
}
