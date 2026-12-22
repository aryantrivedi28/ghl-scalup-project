// app/blog/what-is-gohighlevel/page.tsx
import { Metadata } from 'next';
import WhatIsGoHighLevelClient from './client';

const SLUG = 'what-is-gohighlevel';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/ghl-what-is-og.jpg`;

export const metadata: Metadata = {
  title: 'What Is GoHighLevel? Complete 2026 Guide for Agencies',
  description:
    'GoHighLevel explained in plain English -- what it does, who it is for, and how it replaces 8 tools for $297/mo. Updated May 2026.',
  keywords:
    'GoHighLevel, GHL, what is GoHighLevel, GoHighLevel guide, GHL CRM, marketing automation platform, GoHighLevel features, GoHighLevel pricing',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'What Is GoHighLevel? The Complete Guide for 2026',
    description:
      'GoHighLevel (GHL) is an all-in-one CRM and marketing platform built for agencies and service businesses. Complete guide with features, pricing, and setup tips.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-05-02T00:00:00Z',
    modifiedTime: '2026-05-02T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'CRM', 'Marketing Automation', 'Agency Tools'],
    images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'What Is GoHighLevel? The Complete Guide for 2026',
    description:
      'GoHighLevel (GHL) is an all-in-one CRM and marketing platform built for agencies and service businesses.',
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
    q: 'What is GoHighLevel used for?',
    a: 'GoHighLevel is used by marketing agencies and service businesses to manage leads, automate follow-ups, build funnels, run email and SMS campaigns, handle bookings, collect reviews, and build white-label SaaS products. It replaces 8+ separate marketing and CRM tools in one platform.',
  },
  {
    q: 'Is GoHighLevel a CRM?',
    a: 'Yes. GoHighLevel has a full CRM with contact management, pipeline tracking, tagging, segmentation, and a unified inbox that pulls messages from email, SMS, WhatsApp, and social channels. It replaces HubSpot, Salesforce, and Pipedrive for the majority of agency and service business use cases.',
  },
  {
    q: 'How much does GoHighLevel cost?',
    a: 'GoHighLevel costs $97/month for the Starter plan, $297/month for the Unlimited plan (most popular for agencies), and $497/month for the Agency Pro SaaS plan. All plans include unlimited contacts and users. Usage fees for SMS, email, and phone calls apply separately.',
  },
  {
    q: 'What is a GoHighLevel sub-account?',
    a: 'A sub-account is a separate client workspace inside your agency account. Each sub-account has its own CRM, funnels, automations, contacts, and settings, fully isolated from other clients. The Starter plan includes 3 sub-accounts. Unlimited and Agency Pro include unlimited sub-accounts.',
  },
  {
    q: 'What is a GoHighLevel Snapshot?',
    a: 'A Snapshot is a pre-built copy of a complete sub-account including all workflows, funnels, pipelines, and settings. Agencies create one master Snapshot and deploy it to new clients in minutes, eliminating the need to rebuild from scratch for every new client.',
  },
  {
    q: 'Does GoHighLevel have a free trial?',
    a: 'Yes. GoHighLevel offers a 14-day free trial with full access to all platform features on your chosen plan. No credit card is required to start. Use the trial to set up one pipeline, build one automation, and run a real lead through the system.',
  },
  {
    q: 'How is GoHighLevel different from HubSpot?',
    a: "HubSpot is built for a single company's internal marketing and sales team. GoHighLevel is built for agencies managing multiple client accounts. GoHighLevel has flat-rate pricing with unlimited contacts and users, white-labelling, and sub-accounts. A 10-client agency setup on HubSpot can exceed $8,000/month compared to $297/month on GHL Unlimited.",
  },
  {
    q: 'Is GoHighLevel worth it?',
    a: 'For agencies and service businesses that set it up properly, yes. GoHighLevel at $97-$297/month replaces 8+ tools that typically cost $600-$1,500/month combined. The main risk is paying for a subscription and only using 15-20% of the platform, which is why a proper setup from day one matters.',
  },
];

export default function WhatIsGoHighLevelPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'What Is GoHighLevel? The Complete Guide for 2026',
    description:
      "GoHighLevel (GHL) is an all-in-one CRM and marketing platform built for agencies and service businesses. This plain-English guide explains what it does, who it's for, and how it's priced.",
    image: OG_IMAGE,
    datePublished: '2026-05-02',
    dateModified: '2026-05-02',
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
      { '@type': 'ListItem', position: 3, name: 'What Is GoHighLevel? Complete Guide 2026', item: CANONICAL },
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
      <WhatIsGoHighLevelClient />
    </>
  );
}