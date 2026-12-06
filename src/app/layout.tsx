import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, IBM_Plex_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import { ProAviaShell } from '../components/ProAviaShell';
import { MEDIA, PROAVIA_CONTACT } from '../data/proaviaData';
import { getSiteUrl } from '../lib/seo';
import '../index.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-mono',
  display: 'swap',
});

const SITE_TITLE = 'ProAvia Travel & Tours | Namibia Tours, Transfers and Car Hire';
const SITE_DESCRIPTION =
  'Nationwide Namibia Etosha safaris, guided tours, unbranded 4x4 hire, VIP executive transport, staff & crew shuttles, lodges, and flight support across all 14 regions.';
const SITE_URL = getSiteUrl();

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: PROAVIA_CONTACT.companyName,
      description: SITE_DESCRIPTION,
      inLanguage: 'en',
    },
    {
      '@type': 'TravelAgency',
      '@id': `${SITE_URL}/#organization`,
      name: PROAVIA_CONTACT.companyName,
      legalName: PROAVIA_CONTACT.legalName,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}${MEDIA.logo}`,
      image: `${SITE_URL}${MEDIA.heroPoster}`,
      description: SITE_DESCRIPTION,
      slogan: PROAVIA_CONTACT.tagline,
      telephone: '+264836759511',
      email: PROAVIA_CONTACT.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '678 Sam Nujoma Avenue',
        addressLocality: 'Walvis Bay',
        addressRegion: 'Erongo',
        addressCountry: 'NA',
      },
      areaServed: ['Namibia', 'Etosha National Park', 'Sossusvlei', 'Damaraland', 'Windhoek', 'Walvis Bay', 'Swakopmund', 'Skeleton Coast', 'Zambezi', 'Fish River Canyon'],
      sameAs: [PROAVIA_CONTACT.ntbDirectoryUrl, PROAVIA_CONTACT.facebookUrl],
    },
  ],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#071b2b',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s | ProAvia Travel & Tours',
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/proavia-media/proavia-favicon.png',
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: '/',
    type: 'website',
    siteName: 'ProAvia Travel & Tours',
    images: [
      {
        url: '/proavia-media/proavia-hero-video-poster.webp',
        width: 1200,
        height: 675,
        alt: 'Aerial view of the Namibian coast and desert dunes explored with ProAvia Travel & Tours',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/proavia-media/proavia-hero-video-poster.webp'],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-[var(--pa-paper)] text-[var(--pa-ink)] antialiased selection:bg-[var(--pa-navy)] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(STRUCTURED_DATA).replace(/</g, '\\u003c'),
          }}
        />
        <ProAviaShell>{children}</ProAviaShell>
      </body>
    </html>
  );
}
