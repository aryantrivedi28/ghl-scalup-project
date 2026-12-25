// app/blog/how-to-create-gohighlevel-snapshot/page.tsx
import { Metadata } from 'next';
import CreateSnapshotClient from './client';

const SLUG = 'how-to-create-gohighlevel-snapshot';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/ghl-snapshot-guide-og.jpg`;

export const metadata: Metadata = {
  title: 'How to Create a GoHighLevel Snapshot (2026 Guide)',
  description:
    'Build, deploy, and sell GoHighLevel Snapshots. Reduce client onboarding from 40 hours to under 2 hours. Step-by-step guide.',
  keywords:
    'how to create a GoHighLevel snapshot, what is a GoHighLevel snapshot, GoHighLevel snapshot tutorial, GoHighLevel snapshot deploy to sub-account, GHL agency setup, GoHighLevel template sub-account',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'How to Create a GoHighLevel Snapshot (2026 Guide)',
    description:
      'Build, deploy, and sell GoHighLevel Snapshots. Reduce client onboarding from 40 hours to under 2 hours. Step-by-step guide.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-05-08T00:00:00Z',
    modifiedTime: '2026-05-08T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'Snapshot', 'Client Onboarding', 'GHL Agency', 'Snapshots'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'How to Create a GoHighLevel Snapshot (2026 Guide)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'How to Create a GoHighLevel Snapshot (2026 Guide)',
    description:
      'Build, deploy, and sell GoHighLevel Snapshots. Reduce client onboarding from 40 hours to under 2 hours. Step-by-step guide.',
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
    q: 'What is a GoHighLevel Snapshot?',
    a: 'A GoHighLevel Snapshot is a reusable template that captures the complete configuration of a sub-account — including workflows, funnels, pipelines, email and SMS templates, calendars, custom fields, and tags — and packages it for deployment to any new or existing sub-account in minutes. Snapshots do not include contacts, conversations, or billing data. They capture system architecture only.',
  },
  {
    q: 'How long does it take to create a GoHighLevel Snapshot?',
    a: 'Creating the Snapshot itself takes 5–10 minutes once your template sub-account is fully built and tested. Building the template sub-account — the workflows, funnels, and pipelines you want to capture — typically takes 8–40 hours depending on complexity. The one-time build investment is recovered with the very first client deployment.',
  },
  {
    q: 'Does a GoHighLevel Snapshot include contacts?',
    a: 'No. Snapshots capture system configuration only. Contacts, conversations, call logs, appointment history, and reputation data are never included in a Snapshot. This is intentional — it ensures client data privacy and means every deployment starts with a clean workspace.',
  },
  {
    q: 'How do I deploy a GoHighLevel Snapshot to a new client?',
    a: 'In Agency View, go to Accounts → Sub-Accounts and create a new sub-account. During the setup, select your Snapshot from the dropdown. GHL deploys all Snapshot assets to the new account automatically. After creation, spend 30–60 minutes customising business name, phone number, logo, email templates, and any placeholder copy for that specific client.',
  },
  {
    q: 'Can I load a Snapshot into an existing sub-account?',
    a: 'Yes. Go to Agency View → Sub-Accounts → find the account → Actions → Load Snapshot. Loading adds Snapshot assets alongside existing ones — it does not overwrite. Be aware this can create duplicate workflows or funnels if the account already has similar items from a previous Snapshot. Review the account after loading and remove any duplicates.',
  },
  {
    q: 'Can I sell my GoHighLevel Snapshot?',
    a: "Yes. You can publish your Snapshot to the GoHighLevel Marketplace and sell access to other GHL users. Pricing models available include one-time purchase, monthly subscription, and annual subscription. Well-built, industry-specific Snapshots typically sell for $97–$997 depending on complexity. GoHighLevel's Marketplace Earning Dashboard, released March 2026, provides real-time revenue tracking for listed Snapshots.",
  },
  {
    q: 'What happens if I update my Snapshot after deploying it to clients?',
    a: 'Creating a new Snapshot version does not automatically update previously deployed client accounts. Each deployed sub-account is independent. To apply improvements to existing clients, either manually add the changes inside each client\'s sub-account, or re-deploy the new Snapshot (which adds new elements alongside existing ones and may create duplicates). Most agencies manually apply significant updates rather than redeploying the full Snapshot.',
  },
];

export default function CreateSnapshotPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'How to Create a GoHighLevel Snapshot (2026 Guide)',
    description:
      'Build, deploy, and sell GoHighLevel Snapshots. Reduce client onboarding from 40 hours to under 2 hours. Step-by-step guide.',
    image: [OG_IMAGE],
    datePublished: '2026-05-08',
    dateModified: '2026-05-08',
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
      {
        '@type': 'ListItem',
        position: 3,
        name: 'How to Create a GoHighLevel Snapshot (2026 Guide)',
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
      <CreateSnapshotClient />
    </>
  );
}