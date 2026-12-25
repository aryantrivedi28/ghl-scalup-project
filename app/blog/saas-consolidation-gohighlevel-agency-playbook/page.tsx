// app/blog/saas-consolidation-gohighlevel-agency-playbook/page.tsx
import { Metadata } from 'next';
import SaaSConsolidationPlaybookClient from './client';

const SLUG = 'saas-consolidation-gohighlevel-agency-playbook';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/saas-consolidation-og.jpg`;

export const metadata: Metadata = {
  title: 'SaaS Consolidation With GoHighLevel: Agency Playbook',
  description:
    'How agencies turn tool sprawl into a packaged SaaS offering using GoHighLevel: pricing tiers, the retainer-to-recurring shift, and real MRR scaling examples.',
  keywords:
    'SaaS consolidation GoHighLevel, agency SaaS playbook 2026, GoHighLevel agency pricing strategy, retainer vs SaaS pricing agency, how to package GoHighLevel for clients, agency recurring revenue GoHighLevel, GoHighLevel SaaS Mode vs Agency Plan',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'SaaS Consolidation With GoHighLevel: Agency Playbook',
    description:
      'How agencies turn tool sprawl into a packaged SaaS offering: pricing tiers, the retainer-to-recurring shift, and real MRR scaling examples.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-06-12T00:00:00Z',
    modifiedTime: '2026-06-12T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'SaaS Consolidation', 'Agency Playbook', 'Recurring Revenue', '2026'],
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'SaaS Consolidation With GoHighLevel: Agency Playbook' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'SaaS Consolidation With GoHighLevel: Agency Playbook',
    description:
      'Pricing tiers, retainer-to-recurring shift, and real MRR scaling examples.',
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
    q: 'What is SaaS consolidation for agencies?',
    a: "SaaS consolidation, in the agency context, means packaging GoHighLevel's combined CRM, automation, and marketing capabilities into a branded software product that clients pay a recurring monthly fee to access, rather than billing clients for hours or a generic service retainer. The agency builds the system once using a Snapshot, then sells access to it across many clients through GoHighLevel's SaaS Mode, with automated billing and self-service client signup.",
  },
  {
    q: 'How is this different from just using GoHighLevel to replace my own tools?',
    a: 'Replacing your own tool stack with GoHighLevel is an internal operations decision that reduces your costs and improves your own efficiency. SaaS consolidation is a business model decision. It is about packaging that same consolidated capability and selling it to your clients as a recurring software product, shifting your revenue model from service retainers to recurring SaaS-style fees. The first is about your costs. The second is about your revenue model.',
  },
  {
    q: 'What GoHighLevel plan do you need for SaaS consolidation?',
    a: 'Agency Pro at $497 per month, sometimes called the SaaS Plan, is required for the full model. It includes automated client billing, custom pricing tiers, client self-signup, and a white-label mobile app. Agency Unlimited at $297 per month allows unlimited sub-accounts but requires manual client account management with no automated billing, which limits how far the model scales before becoming an operational burden.',
  },
  {
    q: 'How much can an agency realistically earn from this model?',
    a: 'Based on real agency patterns, 30 clients at $297 per month generates approximately $8,910 in monthly recurring revenue. 50 clients at $397 per month generates approximately $19,850 per month. 100 clients at $297 per month generates approximately $29,700 per month. The GoHighLevel platform cost remains fixed at $497 per month regardless of client count, so margin scales directly as the client base grows.',
  },
  {
    q: 'Should I replace my service retainers entirely with SaaS pricing?',
    a: 'Most successful agency transitions to this model are hybrid rather than a full replacement. A SaaS-priced platform access tier covers every client as the base offering, with service upsells such as ad management, content creation, or strategic consulting layered on top for clients who want more involvement. A full replacement works for agencies whose entire value proposition is the software and automation itself, but most agencies retain some service component.',
  },
  {
    q: 'At what client count does SaaS consolidation become worthwhile for an agency?',
    a: "Once an agency has roughly 5 to 8 clients on the SaaS-priced tier, the fixed $497 per month platform cost becomes a small fraction of total revenue and the model's margin advantage becomes clear. Below that threshold, the math is closer, and the decision should weigh operational capacity and client fit more heavily than the cost calculation alone.",
  },
  {
    q: 'Can GHL Scale Up help my agency make this shift?',
    a: 'Yes. GHL Scale Up helps agencies build the Snapshot, configure GoHighLevel SaaS Mode, and design a client-facing pricing tier structure suited to their specific client base and service mix. Book a free strategy call to discuss whether this model fits your agency and what the transition would involve.',
  },
];

export default function SaaSConsolidationPlaybookPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'SaaS Consolidation Using GoHighLevel: The Agency Playbook (2026)',
    description:
      'How agencies turn tool sprawl into a packaged SaaS offering using GoHighLevel: pricing tiers, the retainer-to-recurring shift, and real MRR scaling examples.',
    image: OG_IMAGE,
    datePublished: '2026-06-12',
    dateModified: '2026-06-12',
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
      { '@type': 'ListItem', position: 3, name: 'SaaS Consolidation Using GoHighLevel: The Agency Playbook (2026)', item: CANONICAL },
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
      <SaaSConsolidationPlaybookClient />
    </>
  );
}