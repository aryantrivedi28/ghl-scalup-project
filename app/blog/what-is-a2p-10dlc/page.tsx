import { Metadata } from 'next';
import WhatIsA2P10DLCCLient from './client';

const SLUG = 'what-is-a2p-10dlc';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/what-is-a2p-10dlc-og.jpg`;
const TITLE = 'What Is A2P 10DLC? A Guide for GoHighLevel Users';
const DESCRIPTION =
  'A2P 10DLC is the US carrier registration GHL users must complete before sending automated SMS. What it is, why it exists, its cost and how to register.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    'a2p 10dlc, what is a2p 10dlc, a2p 10dlc meaning, what is a2p registration gohighlevel, gohighlevel a2p 10dlc, a2p vs 10dlc difference, why does gohighlevel need a2p registration, is a2p 10dlc required',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-06-27T00:00:00Z',
    modifiedTime: '2026-06-27T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['A2P 10DLC', 'GoHighLevel', 'SMS Compliance', '2026'],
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
  category: 'GoHighLevel Guides',
};

const FAQS = [
  {
    q: 'What is A2P 10DLC?',
    a: 'A2P 10DLC is the US carrier registration system requiring businesses that send automated text messages from standard 10 digit phone numbers to register their identity and messaging purpose with The Campaign Registry before carriers reliably deliver those messages.',
  },
  {
    q: 'Is A2P 10DLC registration required for GoHighLevel users?',
    a: 'Yes, if you send automated SMS to US phone numbers from a standard 10 digit number through GoHighLevel. This includes missed call text back, appointment reminders, and any other automated SMS workflow.',
  },
  {
    q: 'What is the difference between brand registration and campaign registration?',
    a: 'Brand registration verifies who your business is. Campaign registration verifies what kind of messages you send and why. Brand registration must be approved before campaign registration can be submitted.',
  },
  {
    q: 'Does A2P 10DLC apply to WhatsApp?',
    a: 'No. WhatsApp messages travel over the internet rather than carrier SMS networks, so A2P 10DLC does not apply, though WhatsApp has its own separate requirements through Meta.',
  },
  {
    q: 'What happens if I send SMS without completing A2P registration?',
    a: 'As of February 2025, major US carriers block unregistered A2P 10DLC traffic outright rather than delaying it. Messages will appear to send successfully inside GoHighLevel but will not reach the recipient.',
  },
  {
    q: 'Does A2P registration guarantee my messages will be delivered?',
    a: 'No. Registration establishes your identity and use case within the system, but actual delivery still depends on factors including message content, consent documentation, sending patterns, and carrier filtering behavior at the time of sending.',
  },
  {
    q: 'Can I register directly with The Campaign Registry?',
    a: "No. Registration is submitted through your Campaign Service Provider, which for GoHighLevel users is its built in phone system. You complete the required information in GoHighLevel's Trust Center rather than registering with TCR directly.",
  },
  {
    q: 'Does A2P 10DLC apply to Canadian numbers?',
    a: 'It depends on what the number is used for and when it was acquired. Requirements for Canadian numbers differ from US requirements in some cases; see the dedicated Canadian numbers guide for current specifics rather than assuming US rules apply directly.',
  },
];

export default function WhatIsA2P10DLCPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: TITLE,
    description: DESCRIPTION,
    image: OG_IMAGE,
    datePublished: '2026-06-27',
    dateModified: '2026-06-27',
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

  const definedTermSchema = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    name: 'A2P 10DLC',
    description:
      'Application-to-Person 10-Digit Long Code. The US carrier registration system requiring businesses sending automated SMS from 10-digit phone numbers to register their brand and campaign with The Campaign Registry before messages are delivered.',
    inDefinedTermSet: {
      '@type': 'DefinedTermSet',
      name: 'SMS Compliance Terminology',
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />
      <WhatIsA2P10DLCCLient />
    </>
  );
}