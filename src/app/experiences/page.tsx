import type { Metadata } from 'next';
import { ExperiencesPageView } from '../../components/SubpageViews';
import { MEDIA } from '../../data/proaviaData';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Namibia Gallery and Questions',
  description:
    'Browse photographs from Etosha National Park, Sandwich Harbour, Spitzkoppe, Skeleton Coast, and Swakopmund alongside practical answers before booking.',
  path: '/experiences/',
  image: MEDIA.moonValley,
  imageAlt: 'Travellers overlooking Moon Valley canyon in Namibia at sunset',
});

export default function ExperiencesRoutePage() {
  return <ExperiencesPageView />;
}
