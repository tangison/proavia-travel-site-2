import type { Metadata } from 'next';
import { HomePageClient } from '../components/HomePageClient';
import { buildPageMetadata } from '../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'ProAvia Travel & Tours | Namibia Tours, Transfers and Car Hire',
  description:
    'Namibia guided tours, 4x4 car hire, airport transfers, accommodation curation, and tailored travel logistics from Walvis Bay and Windhoek.',
  path: '/',
});

export default function HomePage() {
  return <HomePageClient />;
}
