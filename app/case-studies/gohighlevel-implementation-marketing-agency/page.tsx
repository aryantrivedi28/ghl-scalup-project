// app/case-studies/gohighlevel-implementation-marketing-agency/page.tsx
import type { Metadata } from 'next';
import Script from 'next/script';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import CaseStudyContent from './CaseStudyContent';

const SITE_URL = 'https://www.ghlscaleup.com';
const PAGE_URL = `${SITE_URL}/case-studies/gohighlevel-implementation-marketing-agency`;
const OG_IMAGE = `${SITE_URL}/case-study/marketing-agency-gohighlevel-og.jpeg`;

/* ============================================================
   METADATA
   ============================================================ */
export const metadata: Metadata = {
  title:
    'Marketing Agency GoHighLevel Implementation Case Study | GHL Scale Up',
  description:
    "See how a Canadian marketing agency's GoHighLevel account was built: sales workflows, a Voice AI agent, A2P approval and a reusable snapshot.",
  keywords: [
    'GoHighLevel implementation',
    'marketing agency CRM',
    'GoHighLevel sales workflows',
    'GoHighLevel Voice AI',
    'A2P 10DLC approval GoHighLevel',
    'GoHighLevel snapshot',
    'GoHighLevel for marketing agencies',
    'GoHighLevel automation build',
    'marketing agency GoHighLevel case study',
  ],
  authors: [{ name: 'GHL Scale Up Team', url: SITE_URL }],
  creator: 'GHL Scale Up',
  publisher: 'GHL Scale Up',
  alternates: { canonical: PAGE_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'article',
    url: PAGE_URL,
    title:
      'Marketing Agency GoHighLevel Implementation Case Study | GHL Scale Up',
    description:
      "How a Canadian marketing agency's GoHighLevel account was built — sales workflows, Voice AI, A2P approval, and a reusable snapshot.",
    siteName: 'GHL Scale Up',
    locale: 'en_US',
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Marketing Agency GoHighLevel Implementation Case Study',
      },
    ],
    publishedTime: '2026-09-01T00:00:00.000Z',
    modifiedTime: '2026-09-15T00:00:00.000Z',
    authors: ['GHL Scale Up Team'],
    section: 'Case Studies',
    tags: [
      'GoHighLevel',
      'Implementation',
      'Sales Workflows',
      'Voice AI',
      'A2P 10DLC',
      'Marketing Agency',
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Marketing Agency GoHighLevel Implementation Case Study | GHL Scale Up',
    description:
      'Sales workflows, Voice AI, A2P approval, and a reusable snapshot — built in one GoHighLevel account.',
    images: [OG_IMAGE],
    creator: '@ghlscaleup',
  },
  category: 'Case Study',
};

/* ============================================================
   JSON-LD Article Schema
   ============================================================ */
const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
  headline:
    'GoHighLevel Implementation for a Marketing Agency: Sales Workflows, Voice AI and a Reusable Snapshot',
  description:
    "See how a Canadian marketing agency's GoHighLevel account was built: sales workflows, a Voice AI agent, A2P approval and a reusable snapshot.",
  image: [OG_IMAGE],
  author: {
    '@type': 'Organization',
    name: 'GHL Scale Up Team',
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/web-app-manifest-192x192.png`,
    },
  },
  publisher: {
    '@type': 'Organization',
    name: 'GHL Scale Up',
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/web-app-manifest-192x192.png`,
    },
  },
  datePublished: '2026-09-01',
  dateModified: '2026-09-15',
  articleSection: 'Case Studies',
  keywords:
    'GoHighLevel implementation, marketing agency CRM, GoHighLevel sales workflows, GoHighLevel Voice AI, A2P 10DLC approval, GoHighLevel snapshot',
};

/* ============================================================
   JSON-LD Breadcrumb Schema
   ============================================================ */
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Case Studies',
      item: `${SITE_URL}/case-studies`,
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Marketing Agency GoHighLevel Implementation',
      item: PAGE_URL,
    },
  ],
};

/* ============================================================
   JSON-LD Service Schema
   ============================================================ */
const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'GoHighLevel Implementation for Marketing Agencies',
  provider: {
    '@type': 'Organization',
    name: 'GHL Scale Up',
    url: SITE_URL,
  },
  serviceType:
    'GoHighLevel Implementation, Sales Workflow Build, Voice AI Agent Setup, A2P 10DLC Registration, Reusable Snapshot Creation',
  areaServed: 'CA',
  description:
    'Full GoHighLevel account build for a Canadian marketing agency — sales pipeline, four automated workflows, a Voice AI inbound agent, A2P messaging approval, and a reusable snapshot for new clients.',
};

/* ============================================================
   PAGE Server Component
   ============================================================ */
export default function MarketingAgencyImplementationCaseStudyPage() {
  return (
    <>
      <Script
        id="article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Visible Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="bg-[#0B1628] border-b border-white/10"
      >
        <div className="max-w-[1100px] mx-auto px-4 md:px-6 py-3">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs md:text-sm text-white/50">
            <li>
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <ChevronRight className="w-3.5 h-3.5 text-white/30" aria-hidden="true" />
            <li>
              <Link
                href="/case-studies"
                className="hover:text-white transition-colors"
              >
                Case Studies
              </Link>
            </li>
            <ChevronRight className="w-3.5 h-3.5 text-white/30" aria-hidden="true" />
            <li aria-current="page" className="text-white/80 font-medium">
              Marketing Agency GoHighLevel Implementation
            </li>
          </ol>
        </div>
      </nav>

      <CaseStudyContent />
    </>
  );
}