import type { Metadata } from 'next';
import { RefundPolicyPageView } from '../../components/SubpageViews';
import { MEDIA } from '../../data/proaviaData';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Refund & Cancellation Policy',
  description:
    'Cancellation schedules, itinerary modification rules, weather protections, and refund processing timelines for ProAvia Travel & Tours.',
  path: '/refund-policy/',
  image: MEDIA.spitzkoppeArch,
  imageAlt: 'Red granite arch at Spitzkoppe in Erongo Region, Namibia',
});

export default function RefundPolicyRoutePage() {
  return <RefundPolicyPageView />;
}
