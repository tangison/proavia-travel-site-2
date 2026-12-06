import type { Metadata } from 'next';
import { HomePageClient } from '../components/HomePageClient';
import { buildPageMetadata } from '../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'ProAvia Travel & Tours | Namibia Tours, Transfers and Car Hire',
  description:
    'Nationwide Namibia Etosha safaris, guided tours, unbranded 4x4 car hire, VIP transport, staff & crew shuttles, accommodation, and flight support across all 14 regions.',
  path: '/',
});

export default function HomePage() {
  return <HomePageClient />;
}
