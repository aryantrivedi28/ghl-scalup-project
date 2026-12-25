// app/blog/activecampaign-to-gohighlevel-migration/page.tsx
import { Metadata } from 'next';
import ActiveCampaignToGHLMigrationClient from './client';

const SLUG = 'activecampaign-to-gohighlevel-migration';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/activecampaign-to-ghl-migration-og.jpg`;

export const metadata: Metadata = {
  title: 'ActiveCampaign to GoHighLevel Migration: What Breaks',
  description:
    'What transfers from ActiveCampaign to GoHighLevel and what must be rebuilt: automations, lead scoring, list mapping, workflows and email deliverability.',
  keywords:
    'activecampaign to gohighlevel migration, migrating activecampaign to gohighlevel, moving from activecampaign to gohighlevel, activecampaign automation migration, activecampaign tags to gohighlevel, activecampaign data migration to ghl, activecampaign to ghl migration guide',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'ActiveCampaign to GoHighLevel Migration: What Breaks',
    description:
      'What transfers from ActiveCampaign to GoHighLevel and what must be rebuilt: automations, lead scoring, list mapping, workflows and email deliverability.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-05-14T00:00:00Z',
    modifiedTime: '2026-05-14T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'ActiveCampaign', 'CRM Migration', 'Email Migration', '2026'],
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'ActiveCampaign to GoHighLevel Migration: What Breaks' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'ActiveCampaign to GoHighLevel Migration: What Breaks',
    description:
      'What transfers from ActiveCampaign to GoHighLevel and what must be rebuilt: automations, lead scoring, list mapping, workflows and email deliverability.',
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
    q: 'Can automations be migrated from ActiveCampaign to GoHighLevel?',
    a: "No, not automatically. AC automations use a different trigger model than GHL workflows. Each one must be rebuilt manually — matching the trigger, recreating the action sequence, and rebuilding conditional logic with GHL's If/Else conditions. Complex multi-branch automations take roughly 4–8 hours each to rebuild.",
  },
  {
    q: 'Will my email deliverability suffer during the switch?',
    a: "Typically yes, short-term. ActiveCampaign's deliverability infrastructure is more mature than GHL's. Complete DKIM/SPF/DMARC setup and a 2–3 week domain warmup before full sending to minimize the impact.",
  },
  {
    q: 'How do ActiveCampaign tags and lists migrate?',
    a: "Tags migrate directly via CSV column mapping. Lists don't have a direct GHL equivalent — they're typically rebuilt as tags or Smart Lists. Map both systems onto a single, clearly documented tagging structure before importing to avoid duplicate segments.",
  },
  {
    q: 'Does GoHighLevel have lead scoring like ActiveCampaign?',
    a: 'Not natively. Recreate it with a numeric custom field incremented or decremented by workflow actions based on contact behavior.',
  },
  {
    q: 'How long does the migration take?',
    a: 'A typical account with 5,000–20,000 contacts and 5–15 automations takes 2–3 weeks. Complex accounts with 50+ automations and the Pipelines add-on in use take 4–6 weeks.',
  },
  {
    q: 'Can I do this myself, or should I hire help?',
    a: "If your automation logic is simple and you're comfortable with CSV mapping, yes. For 50+ automations, active lead scoring, or deep third-party integrations, most teams find a managed migration faster than the learning curve.",
  },
];

export default function ActiveCampaignToGHLMigrationPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'ActiveCampaign to GoHighLevel Migration: What Transfers & Breaks',
    description:
      'Contacts, tags, and custom field values transfer from ActiveCampaign to GoHighLevel via CSV export and import. Automations, lead scoring, and conditional logic do not transfer and must be rebuilt manually as GHL workflows. Expect a short-term email deliverability dip during the switch — mitigate it by warming your GHL sending domain over 2–3 weeks before sending to your full list. A typical account with 5,000–20,000 contacts and 5–15 automations takes 2–3 weeks to migrate.',
    image: OG_IMAGE,
    datePublished: '2026-05-14',
    dateModified: '2026-05-14',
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
      { '@type': 'ListItem', position: 3, name: 'ActiveCampaign to GoHighLevel Migration: What Transfers & Breaks', item: CANONICAL },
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
      <ActiveCampaignToGHLMigrationClient />
    </>
  );
}