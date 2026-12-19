import { Metadata } from 'next';
import Script from 'next/script';
import GHLClientOnboardingClient from './client';

const SLUG = 'gohighlevel-client-onboarding-va-vs-white-label';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/${SLUG}-og.jpg`;

export const metadata: Metadata = {
  title: 'GoHighLevel Client Onboarding: VA, Per Client or White-Label?',
  description:
    'Compare a GoHighLevel VA, pay-per-onboarding specialists and white-label teams on real cost per client, owner time and capacity at 2, 5, 10 and 20 clients a month.',
  keywords:
    'gohighlevel client onboarding, gohighlevel onboarding, ghl va, white label fulfillment, agency fulfillment, dedicated GoHighLevel VA, ghl onboarding, white-label GoHighLevel team, cost per onboarding, snapshot, sub-account, A2P 10DLC, LC Phone, Agency Trust Center, Account-type user',
  authors: [{ name: 'Radhika Agrawal' }],
  openGraph: {
    title: 'GoHighLevel Client Onboarding: VA, Per Client or White-Label?',
    description:
      'Compare a GoHighLevel VA, pay-per-onboarding specialists and white-label teams on real cost per client, owner time and capacity at 2, 5, 10 and 20 clients a month.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-12-17T00:00:00Z',
    modifiedTime: '2026-12-17T00:00:00Z',
    authors: ['Radhika Agrawal'],
    tags: ['GoHighLevel', 'Client Onboarding', 'Hire Guide', 'VA', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Comparison of three GoHighLevel client onboarding models: dedicated VA, pay per onboarding and white-label fulfilment team',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel Client Onboarding: VA, Per Client or White-Label?',
    description:
      'Compare a GoHighLevel VA, pay-per-onboarding specialists and white-label teams on real cost per client, owner time and capacity at 2, 5, 10 and 20 clients a month.',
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
    q: 'How much does it cost to hire a GoHighLevel VA?',
    a: 'As of December 2026, VA Masters publishes offshore GoHighLevel VA rates of $8.50–$16 an hour, or about $1,360–$2,560 a month full time. Managed plans differ: GHL Scale Up (the publisher of this article) offers plans from $800 a month for 20 hours to $2,500 a month for 160 hours. Add the time you will spend training, supervising and checking the VA\u2019s work.',
  },
  {
    q: 'Is paying per client onboarding cheaper than hiring a VA?',
    a: 'Usually, at low volume, because you pay nothing in months without new clients. As volume grows, a VA\u2019s fixed cost is spread across more clients. In our illustration, a full-time VA beats a $648 full-build fee at about four onboardings a month, but the break-even point ranges from about 2 to 8 depending on the fee and whether the VA is part-time or full-time.',
  },
  {
    q: 'How much does white-label GoHighLevel onboarding cost?',
    a: 'Published examples checked in December 2026 range from $99–$149 per client for white-labelled, call-based onboarding (Extendly) to $799–$3,999 a month for blocks of 15–120 hours (E2M Solutions). Support plans that include a few onboarding hours start at $649 a month (Growthable). Scopes differ, so compare the cost of a finished, tested onboarding rather than the headline price.',
  },
  {
    q: 'Are there agencies that provide both GoHighLevel onboarding and daily support?',
    a: 'Yes. Some providers sell support plans that include monthly onboarding hours, and some white-label teams cover both. Treat onboarding and support as separate scopes in the agreement, with their own hours, response times and prices.',
  },
  {
    q: 'Can a VA onboard clients from a GoHighLevel snapshot?',
    a: 'Yes, a trained VA can create sub-accounts from a snapshot and customise them with a documented SOP. But HighLevel snapshots do not copy contacts, integrations, Stripe connections or phone numbers assigned to Voice AI agents, and snapshot funnels stay as drafts until a domain is connected. Domains, email authentication, A2P registration and integrations often need more experience or a review.',
  },
  {
    q: 'How can I give an outsourced team access to client sub-accounts securely?',
    a: 'Create a separate Account-type user for each person, limited to the sub-accounts they are working on, and give only the permissions they need. Do not share logins, keep Enhanced Security enabled, review permissions regularly and remove access when the work is complete.',
  },
  {
    q: 'Does a HighLevel certification guarantee that a provider is good?',
    a: 'No. Certification shows platform knowledge, not delivery quality. HighLevel\u2019s paid Certified Admin Program ends on 4 January 2027 and is being replaced by the HighLevel Partner Network, and HighLevel states that partners remain responsible for the services they deliver. Ask for work samples, references and details of the provider\u2019s QA process.',
  },
];

export default function GHLClientOnboardingPage() {
  return (
    <>
      <Script
        id="blogposting-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline:
              'GoHighLevel Client Onboarding: Hire a VA, Pay Per Onboarding or Use a White-Label Team?',
            description:
              'Compare a GoHighLevel VA, pay-per-onboarding specialists and white-label teams on real cost per client, owner time and capacity at 2, 5, 10 and 20 clients a month.',
            image: OG_IMAGE,
            datePublished: '2026-12-17',
            dateModified: '2026-12-17',
            author: {
              '@type': 'Person',
              name: 'Radhika Agrawal',
              jobTitle: 'VP Growth & Marketing',
              worksFor: {
                '@type': 'Organization',
                name: 'GHL Scale Up',
                url: 'https://www.ghlscaleup.com',
              },
            },
            publisher: {
              '@type': 'Organization',
              name: 'GHL Scale Up',
              url: 'https://www.ghlscaleup.com/',
              logo: {
                '@type': 'ImageObject',
                url: 'https://www.ghlscaleup.com/web-app-manifest-192x192.png',
              },
            },
            articleSection: 'Hire Guide',
            keywords: [
              'gohighlevel client onboarding',
              'gohighlevel onboarding',
              'ghl va',
              'white label fulfillment',
              'agency fulfillment',
              'dedicated GoHighLevel VA',
            ],
            mainEntityOfPage: { '@type': 'WebPage', '@id': CANONICAL },
          }),
        }}
      />

      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ghlscaleup.com/' },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.ghlscaleup.com/blog' },
              {
                '@type': 'ListItem',
                position: 3,
                name: 'GoHighLevel Client Onboarding',
                item: CANONICAL,
              },
            ],
          }),
        }}
      />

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

      <GHLClientOnboardingClient />
    </>
  );
}