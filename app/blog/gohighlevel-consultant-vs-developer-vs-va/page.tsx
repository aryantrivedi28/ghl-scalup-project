import { Metadata } from 'next';
import Script from 'next/script';
import GHLRolesComparisonClient from './client';

const SLUG = 'gohighlevel-consultant-vs-developer-vs-va';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/${SLUG}-og.jpg`;

export const metadata: Metadata = {
  title: 'GoHighLevel Consultant vs Developer vs VA: Who to Hire',
  description:
    'Not sure whether you need a GoHighLevel consultant, developer or VA? Compare what each does, typical costs and which fits your project and budget.',
  keywords:
    'GoHighLevel consultant vs developer vs VA, GoHighLevel consultant, GoHighLevel developer, GoHighLevel virtual assistant, GHL VA, GoHighLevel expert, GHL developer, GoHighLevel API developer, hire GoHighLevel consultant, GoHighLevel implementation partner',
  authors: [{ name: 'Radhika Agrawal' }],
  openGraph: {
    title: 'GoHighLevel Consultant vs Developer vs VA: Who to Hire',
    description:
      'Not sure whether you need a GoHighLevel consultant, developer or VA? Compare what each does, typical costs and which fits your project and budget.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-12-07T00:00:00Z',
    modifiedTime: '2026-12-07T00:00:00Z',
    authors: ['Radhika Agrawal'],
    tags: ['GoHighLevel', 'Hire Guide', 'Consultant', 'Developer', 'VA', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Four GoHighLevel roles compared: a consultant decides, an implementer builds, a developer extends with code and a VA operates the system.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel Consultant vs Developer vs VA: Who to Hire',
    description:
      'Not sure whether you need a GoHighLevel consultant, developer or VA? Compare what each does, typical costs and which fits your project and budget.',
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
    q: 'What is a GHL VA?',
    a: 'A GHL VA is a virtual assistant trained to work inside GoHighLevel. They handle the daily running of an account, such as contact management, pipeline updates, campaigns, inbox follow-up, reporting and routine workflow edits. Skill levels vary widely, from admin-level support to VAs who can build standard workflows and onboard sub-accounts.',
  },
  {
    q: 'Can a GoHighLevel VA build workflows and automations?',
    a: 'Yes, a trained GoHighLevel VA can usually build and edit standard workflows from a clear specification. Designing complex, multi-branch automations or anything involving custom code or API integrations is better suited to an implementer or developer. Check the VA\u2019s past work rather than assuming either way.',
  },
  {
    q: 'Do I need a developer to customise GoHighLevel?',
    a: 'Usually not. Most customisation, including pipelines, custom fields, forms, workflows, webhooks and Zapier or Make connections, is native configuration that an implementer can handle. You need a developer for API v2.0 integrations, Custom Code workflow actions, custom apps or external database connections.',
  },
  {
    q: 'What is the difference between a GoHighLevel consultant and a GoHighLevel expert?',
    a: 'A consultant advises and decides: they plan the CRM, audit accounts and recommend what to build. \u201cGoHighLevel expert\u201d is an umbrella term that usually describes someone who builds and configures the system. Some people do both, so ask what they are responsible for rather than relying on the title.',
  },
  {
    q: 'Can one person be my consultant, developer and VA?',
    a: 'For a smaller account, yes, if they can show evidence of strategy, build and operational work. As the account grows or custom code appears, it often makes sense to split roles. Ask who owns strategy, building, custom code and daily operations.',
  },
  {
    q: 'Is HighLevel certification still worth checking?',
    a: 'Yes, as one signal among several. HighLevel\u2019s paid Certified Admin Program is scheduled to sunset on 4 January 2027 and is being replaced by the HighLevel Partner Network, with Builder, Advisor and AI Implementation assessments. A credential shows platform knowledge, not delivery quality, so combine it with portfolio evidence and a practical test.',
  },
  {
    q: 'How much does a GoHighLevel VA cost compared with a developer?',
    a: 'Published examples for Philippines-based GoHighLevel VAs include $6\u2013$8 per hour in one employer job post and $8.50\u2013$16 per hour from a VA staffing service. One developer-services vendor estimates experienced GoHighLevel developers at $15\u2013$40 per hour in South and Southeast Asia and $60\u2013$150 per hour in the US and Canada. These are vendor and job-post figures, not market averages. See the cost section above for sources and dates.',
  },
];

export default function GHLRolesComparisonPage() {
  return (
    <>
      <Script
        id="blogposting-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: 'GoHighLevel Consultant, Developer or VA: Who Should You Hire?',
            description:
              'Not sure whether you need a GoHighLevel consultant, developer or VA? Compare what each does, typical costs and which fits your project and budget.',
            image: OG_IMAGE,
            datePublished: '2026-12-07',
            dateModified: '2026-12-07',
            author: {
              '@type': 'Person',
              name: 'Radhika Agrawal',
              jobTitle: 'VP Growth and Marketing',
              worksFor: {
                '@type': 'Organization',
                name: 'GHL Scale Up',
                url: 'https://www.ghlscaleup.com',
              },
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
              'GoHighLevel consultant vs developer vs VA',
              'GoHighLevel consultant',
              'GoHighLevel developer',
              'GoHighLevel virtual assistant',
              'GHL VA',
              'hire GoHighLevel consultant',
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
              { '@type': 'ListItem', position: 3, name: 'GoHighLevel Consultant vs Developer vs VA', item: CANONICAL },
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

      <GHLRolesComparisonClient />
    </>
  );
}