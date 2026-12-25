// app/blog/highlevel-api-v1-deprecation/page.tsx
import { Metadata } from 'next';
import HighLevelAPIV1DeprecationClient from './client';

const SLUG = 'highlevel-api-v1-deprecation';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/blog-images/highlevel-api-v1-deprecation-og.jpg`;

export const metadata: Metadata = {
  title: 'HighLevel API v1 Deprecation: What to Check and Migrate',
  description:
    'HighLevel says your account still uses API v1. Here is what that means, how to find the dependency, what could stop working and how to migrate safely.',
  keywords:
    'HighLevel API v1 deprecation, HighLevel API v1 shutdown, HighLevel API v1 migration, HighLevel API v1 end of support, HighLevel legacy API key, HighLevel Private Integration token, GoHighLevel API v1 deprecated, HighLevel API migration',
  authors: [{ name: 'GHL Scale Up Team' }],
  category: 'GoHighLevel Integrations',
  openGraph: {
    title: 'HighLevel API v1 Deprecation: What to Check and Migrate',
    description:
      'HighLevel says your account still uses API v1. Here is what that means, how to find the dependency, what could stop working and how to migrate safely.',
    url: CANONICAL,
    siteName: 'GHL Scale Up',
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'HighLevel API v1 Deprecation: What to Check and Migrate',
      },
    ],
    locale: 'en_US',
    type: 'article',
    publishedTime: '2026-10-12T00:00:00.000Z',
    modifiedTime: '2026-10-12T00:00:00.000Z',
    authors: ['GHL Scale Up Team'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HighLevel API v1 Deprecation: What to Check and Migrate',
    description:
      'HighLevel says your account still uses API v1. Here is what that means, how to find the dependency, what could stop working and how to migrate safely.',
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
    q: 'What is HighLevel API v1?',
    a: "The older HighLevel API, authenticated with a legacy API key that gives broad access to an agency's or sub-account's data. HighLevel's materials also call it API 1.0.",
  },
  {
    q: 'Is HighLevel API v1 deprecated?',
    a: "Yes. HighLevel's documentation says it reached end-of-support on December 31, 2025. Existing integrations may continue to work but receive no updates or support, and new legacy API keys can't be created.",
  },
  {
    q: 'When is HighLevel API v1 shutting down?',
    a: "HighLevel's account notification says November 30, 2026, with v1 endpoints unavailable from December 1, 2026. HighLevel's public documentation reviewed for this guide does not state a shutdown date, so treat the notification as the source if you received it.",
  },
  {
    q: 'What happens when API v1 is shut down?',
    a: 'Integrations still making v1 requests may fail. What that looks like depends on the integration: leads that stop arriving, data that stops syncing, errors in scripts or dashboards that stop updating.',
  },
  {
    q: 'How do I know if I use HighLevel API v1?',
    a: "Look for legacy API keys in agency and sub-account settings, list every tool that connects to HighLevel, and check each connection type. Make labels its API-key connections deprecated, n8n's API-key credential is for v1, and a Zap may use a legacy key connection. The help pages reviewed here don't describe a usage report.",
  },
  {
    q: 'Are HighLevel API keys deprecated?',
    a: "Legacy API keys belong to API v1, which is end-of-support. New legacy keys can't be created, and keys unused for 90 days may be marked Expired. HighLevel recommends Private Integration Tokens for new credentials.",
  },
  {
    q: 'What replaces HighLevel API v1?',
    a: 'It depends on the integration. HighLevel points internal tools and automations to Private Integration Tokens and public or Marketplace apps to OAuth 2.0. Built-in connectors in tools like Zapier, Make and n8n have their own current connection types.',
  },
  {
    q: 'Do Zapier, Make or n8n connections need to be migrated?',
    a: "Only if the specific connection uses the legacy API key. Check each tool's connection or credential type rather than assuming either way.",
  },
  {
    q: 'Is the migration only an API key change?',
    a: "Not necessarily. HighLevel's migration guide says not to assume it is only an authentication change, because requests and responses can differ. Scopes, headers, endpoints, field mapping and error handling may all change.",
  },
  {
    q: 'Can I migrate a HighLevel API integration myself?',
    a: 'Possibly, if it is one simple integration you fully understand. Unknown dependencies, custom code, multiple integrations, client-facing systems and business-critical lead routing are better audited by someone technical first.',
  },
  {
    q: 'Who can migrate a HighLevel API integration?',
    a: "A developer or HighLevel integration specialist. HighLevel Support says it doesn't provide setup code auditing or developer consulting, though it accepts bug reports and runs a developer community.",
  },
];

export default function HighLevelAPIV1DeprecationPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'HighLevel API v1 Deprecation: What to Check and Migrate',
    description:
      'HighLevel says your account still uses API v1. Here is what that means, how to find the dependency, what could stop working and how to migrate safely.',
    image: [OG_IMAGE],
    datePublished: '2026-10-12T00:00:00.000Z',
    dateModified: '2026-10-12T00:00:00.000Z',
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
      name: 'HighLevel API v1 Deprecation',
      description: 'A comprehensive guide to the HighLevel API v1 deprecation and migration',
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
        name: 'HighLevel API v1 Deprecation: What to Check and Migrate',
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
      <HighLevelAPIV1DeprecationClient />
    </>
  );
}