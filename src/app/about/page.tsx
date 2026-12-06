import type { Metadata } from 'next';
import { AboutPageView } from '../../components/SubpageViews';
import { MEDIA } from '../../data/proaviaData';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About ProAvia',
  description:
    'Female-owned Namibian travel and logistics operator registered with the Namibia Tourism Board, serving Etosha, Windhoek, Walvis Bay, and all 14 regions of Namibia.',
  path: '/about/',
  image: MEDIA.spitzkoppeSunset,
  imageAlt: 'Traveller overlooking red granite plains at Spitzkoppe, Namibia',
});

export default function AboutRoutePage() {
  return <AboutPageView />;
}
