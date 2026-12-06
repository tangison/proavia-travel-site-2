import type { Metadata } from 'next';
import { ContactPageView } from '../../components/SubpageViews';
import { MEDIA } from '../../data/proaviaData';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Walvis Bay Travel Desk',
  description:
    'Reach ProAvia Travel & Tours on Sam Nujoma Avenue in Walvis Bay or in Windhoek by WhatsApp, phone, or written quote request.',
  path: '/contact/',
  image: MEDIA.swakopmund,
  imageAlt: 'Warm sunset sky along the Swakopmund jetty on Namibia Atlantic coast',
});

export default function ContactRoutePage() {
  return <ContactPageView />;
}
