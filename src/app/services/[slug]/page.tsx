import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServiceDetailView } from '../../../components/SubpageViews';
import { SERVICE_SUBPAGES } from '../../../data/proaviaData';
import { buildPageMetadata } from '../../../lib/seo';

interface ServiceSlugPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(SERVICE_SUBPAGES)
    .filter((route) => route !== '/services/')
    .map((route) => ({
      slug: route.replace(/^\/services\//, '').replace(/\/$/, ''),
    }));
}

export async function generateMetadata({ params }: ServiceSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const route = `/services/${slug}/`;
  const data = SERVICE_SUBPAGES[route];
  if (!data) {
    return { title: 'Service not found' };
  }
  return buildPageMetadata({
    title: data.title,
    description: data.subtitle,
    path: route,
    image: data.heroImage,
    imageAlt: data.heroAlt,
  });
}

export default async function ServiceSlugRoutePage({ params }: ServiceSlugPageProps) {
  const { slug } = await params;
  const route = `/services/${slug}/`;
  if (!SERVICE_SUBPAGES[route]) {
    notFound();
  }
  return <ServiceDetailView route={route} />;
}
