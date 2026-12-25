import { Metadata } from 'next';
import Script from 'next/script';
import BestCRMForCoachesClient from './client';

const SLUG = 'best-crm-for-coaches';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/best-crm-for-coaches-og.jpg`;
const TITLE = "Best CRM for a Coaching Business: Buyer's Guide (2026)";
const DESCRIPTION =
  'GoHighLevel, HubSpot, Kajabi or ClickFunnels? Compare the best CRMs for coaches by business model, sales process, pricing, automation and total cost.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    'best crm for coaches, crm for coaching business, gohighlevel for coaches, hubspot for coaches, kajabi for coaches, clickfunnels for coaches, coaching crm comparison, crm for high-ticket coaching, best crm for online coaches, crm for business coaches, crm for life coaches, crm for group coaching',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-08-19T00:00:00Z',
    modifiedTime: '2026-08-19T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['CRM', 'Coaches', 'GoHighLevel', 'HubSpot', 'Kajabi', 'ClickFunnels', 'Comparison', '2026'],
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
    q: 'What is the best CRM for coaches?',
    a: 'There is no universal winner. GoHighLevel is particularly strong for lead-generation and discovery-call-driven coaching; HubSpot for sophisticated CRM and team operations; Kajabi for course and membership businesses; and ClickFunnels for funnel-first businesses.',
  },
  {
    q: 'Is GoHighLevel good for coaches?',
    a: 'Yes, especially when the business depends on lead capture, sales pipelines, appointment booking, automated follow-up, funnels and communication.',
  },
  {
    q: 'Is HubSpot good for coaching businesses?',
    a: 'Yes. It is particularly suitable for executive, corporate and team-based coaching businesses that need structured CRM, reporting and sales operations.',
  },
  {
    q: 'Is Kajabi a CRM?',
    a: 'Kajabi includes customer and marketing functionality, but its primary strength is as a platform for experts selling and delivering courses, memberships and digital products.',
  },
  {
    q: 'Is ClickFunnels a CRM?',
    a: 'ClickFunnels includes customer and selling functionality, but its central strength is funnel-based selling and conversion.',
  },
  {
    q: 'Can GoHighLevel replace Kajabi?',
    a: 'It can cover course, membership and community functionality, but a course-first business should compare the actual learning and community experience before replacing Kajabi.',
  },
  {
    q: 'Can GoHighLevel replace ClickFunnels?',
    a: 'For many businesses it can provide both funnel and CRM/automation functionality. Whether migration is worthwhile depends on the existing system and broader operational needs.',
  },
  {
    q: 'Is GoHighLevel better than HubSpot for coaches?',
    a: 'Not universally. GoHighLevel is often attractive for independent and small coaching businesses focused on marketing, sales automation and tool consolidation. HubSpot can be better for larger or more complex B2B coaching organizations.',
  },
  {
    q: 'Is Kajabi better than GoHighLevel for coaches?',
    a: 'If course and membership delivery are the center of the business, Kajabi may be better. If lead generation, CRM, discovery calls and automated follow-up are the center, GoHighLevel may be better.',
  },
  {
    q: 'What is the best CRM for high-ticket coaching?',
    a: 'GoHighLevel and HubSpot are strong candidates to evaluate first. The choice depends on sales complexity, team size, reporting needs and automation requirements.',
  },
  {
    q: 'What is the best CRM for online coaches?',
    a: 'Discovery-call-driven online coaches should evaluate GoHighLevel or HubSpot; course-first coaches should evaluate Kajabi; funnel-first coaches should evaluate ClickFunnels or GoHighLevel.',
  },
  {
    q: 'What CRM should a business coach use?',
    a: 'A business coach selling through applications and discovery calls should evaluate GoHighLevel and HubSpot first. A business coach selling primarily courses should also evaluate Kajabi.',
  },
  {
    q: 'What CRM should a life coach use?',
    a: 'A referral-led life coach may need only a simple system. A life coach using paid acquisition, applications, discovery calls and automated follow-up should evaluate GoHighLevel.',
  },
  {
    q: 'What is the best CRM for group coaching?',
    a: 'It depends on whether the program is sales-led or course/community-led. GoHighLevel is strong for sales-led programs; Kajabi is strong for course/community-led programs.',
  },
  {
    q: 'Should coaches use more than one platform?',
    a: 'Sometimes. Separating acquisition and sales from course delivery can produce a better system than forcing one platform to handle every job.',
  },
  {
    q: 'How much does a coaching CRM cost?',
    a: 'Pricing ranges from free CRM options to several hundred dollars per month. Compare subscription, usage, payments, additional tools, implementation and maintenance.',
  },
  {
    q: 'How do I migrate to GoHighLevel?',
    a: 'Map contacts, fields, tags, pipelines, workflows, forms, calendars, funnels, payments and integrations. Clean the data, design the new architecture, rebuild and test workflows, then migrate in a controlled way.',
  },
  {
    q: 'What should coaches automate first?',
    a: 'Start with new-lead response, application confirmation, booking reminders, no-show recovery, post-call follow-up, onboarding and reactivation.',
  },
];

export default function BestCRMForCoachesPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    description: DESCRIPTION,
    image: OG_IMAGE,
    datePublished: '2026-08-19',
    dateModified: '2026-08-19',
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
      <BestCRMForCoachesClient />
    </>
  );
}