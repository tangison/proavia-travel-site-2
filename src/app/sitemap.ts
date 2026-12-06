import type { MetadataRoute } from 'next';
import { SERVICE_SUBPAGES, TOURS } from '../data/proaviaData';
import { getSiteUrl } from '../lib/seo';

const SITE_URL = getSiteUrl();

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const coreRoutes: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' }[] = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/services/', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/services/tours/', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/plan/', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/about/', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/experiences/', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/contact/', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/privacy/', priority: 0.4, changeFrequency: 'monthly' },
    { path: '/terms/', priority: 0.4, changeFrequency: 'monthly' },
    { path: '/cookies/', priority: 0.3, changeFrequency: 'monthly' },
    { path: '/refund-policy/', priority: 0.4, changeFrequency: 'monthly' },
  ];

  const serviceRoutes = Object.keys(SERVICE_SUBPAGES)
    .filter((route) => route !== '/services/')
    .map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }));

  const tourRoutes = TOURS.map((tour) => ({
    url: `${SITE_URL}${tour.route}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  return [
    ...coreRoutes.map((entry) => ({
      url: `${SITE_URL}${entry.path}`,
      lastModified: now,
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
    })),
    ...serviceRoutes,
    ...tourRoutes,
  ];
}
