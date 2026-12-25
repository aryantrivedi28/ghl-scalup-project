import { Metadata } from 'next';
import Script from 'next/script';
import GetFirst10GHLSAASClientsClient from './client';

const SLUG = 'get-first-10-gohighlevel-saas-clients';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/get-first-10-gohighlevel-saas-clients-og.jpg`;
const TITLE = 'How to Get Your First 10 GoHighLevel SaaS Clients (2026)';
const DESCRIPTION =
  'Learn how to get your first 10 GoHighLevel SaaS clients through agency upsells, local outreach, free trials, founder-led content, and paid growth.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    'get first gohighlevel saas clients, ghl saas business, sell gohighlevel to local businesses, gohighlevel saas agency, first 10 ghl clients',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-07-28T00:00:00Z',
    modifiedTime: '2026-07-28T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel SaaS', 'Client Acquisition', 'Growth', '2026'],
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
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
  category: 'GoHighLevel SaaS',
};

const FAQS = [
  {
    q: 'Is a GoHighLevel SaaS business profitable?',
    a: 'It can be profitable when the offer is specific, customer acquisition is predictable, support is controlled, and clients remain active. The platform alone does not guarantee profit.',
  },
  {
    q: 'How long does it take to get the first 10 GoHighLevel SaaS clients?',
    a: 'There is no fixed timeline. An agency owner with existing clients may convert the first few customers quickly. A founder starting from zero may need several months of customer conversations, demos, trials, and follow-up. Focus on weekly activity and conversion rates rather than a promised deadline.',
  },
  {
    q: 'Should I offer a free trial?',
    a: 'A limited free trial can help educate early clients and create proof. It should have a clear scope, a success metric, staff training, and a scheduled conversion meeting.',
  },
  {
    q: 'Should I start with cold email?',
    a: 'For local SMEs, cold email is usually better as a supporting channel after you understand the niche and have proof. Manual outreach, networking, referrals, and founder-led content provide stronger feedback in the early stage.',
  },
  {
    q: 'Can I use Google Ads to get local clients?',
    a: 'Yes. Google Ads supports geographic targeting. However, you still need sufficient budget, a focused landing page, tracking, and a sales process. It is usually safer to validate the offer manually before scaling paid acquisition.',
  },
  {
    q: 'What should I post on social media?',
    a: 'Post product demonstrations, customer problems, founder lessons, behind-the-scenes builds, and real outcomes. Explain what the system does for the business, not only how the software works.',
  },
  {
    q: 'Should an existing agency launch a separate SaaS brand?',
    a: 'Not necessarily. Start by integrating the system into an offer your clients already buy. A separate brand can be created later if the product has a distinct niche, positioning, and acquisition strategy.',
  },
];

export default function GetFirst10GHLSAASClientsPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    description: DESCRIPTION,
    image: OG_IMAGE,
    datePublished: '2026-07-28',
    dateModified: '2026-07-28',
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
      { '@type': 'ListItem', position: 3, name: TITLE, item: CANONICAL },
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
      <Script
        id="article-schema"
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
      <GetFirst10GHLSAASClientsClient />
    </>
  );
}