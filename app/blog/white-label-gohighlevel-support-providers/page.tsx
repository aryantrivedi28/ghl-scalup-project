import { Metadata } from 'next';
import Script from 'next/script';
import WhiteLabelGHLSupportProvidersClient from './client';

const SLUG = 'white-label-gohighlevel-support-providers';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/${SLUG}-og.jpg`;

export const metadata: Metadata = {
  title: 'White-Label GoHighLevel Support Providers Compared (2026)',
  description:
    'Compare white-label GoHighLevel support providers: support desks, fulfilment partners and VAs. Published channels, hours, pricing and how to choose safely.',
  keywords:
    'white label GoHighLevel support, white-label GHL support, white label GoHighLevel support providers, white-label GoHighLevel customer support, GoHighLevel agency support, white-label GoHighLevel support desk, GoHighLevel virtual assistant, GoHighLevel implementation partner, HighLevel Premium Support',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'White-Label GoHighLevel Support Providers Compared (2026)',
    description:
      'Compare white-label GoHighLevel support providers: support desks, fulfilment partners and VAs. Published channels, hours, pricing and how to choose safely.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-12-02T00:00:00Z',
    modifiedTime: '2026-12-02T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'White Label', 'Agency', 'Hire Guide', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'How white-label GoHighLevel support sits between HighLevel, the agency and its clients',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'White-Label GoHighLevel Support Providers Compared (2026)',
    description:
      'Compare white-label GoHighLevel support providers: support desks, fulfilment partners and VAs. Published channels, hours, pricing and how to choose safely.',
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
    q: 'Does GoHighLevel offer white-label support?',
    a: "No. As of December 2026, HighLevel's pricing page and help centre do not list a white-label support service. Its Premium Support add-on ($500 a month, available after 90 days) gives your agency priority tickets, a Technical Account Manager and a Slack channel, but it is support for the agency, not for your clients under your brand.",
  },
  {
    q: 'Can my sub-account clients contact HighLevel support directly?',
    a: "No. HighLevel states that only agency admins and agency users can access its support, and that location admins and location users cannot. Clients in sub-accounts do not see HighLevel's support button, so their questions come to your agency or to the white-label provider you choose.",
  },
  {
    q: 'Will my clients know support is outsourced?',
    a: 'Not if the provider works under your brand and you set it up carefully. Extendly, for example, states that its agents sign responses as your team. Check the reply signatures, the email domain replies send from, and where the knowledge base is hosted before you go live.',
  },
  {
    q: 'What is the difference between white-label support and a GoHighLevel VA?',
    a: "A white-label support desk covers your clients across set hours and channels, often 24/7, and usually handles many agencies' clients with a shared team. A dedicated GoHighLevel VA works a fixed number of hours inside your account and can handle support, builds or admin, but coverage is limited to the hours you buy.",
  },
  {
    q: 'What access does a white-label support provider need?',
    a: 'Only what the role requires. Create an individual user for each provider agent, use an Account-type user limited to the sub-accounts they support where practical, and never share your owner login or forward login codes. Remove access as soon as the engagement ends.',
  },
  {
    q: 'Can a white-label provider fix HighLevel bugs?',
    a: 'No. A provider can diagnose a problem, find workarounds and document it, but only HighLevel can fix platform bugs. Only validated agency admins or agency users can raise HighLevel support tickets, so agree in advance who files them and how your client is kept informed.',
  },
  {
    q: 'Is white-label support worth it for a small agency?',
    a: 'It depends on your client count, after-hours demand and in-house skills. With a handful of clients, an AI-first plan, a part-time VA or answering support yourself may be enough. As client numbers grow or clients expect evening and weekend answers, a dedicated support desk becomes easier to justify.',
  },
];

export default function WhiteLabelGHLSupportProvidersPage() {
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
              'Best White-Label GoHighLevel Support Providers for Agencies (2026 Comparison)',
            description:
              'Compare white-label GoHighLevel support providers: support desks, fulfilment partners and VAs. Published channels, hours, pricing and how to choose safely.',
            image: OG_IMAGE,
            datePublished: '2026-12-02',
            dateModified: '2026-12-02',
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
              'white label GoHighLevel support',
              'white-label GHL support',
              'white label GoHighLevel support providers',
              'GoHighLevel agency support',
              'white-label GoHighLevel support desk',
              'GoHighLevel virtual assistant',
              'GoHighLevel implementation partner',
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
                name: 'White-Label GoHighLevel Support Providers',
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

      <WhiteLabelGHLSupportProvidersClient />
    </>
  );
}