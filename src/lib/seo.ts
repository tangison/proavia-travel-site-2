import type { Metadata } from 'next';
import { MEDIA } from '../data/proaviaData';

const DEFAULT_SITE_URL = 'https://proaviainc.com';

function toValidOrigin(raw: string | undefined): string | null {
  const candidate = raw?.trim();
  if (!candidate) return null;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.origin;
    }
    return null;
  } catch {
    return null;
  }
}

export function getSiteUrl(): string {
  const explicit = toValidOrigin(process.env.SITE_URL);
  if (explicit) return explicit;

  const vercelProdRaw = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProdRaw) {
    const normalized = vercelProdRaw.startsWith('http')
      ? vercelProdRaw
      : `https://${vercelProdRaw}`;
    const valid = toValidOrigin(normalized);
    if (valid) return valid;
  }

  return DEFAULT_SITE_URL;
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = MEDIA.heroPoster,
  imageAlt = 'ProAvia Travel & Tours Namibia guided tours, 4x4 car hire, and coastal logistics',
}: PageMetadataOptions): Metadata {
  const normalizedPath = path === '/' ? '/' : path.endsWith('/') ? path : `${path}/`;
  const fullOgTitle = title.includes('ProAvia') ? title : `${title} | ProAvia Travel & Tours`;

  return {
    title,
    description,
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      title: fullOgTitle,
      description,
      url: normalizedPath,
      type: 'website',
      siteName: 'ProAvia Travel & Tours',
      images: [
        {
          url: image,
          width: 1200,
          height: 675,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullOgTitle,
      description,
      images: [image],
    },
  };
}
