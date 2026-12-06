import type { Metadata } from 'next';
import { PrivacyPageView } from '../../components/SubpageViews';
import { MEDIA } from '../../data/proaviaData';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description:
    'Data protection policy, third-party coordination, data retention, and user privacy rights for ProAvia Travel & Tours.',
  path: '/privacy/',
  image: MEDIA.skeletonCoast,
  imageAlt: 'Scenic Skeleton Coast shoreline in Namibia',
});

export default function PrivacyPolicyAliasPage() {
  return <PrivacyPageView />;
}
