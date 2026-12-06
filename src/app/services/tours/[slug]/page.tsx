import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TourSingleView } from '../../../../components/SubpageViews';
import { TOURS } from '../../../../data/proaviaData';
import { buildPageMetadata } from '../../../../lib/seo';

interface TourPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return TOURS.map((tour) => ({ slug: tour.slug }));
}

export async function generateMetadata({ params }: TourPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tour = TOURS.find((t) => t.slug === slug);
  if (!tour) {
    return { title: 'Tour not found' };
  }
  return buildPageMetadata({
    title: tour.title,
    description: tour.summary,
    path: tour.route,
    image: tour.image,
    imageAlt: tour.imageAlt,
  });
}

export default async function TourSlugRoutePage({ params }: TourPageProps) {
  const { slug } = await params;
  const tour = TOURS.find((t) => t.slug === slug);
  if (!tour) {
    notFound();
  }
  return <TourSingleView slug={slug} />;
}
