import type { Metadata } from 'next';
import { PrivacyPageView } from '../../components/SubpageViews';
import { MEDIA } from '../../data/proaviaData';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy and Booking Terms',
  description:
    'Enquiry privacy, written booking confirmation practices, and Namibian entry checklist disclosures for ProAvia Travel & Tours.',
  path: '/privacy/',
  image: MEDIA.skeletonCoast,
  imageAlt: 'Scenic Skeleton Coast shoreline in Namibia',
});

export default function PrivacyRoutePage() {
  return <PrivacyPageView />;
}
