import type { Metadata } from 'next';
import { ToursDirectoryView } from '../../../components/SubpageViews';
import { MEDIA } from '../../../data/proaviaData';
import { buildPageMetadata } from '../../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Namibia Guided Tours',
  description:
    'Etosha National Park safaris and guided coastal, desert, cultural, and multi-day tours operating across all 14 regions of Namibia.',
  path: '/services/tours/',
  image: MEDIA.sandwichHarbour,
  imageAlt: 'Aerial view of golden Sandwich Harbour dunes meeting the Atlantic Ocean in Namibia',
});

export default function ToursDirectoryRoutePage() {
  return <ToursDirectoryView />;
}
