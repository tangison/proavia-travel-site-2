import type { Metadata } from 'next';
import { ToursDirectoryView } from '../../../components/SubpageViews';
import { MEDIA } from '../../../data/proaviaData';
import { buildPageMetadata } from '../../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Namibia Guided Tours',
  description:
    'Guided coastal, desert, cultural, and multi-day Namibia tours departing from Walvis Bay, Swakopmund, and Windhoek.',
  path: '/services/tours/',
  image: MEDIA.sandwichHarbour,
  imageAlt: 'Aerial view of golden Sandwich Harbour dunes meeting the Atlantic Ocean in Namibia',
});

export default function ToursDirectoryRoutePage() {
  return <ToursDirectoryView />;
}
