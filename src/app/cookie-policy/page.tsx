import type { Metadata } from 'next';
import { CookiesPageView } from '../../components/SubpageViews';
import { MEDIA } from '../../data/proaviaData';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Cookie Policy',
  description:
    'Essential browser storage, itinerary preference state, and cookie preference controls for ProAvia Travel & Tours.',
  path: '/cookies/',
  image: MEDIA.catamaran,
  imageAlt: 'Walvis Bay marine catamaran excursion in Namibia',
});

export default function CookiesAliasRoutePage() {
  return <CookiesPageView />;
}
