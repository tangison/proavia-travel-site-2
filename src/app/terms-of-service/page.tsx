import type { Metadata } from 'next';
import { TermsPageView } from '../../components/SubpageViews';
import { MEDIA } from '../../data/proaviaData';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms & Conditions',
  description:
    'Service terms, quotation rules, traveller responsibilities, liability limits, and Namibian governing law for ProAvia Travel & Tours.',
  path: '/terms/',
  image: MEDIA.sandwichHarbour,
  imageAlt: 'Golden Namib dunes along Sandwich Harbour, Namibia',
});

export default function TermsAliasRoutePage() {
  return <TermsPageView />;
}
