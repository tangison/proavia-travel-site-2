import type { Metadata } from 'next';
import { ContactPageView } from '../../components/SubpageViews';
import { MEDIA } from '../../data/proaviaData';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Namibia Travel & Logistics Desk',
  description:
    'Reach ProAvia Travel & Tours for Etosha safaris, nationwide tours, VIP & staff transport, and unbranded 4x4 hire across all 14 regions of Namibia (head office in Walvis Bay).',
  path: '/contact/',
  image: MEDIA.swakopmund,
  imageAlt: 'Warm sunset sky along the Swakopmund jetty on Namibia Atlantic coast',
});

export default function ContactRoutePage() {
  return <ContactPageView />;
}
