import type { Metadata } from 'next';
import { ServiceDetailView } from '../../components/SubpageViews';
import { SERVICE_SUBPAGES } from '../../data/proaviaData';
import { buildPageMetadata } from '../../lib/seo';

const data = SERVICE_SUBPAGES['/services/'];

export const metadata: Metadata = buildPageMetadata({
  title: data.title,
  description: data.subtitle,
  path: '/services/',
  image: data.heroImage,
  imageAlt: data.heroAlt,
});

export default function ServicesOverviewRoutePage() {
  return <ServiceDetailView route="/services/" />;
}
