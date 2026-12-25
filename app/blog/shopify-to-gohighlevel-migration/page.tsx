// app/blog/shopify-to-gohighlevel-migration/page.tsx
import { Metadata } from 'next';
import ShopifyToGoHighLevelMigrationClient from './client';

const SLUG = 'shopify-to-gohighlevel-migration';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/blog-images/${SLUG}-og.jpg`;

export const metadata: Metadata = {
  title: 'Shopify to GoHighLevel Migration: Guide & Checklist',
  description:
    'Plan a Shopify to GoHighLevel migration: what data imports and syncs, what must be rebuilt, when to keep Shopify connected, and a cutover checklist.',
  keywords:
    'Shopify to GoHighLevel migration, migrate Shopify to GoHighLevel, Shopify to HighLevel migration, move Shopify store to GoHighLevel, can GoHighLevel replace Shopify, import Shopify orders into GoHighLevel, import Shopify customers into GoHighLevel, Shopify products to GoHighLevel, Shopify to GoHighLevel checklist, Shopify vs GoHighLevel ecommerce, keep Shopify and use GoHighLevel',
  authors: [{ name: 'GHL Scale Up Team' }],
  category: 'GoHighLevel Migration',
  openGraph: {
    title: 'Shopify to GoHighLevel Migration: Guide & Checklist',
    description:
      'Plan a Shopify to GoHighLevel migration: what data imports and syncs, what must be rebuilt, when to keep Shopify connected, and a cutover checklist.',
    url: CANONICAL,
    siteName: 'GHL Scale Up',
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Shopify to GoHighLevel Migration: Guide & Checklist',
      },
    ],
    locale: 'en_US',
    type: 'article',
    publishedTime: '2026-10-19T00:00:00.000Z',
    modifiedTime: '2026-10-19T00:00:00.000Z',
    authors: ['GHL Scale Up Team'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shopify to GoHighLevel Migration: Guide & Checklist',
    description:
      'Plan a Shopify to GoHighLevel migration: what data imports and syncs, what must be rebuilt, when to keep Shopify connected, and a cutover checklist.',
    images: [OG_IMAGE],
    site: '@GHLScaleUp',
    creator: '@GHLScaleUp',
  },
  alternates: {
    canonical: CANONICAL,
  },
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
};

const FAQS = [
  {
    q: 'Can you migrate Shopify to GoHighLevel?',
    a: 'You can import and sync Shopify contacts, orders, transactions, products and collections. You cannot import your theme, checkout, settings or workflows.',
  },
  {
    q: 'What Shopify data can be imported?',
    a: 'Contacts, orders, transactions, products and collections, subject to your plan and data access.',
  },
  {
    q: 'Can I migrate customers and order history?',
    a: 'Yes, with limits: only customers with an order are included, and statuses arrive as Completed or Cancelled. Verify the results.',
  },
  {
    q: 'Can GoHighLevel replace Shopify?',
    a: 'For some stores, yes, using its native Ecommerce Store. It needs products, store pages, a domain and a payment provider, and items such as subscriptions, loyalty and gift cards are not documented as importable.',
  },
  {
    q: 'Do I need to close my Shopify store?',
    a: 'No. Many businesses keep Shopify and connect it. Cancel only after everything is verified.',
  },
  {
    q: 'Does it include products and collections?',
    a: 'Yes. Taxes are not mapped and default SEO values may arrive empty.',
  },
  {
    q: 'Will orders keep syncing?',
    a: 'Only if you enable order sync in Sync Settings. Turning it off stops future syncing.',
  },
  {
    q: 'Can I migrate my Shopify workflows?',
    a: 'No. They must be rebuilt in HighLevel.',
  },
  {
    q: 'What happens to payments and shipping?',
    a: 'Payment and shipping settings are not imported; configure them separately or keep them in Shopify.',
  },
  {
    q: 'Will my SEO rankings be affected?',
    a: 'They can be if URLs change. If Shopify remains the storefront, much less so. Redirects and monitoring help; nothing guarantees them.',
  },
  {
    q: 'How do I test the migration?',
    a: "Use test contacts and Shopify's test payment options, check counts and sample records, and test workflows without messaging real customers.",
  },
  {
    q: 'Is it better to migrate or keep Shopify connected?',
    a: 'It depends on your requirements. Keeping Shopify connected is usually lower risk when your main goal is CRM and automation.',
  },
];

export default function ShopifyToGoHighLevelMigrationPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: "Shopify to GoHighLevel Migration: What Moves, What Doesn't",
    description:
      'Plan a Shopify to GoHighLevel migration: what data imports and syncs, what must be rebuilt, when to keep Shopify connected, plus a testing and cutover checklist.',
    image: OG_IMAGE,
    datePublished: '2026-10-19',
    dateModified: '2026-10-19',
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
    about: {
      '@type': 'Thing',
      name: 'Shopify to GoHighLevel Migration',
      description: 'A comprehensive guide to migrating from Shopify to GoHighLevel',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ghlscaleup.com/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.ghlscaleup.com/blog' },
      { '@type': 'ListItem', position: 3, name: 'Shopify to GoHighLevel Migration: Guide & Checklist', item: CANONICAL },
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
      <ShopifyToGoHighLevelMigrationClient />
    </>
  );
}