import { Metadata } from 'next';
import Script from 'next/script';
import HiringCustomGHLCRMBuilderClient from './client';

const SLUG = 'hiring-custom-gohighlevel-crm-builder';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/${SLUG}-og.jpg`;

export const metadata: Metadata = {
  title: 'Hiring a GoHighLevel CRM Builder? What to Look For',
  description:
    'Hiring someone to build a custom GoHighLevel CRM? Learn what a proper service-business build includes, what to ask, red flags and what you should own.',
  keywords:
    'hiring custom GoHighLevel CRM builder, custom GoHighLevel CRM, GoHighLevel CRM setup, GHL CRM setup, GoHighLevel implementation partner, GoHighLevel CRM specialist, properly built GoHighLevel CRM, CRM for service businesses, GoHighLevel snapshot, custom objects GoHighLevel, A2P 10DLC, GoHighLevel certification, GoHighLevel CRM audit',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'Hiring a GoHighLevel CRM Builder? What to Look For',
    description:
      'Hiring someone to build a custom GoHighLevel CRM? Learn what a proper service-business build includes, what to ask, red flags and what you should own.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-12-01T00:00:00Z',
    modifiedTime: '2026-12-01T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'CRM', 'Hire Guide', 'Service Business', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Checklist for evaluating a custom GoHighLevel CRM build for a service business',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'Hiring a GoHighLevel CRM Builder? What to Look For',
    description:
      'Hiring someone to build a custom GoHighLevel CRM? Learn what a proper service-business build includes, what to ask, red flags and what you should own.',
    images: [OG_IMAGE],
  },
  alternates: { canonical: CANONICAL },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
};

const FAQS = [
  {
    q: 'How long does it take to build a custom GoHighLevel CRM?',
    a: "It depends on scope. A build with one pipeline, a booking calendar and a handful of follow-up workflows takes far less time than one with several pipelines, integrations and a data migration. Ask for a timeline broken into phases (discovery, build, testing, training and launch) and allow for your own team's time to answer questions and review the work. A2P 10DLC approval can also affect when SMS goes live.",
  },
  {
    q: "Should my CRM be built in my account or the builder's agency account?",
    a: 'Ideally, in an account or sub-account your business owns and pays for. If it must sit under the builder\'s agency account, get a written agreement covering how and when it will be transferred to you and what happens if the relationship ends.',
  },
  {
    q: 'Is a GoHighLevel snapshot the same as a custom CRM?',
    a: 'No. A snapshot copies configuration such as pipelines, workflows and templates, but not your contacts or customer history. It can be a useful starting point, but it still needs to be adapted to your process before it becomes a properly built CRM.',
  },
  {
    q: 'Do I need a HighLevel-certified admin?',
    a: "Not necessarily. Certification shows that someone has studied and been tested on the platform, which is a helpful signal. It doesn't show that they understand your type of business, so check their discovery process and past work as well.",
  },
  {
    q: 'What should I receive when the build is finished?',
    a: 'Admin access for your team, an architecture summary, a list of workflows, SOPs, recorded walkthroughs, an integration list with account owners, a test log, a list of known issues and written support terms. The handover checklist above lists each item.',
  },
  {
    q: 'Should I get a GoHighLevel CRM audit before hiring someone to rebuild?',
    a: 'If you already have a GoHighLevel account, yes. An audit shows what is working, what is broken and what can be kept, so you only pay to rebuild what genuinely needs it.',
  },
  {
    q: 'How much does it cost to hire someone to build a GoHighLevel CRM?',
    a: 'Cost depends on the number of processes, workflows and integrations, whether data migration is needed and whether custom development is involved. Ask for a proposal that lists deliverables and keeps platform costs separate. The proposal section above explains what to compare, and our pricing guide linked there covers common pricing models.',
  },
];

export default function HiringCustomGHLCRMBuilderPage() {
  return (
    <>
      {/* BlogPosting Schema */}
      <Script
        id="blogposting-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline:
              'What to Look for When Hiring Someone to Build a Custom GoHighLevel CRM for Your Service Business',
            description:
              'Hiring someone to build a custom GoHighLevel CRM? Learn what a proper service-business build includes, what to ask, red flags and what you should own.',
            image: OG_IMAGE,
            datePublished: '2026-12-01',
            dateModified: '2026-12-01',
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
            articleSection: 'Hire Guide',
            keywords: [
              'hiring custom GoHighLevel CRM builder',
              'custom GoHighLevel CRM',
              'GoHighLevel CRM setup',
              'GoHighLevel implementation partner',
              'properly built GoHighLevel CRM',
              'CRM for service businesses',
              'GoHighLevel snapshot',
              'custom objects GoHighLevel',
              'A2P 10DLC',
              'GoHighLevel certification',
            ],
            mainEntityOfPage: { '@type': 'WebPage', '@id': CANONICAL },
          }),
        }}
      />

      {/* BreadcrumbList Schema */}
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://www.ghlscaleup.com/',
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
                name: 'Hiring a Custom GoHighLevel CRM Builder',
                item: CANONICAL,
              },
            ],
          }),
        }}
      />

      {/* FAQPage Schema (server-rendered, identical text to visible FAQs) */}
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQS.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }),
        }}
      />

      <HiringCustomGHLCRMBuilderClient />
    </>
  );
}