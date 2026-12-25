import { Metadata } from 'next';
import GoHighLevelAbandonedCheckoutClient from './client';

const SLUG = 'gohighlevel-abandoned-checkout';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/blog-images/gohighlevel-abandoned-checkout-og.jpg`;
const TITLE = 'GoHighLevel Abandoned Checkout Automation to Recover Sales';
const DESCRIPTION =
  'How GoHighLevel detects abandoned checkouts, what the trigger data includes, and how to build a recovery workflow that stops after purchase.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    'GoHighLevel abandoned checkout, GoHighLevel abandoned checkout automation, GoHighLevel abandoned checkout workflow, Shopify abandoned checkout GoHighLevel, GoHighLevel abandoned checkout trigger, abandoned checkout recovery GoHighLevel, GoHighLevel abandoned cart workflow',
  authors: [{ name: 'GHL Scale Up Team' }],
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
    images: ['/blog-images/gohighlevel-abandoned-checkout-twitter.jpg'],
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
  category: 'GoHighLevel Ecommerce',
};

const FAQS = [
  {
    q: 'Does GoHighLevel have abandoned cart automation?',
    a: 'It has an Abandoned Checkout trigger, specifically tied to checkout being started and not completed after an identifiable shopper entered an email not a general "cart" trigger covering earlier browsing behavior.',
  },
  {
    q: 'Does GoHighLevel work with Shopify abandoned checkout?',
    a: 'Yes, through the unified Abandoned Checkout trigger, filtered to Order Source: External and Sub-Source: Shopify.',
  },
  {
    q: 'How does GoHighLevel detect an abandoned checkout?',
    a: "A shopper enters checkout, provides an email, and doesn't complete payment within a duration you configure in minutes; once that window passes, the trigger fires.",
  },
  {
    q: 'Can GoHighLevel send abandoned checkout emails and SMS?',
    a: 'Yes, using standard workflow actions once the Abandoned Checkout trigger has fired email and SMS both work, subject to the contact having a valid address/number and, for SMS, proper consent.',
  },
  {
    q: 'How do I stop an abandoned checkout workflow after purchase?',
    a: 'Add a Goal Event with the Payment Received goal type, filtered to success, and set it to end the workflow once met this checks continuously rather than only at one point in the sequence.',
  },
  {
    q: 'Why is my GoHighLevel abandoned checkout workflow not triggering?',
    a: "Most often because no email was captured before abandonment, the ecommerce source isn't connected or the workflow isn't published, or the filters are excluding the test scenario.",
  },
  {
    q: 'Does abandoned checkout work with the GoHighLevel Ecommerce Store?',
    a: 'Yes, using the same trigger with Order Source set to Store and the native Store also sends its own automatic abandoned checkout email by default, separate from any custom workflow.',
  },
];

export default function Page() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    description: DESCRIPTION,
    image: OG_IMAGE,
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
      name: 'GoHighLevel Abandoned Checkout Automation',
      description: 'A comprehensive guide to GoHighLevel abandoned checkout automation',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.ghlscaleup.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: 'https://www.ghlscaleup.com/blog',
      },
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
      <GoHighLevelAbandonedCheckoutClient />
    </>
  );
}