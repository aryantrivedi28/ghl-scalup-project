// app/blog/hubspot-to-gohighlevel-migration/page.tsx
import { Metadata } from 'next';
import HubSpotToGHLMigrationClient from './client';

const SLUG = 'hubspot-to-gohighlevel-migration';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/hubspot-to-ghl-migration-og.jpg`;

export const metadata: Metadata = {
  title: 'How to Migrate From HubSpot to GoHighLevel: Step-by-Step',
  description:
    'How to migrate from HubSpot to GoHighLevel: data export, pipelines, custom fields, workflow rebuilds, parallel running, timelines and common mistakes.',
  keywords:
    'HubSpot to GoHighLevel migration, migrate from HubSpot to GoHighLevel, HubSpot to GHL migration guide, how to migrate HubSpot to GoHighLevel, HubSpot data export to GoHighLevel, GoHighLevel migration service',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'How to Migrate From HubSpot to GoHighLevel: Step-by-Step',
    description:
      'How to migrate from HubSpot to GoHighLevel: data export, pipelines, custom fields, workflow rebuilds, parallel running, timelines and common mistakes.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-05-22T00:00:00Z',
    modifiedTime: '2026-05-22T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'HubSpot', 'CRM Migration', 'GHL Migration', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'How to Migrate From HubSpot to GoHighLevel: Step-by-Step',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'How to Migrate From HubSpot to GoHighLevel: Step-by-Step',
    description:
      'How to migrate from HubSpot to GoHighLevel: data export, pipelines, custom fields, workflow rebuilds, parallel running, timelines and common mistakes.',
    images: [OG_IMAGE],
  },
  alternates: {
    canonical: CANONICAL,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const FAQS = [
  {
    q: 'What data transfers automatically from HubSpot to GoHighLevel?',
    a: 'Contacts, custom properties (via field mapping), open deals, and tags transfer via CSV export and import. Automation workflows, email templates, landing pages, company associations, and deal activity history do not transfer automatically and must be rebuilt manually inside GoHighLevel.',
  },
  {
    q: 'How long does a HubSpot to GoHighLevel migration take?',
    a: 'A straightforward migration with under 5,000 contacts and fewer than five active workflows takes 3–4 weeks. A standard agency migration with 5,000–20,000 contacts takes 4–6 weeks. Multi-client agency migrations with 30+ workflows typically take 8–12 weeks.',
  },
  {
    q: 'What happens to my HubSpot data if I cancel before finishing the migration?',
    a: "HubSpot provides a 25-day export window after cancellation. After that, the data is permanently deleted. Don't cancel until your GHL system is fully validated and has run in parallel for at least two weeks.",
  },
  {
    q: 'Do HubSpot workflows transfer to GoHighLevel automatically?',
    a: "No. Workflow logic — triggers, branching conditions, and actions — must be rebuilt manually in GHL's workflow builder. Contact-based workflows map most directly; deal- and ticket-based workflows require the underlying pipeline structure to be rebuilt first.",
  },
  {
    q: 'Can I migrate from HubSpot to GoHighLevel myself, or do I need help?',
    a: "It's possible to do it yourself if you're comfortable with CSV field mapping and rebuilding automation logic from scratch. For accounts with complex deal associations, multiple client sub-accounts, or 15+ active workflows, most teams find it faster to use a migration service rather than absorbing the learning curve mid-project.",
  },
];

export default function HubSpotToGHLMigrationPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'How to Migrate From HubSpot to GoHighLevel: Step-by-Step',
    description:
      'How to migrate from HubSpot to GoHighLevel: data export, pipelines, custom fields, workflow rebuilds, parallel running, timelines and common mistakes.',
    image: [OG_IMAGE],
    datePublished: '2026-05-22',
    dateModified: '2026-05-22',
    author: {
      '@type': 'Organization',
      name: 'GHL Scale Up Team',
      url: 'https://www.ghlscaleup.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'GHL Scale Up',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.ghlscaleup.com/web-app-manifest-192x192.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': CANONICAL,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ghlscaleup.com/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.ghlscaleup.com/blog' },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'How to Migrate From HubSpot to GoHighLevel: Step-by-Step',
        item: CANONICAL,
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />
      <HubSpotToGHLMigrationClient />
    </>
  );
}