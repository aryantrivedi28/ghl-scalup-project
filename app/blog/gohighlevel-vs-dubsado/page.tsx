// app/blog/gohighlevel-vs-dubsado/page.tsx
import { Metadata } from 'next';
import GoHighLevelVsDubsadoClient from './client';

const SLUG = 'gohighlevel-vs-dubsado';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/blog-images/gohighlevel-vs-dubsado-og.jpg`;

export const metadata: Metadata = {
  title: 'GoHighLevel vs Dubsado: An Honest Comparison (2026)',
  description:
    'GoHighLevel or Dubsado? Compare features, pricing and fit for solo consultants, creatives and agencies, plus when to use both or stay put.',
  keywords:
    'GoHighLevel vs Dubsado, Dubsado vs GoHighLevel, GoHighLevel or Dubsado, Dubsado alternative, GoHighLevel vs Dubsado pricing, best CRM for service businesses',
  authors: [{ name: 'GHL Scale Up Team' }],
  category: 'GoHighLevel Comparison',
  openGraph: {
    title: 'GoHighLevel vs Dubsado: An Honest Comparison (2026)',
    description:
      'GoHighLevel or Dubsado? Compare features, pricing and fit for solo consultants, creatives and agencies, plus when to use both or stay put.',
    url: CANONICAL,
    siteName: 'GHL Scale Up',
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'GoHighLevel vs Dubsado: An Honest Comparison (2026)',
      },
    ],
    locale: 'en_US',
    type: 'article',
    publishedTime: '2026-10-13T00:00:00.000Z',
    modifiedTime: '2026-10-13T00:00:00.000Z',
    authors: ['GHL Scale Up Team'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GoHighLevel vs Dubsado: An Honest Comparison (2026)',
    description:
      'GoHighLevel or Dubsado? Compare features, pricing and fit for solo consultants, creatives and agencies, plus when to use both or stay put.',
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
    q: 'What is the difference between GoHighLevel and Dubsado?',
    a: 'GoHighLevel is organized around leads and communication: forms, funnels, pipelines, workflows, email and SMS, with agency features. Dubsado is organized around client projects: proposals, contracts, invoices, scheduling, portals and Flows for small service businesses.',
  },
  {
    q: 'Is GoHighLevel better than Dubsado?',
    a: 'Neither is better in general. GoHighLevel suits lead generation, pipelines, campaigns and multi-client operations. Dubsado suits a structured client flow for a solo or small service business.',
  },
  {
    q: 'Is Dubsado a CRM?',
    a: 'It has client records and project management, but Dubsado states it is not a sales CRM. It does not provide prospecting or an outbound pipeline.',
  },
  {
    q: 'Is GoHighLevel suitable for freelancers?',
    a: 'It can be, particularly for freelancers who rely on lead generation and follow-up. It involves more configuration and usage-based charges for messaging, so check whether you need that breadth.',
  },
  {
    q: 'Is Dubsado suitable for marketing agencies?',
    a: "For an agency's own proposals, contracts and invoices, possibly. For running client campaigns or multiple client accounts, Dubsado is not designed for it.",
  },
  {
    q: 'Which is better for proposals and contracts?',
    a: "Both support proposals, contracts and e-signatures. Dubsado's approach centers on packages and a project; GoHighLevel's Documents & Contracts has no conditional logic. Test each with your own contract.",
  },
  {
    q: 'Which is better for marketing automation?',
    a: 'GoHighLevel, if you need email and SMS campaigns, funnels and multi-channel follow-up. Dubsado states it is not a mass email platform.',
  },
  {
    q: 'Can GoHighLevel replace Dubsado, or Dubsado replace GoHighLevel?',
    a: "GoHighLevel can cover much of Dubsado's client flow with more setup. Dubsado cannot replace GoHighLevel's marketing, pipeline and agency features. Whether a replacement is worthwhile depends on your process, not on feature coverage.",
  },
  {
    q: 'Can GoHighLevel and Dubsado work together?',
    a: "Via Zapier or custom work, within the limits above. We found no native integration, and Dubsado's Zapier integration requires Premier. Decide record ownership before connecting them.",
  },
  {
    q: 'Which is cheaper?',
    a: "On subscription alone, Dubsado's published plans cost less than GoHighLevel's. That is not the whole cost: GoHighLevel adds usage-based charges and Dubsado adds user and brand add-ons. Compare what you need to use.",
  },
  {
    q: 'Is it worth switching from Dubsado to GoHighLevel?',
    a: 'Only if you have a requirement Dubsado cannot meet, such as outbound campaigns or multi-client operation. If the issue is an inconsistent setup, improving it is usually cheaper than migrating.',
  },
];

export default function GoHighLevelVsDubsadoPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'GoHighLevel vs Dubsado: Which Platform Is Right for Your Business?',
    description:
      'GoHighLevel or Dubsado? Compare features, pricing and fit for solo consultants, creatives and agencies, plus when to use both or stay put.',
    image: [OG_IMAGE],
    datePublished: '2026-10-13T00:00:00.000Z',
    dateModified: '2026-10-13T00:00:00.000Z',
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
      name: 'GoHighLevel vs Dubsado Comparison',
      description: 'A comprehensive comparison of GoHighLevel and Dubsado for 2026',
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
        name: 'GoHighLevel vs Dubsado: An Honest Comparison (2026)',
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
      <GoHighLevelVsDubsadoClient />
    </>
  );
}