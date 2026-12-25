// app/blog/gohighlevel-shopify-integration/page.tsx
import { Metadata } from 'next';
import GoHighLevelShopifyIntegrationClient from './client';

const SLUG = 'gohighlevel-shopify-integration';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/blog-images/gohighlevel-shopify-integration-og.jpg`;
const TITLE = 'GoHighLevel Shopify Integration: What Syncs and How';
const DESCRIPTION =
  'What syncs when you connect Shopify to GoHighLevel: customers, orders and revenue, which Shopify events trigger workflows, and what stays in Shopify only.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    'GoHighLevel Shopify integration, connect Shopify to GoHighLevel, Shopify customer sync GoHighLevel, Shopify order sync GoHighLevel, Shopify GoHighLevel automation, Shopify abandoned checkout GoHighLevel, Shopify data sync GoHighLevel',
  authors: [{ name: 'GHL Scale Up Team' }],
  category: 'GoHighLevel Ecommerce',
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    siteName: 'GHL Scale Up',
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: TITLE,
      },
    ],
    locale: 'en_US',
    type: 'article',
    publishedTime: '2026-10-01T00:00:00.000Z',
    modifiedTime: '2026-10-01T00:00:00.000Z',
    authors: ['GHL Scale Up Team'],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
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
    q: 'Does GoHighLevel integrate with Shopify?',
    a: 'Yes, natively, through a Shopify custom app and Admin API access token connected at the sub-account level.',
  },
  {
    q: 'Can Shopify customers sync to GoHighLevel?',
    a: 'Yes. New and updated Shopify customers sync into GoHighLevel Contacts.',
  },
  {
    q: 'Can Shopify orders sync to GoHighLevel?',
    a: 'Yes. Order details, value and products sync in, with optional mapping onto pipelines and opportunities.',
  },
  {
    q: 'Can GoHighLevel automate actions based on Shopify customers?',
    a: 'Yes, once a Shopify customer exists as a contact, standard GoHighLevel workflows can act on them the same as any other contact.',
  },
  {
    q: 'Can Shopify abandoned checkouts trigger GoHighLevel workflows?',
    a: 'Yes, through the Abandoned Checkout trigger, filtered to Order Source: External and Sub-Source: Shopify. It requires a captured email address to identify the shopper.',
  },
  {
    q: 'Does the integration sync Shopify products and collections?',
    a: 'Not documented as ongoing sync in the standard integration. Product and collection import is described for the separate Shopify migration tool.',
  },
  {
    q: 'Does GoHighLevel replace Shopify?',
    a: "No. Connecting the two keeps Shopify as the storefront; GoHighLevel's own native Ecommerce Store is a separate, different architectural choice.",
  },
  {
    q: 'Is the GoHighLevel Shopify integration two-way?',
    a: 'Not documented as two-way. Treat it as Shopify data flowing into GoHighLevel, not GoHighLevel edits flowing back to Shopify.',
  },
  {
    q: 'How long does Shopify data take to sync into GoHighLevel?',
    a: "HighLevel's documentation doesn't publish an exact timing guarantee. Verify with a real test order rather than assuming a specific delay.",
  },
];

export default function GoHighLevelShopifyIntegrationPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    description: DESCRIPTION,
    image: [OG_IMAGE],
    datePublished: '2026-10-01T00:00:00.000Z',
    dateModified: '2026-10-01T00:00:00.000Z',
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
      name: 'GoHighLevel Shopify Integration',
      description: 'A comprehensive guide to the GoHighLevel Shopify integration',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ghlscaleup.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.ghlscaleup.com/blog' },
      {
        '@type': 'ListItem',
        position: 3,
        name: TITLE,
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
      <GoHighLevelShopifyIntegrationClient />
    </>
  );
}