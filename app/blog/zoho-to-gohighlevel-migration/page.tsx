// app/blog/zoho-to-gohighlevel-migration/page.tsx
import { Metadata } from 'next';
import ZohoToGoHighLevelMigrationClient from './client';

const SLUG = 'zoho-to-gohighlevel-migration';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/zoho-to-gohighlevel-migration-og.jpg`;

export const metadata: Metadata = {
  title: 'Zoho to GoHighLevel Migration: Mapping & Rebuild',
  description:
    'Learn how to migrate Zoho CRM to GoHighLevel, including data exports, field mapping, workflows, Zoho Campaigns and Forms, phone numbers, testing, and cutover.',
  keywords:
    'zoho to gohighlevel migration, migrate from zoho crm to gohighlevel, zoho ghl data export, zoho crm alternative gohighlevel, export zoho contacts to gohighlevel, zoho workflows ghl rebuild, zoho campaigns to gohighlevel, zoho to gohighlevel field mapping',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'Zoho to GoHighLevel Migration: Mapping & Rebuild',
    description:
      'Learn how to migrate Zoho CRM to GoHighLevel, including data exports, field mapping, workflows, Zoho Campaigns and Forms, phone numbers, testing, and cutover.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-07-21T00:00:00Z',
    modifiedTime: '2026-07-21T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['Zoho to GoHighLevel', 'Zoho GHL Migration', 'CRM Migration Guide', '2026'],
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Zoho to GoHighLevel Migration: Mapping & Rebuild' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'Zoho to GoHighLevel Migration: Mapping & Rebuild',
    description:
      'Learn how to migrate Zoho CRM to GoHighLevel, including data exports, field mapping, workflows, Zoho Campaigns and Forms, phone numbers, testing, and cutover.',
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
    q: 'Can Zoho CRM be migrated to GoHighLevel?',
    a: 'Yes, though not as a single automatic transfer. Contact, Lead, Account, and Deal records export as CSV and import into GHL. Users, custom modules, forms, sites, contracts, and automation logic do not transfer automatically and need to be manually recreated.',
  },
  {
    q: 'How do I migrate contacts from Zoho CRM to GoHighLevel?',
    a: 'Export from Setup, then Data Administration, then Export, selecting the Contacts module. Recreate your custom fields in GHL first, then import a test batch of 100 to 200 records before running the full import, checking field mapping, date formats, and phone number formatting along the way.',
  },
  {
    q: 'Can Zoho workflows and Blueprints be moved to GoHighLevel?',
    a: "No. Neither Workflows nor Blueprints export or import automatically. Document each one's trigger, actions, and exit condition, then rebuild the same intent manually using GHL's own workflow builder.",
  },
  {
    q: 'What happens to Zoho custom modules during migration?',
    a: 'There is no automatic equivalent. Each custom module needs individual assessment: data that must remain queryable on its own is usually represented through carefully designed GHL custom fields, while data tied to a discontinued process may not need migrating at all.',
  },
  {
    q: 'What is the Zoho export limit I need to plan around?',
    a: 'Each export is capped at 200,000 records and always contains the oldest 200,000 in that module. Larger databases need staged exports. The download link for a completed export expires after 7 days, so download and store it promptly.',
  },
  {
    q: 'Can I keep my Zoho phone numbers after migrating?',
    a: "If they are Twilio numbers, generally yes, either by porting them into GHL or keeping them on Twilio and connecting through GHL's integration. Numbers on Zoho's PhoneBridge or another gateway may need to be replaced with new GHL numbers. US numbers used for SMS need A2P 10DLC registration regardless of origin.",
  },
  {
    q: 'How long does a Zoho to GoHighLevel migration take?',
    a: 'Typically 2 to 4 weeks. Simple accounts with few custom modules and workflows can complete in about a week; complex accounts with heavy customization and phone porting can take 4 to 6 weeks.',
  },
  {
    q: 'Should I keep Zoho active after migrating to GoHighLevel?',
    a: 'Yes, for a period. Keep it active through parallel running and for a stretch afterward as a backup and historical archive before cancelling, and take one final full export first.',
  },
];

export default function ZohoToGoHighLevelMigrationPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'How to Migrate from Zoho CRM to GoHighLevel in 2026 (Complete Guide)',
    description:
      'Learn how to migrate Zoho CRM to GoHighLevel, including data exports, field mapping, workflows, Zoho Campaigns and Forms, phone numbers, testing, and cutover.',
    image: OG_IMAGE,
    datePublished: '2026-07-21',
    dateModified: '2026-07-21',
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

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Migrate from Zoho CRM to GoHighLevel',
    description:
      'Step-by-step guide to migrating from Zoho CRM to GoHighLevel including data export, field mapping, workflow rebuild, and parallel running.',
    step: [
      { '@type': 'HowToStep', position: 1, name: 'Audit and clean Zoho data', text: 'Review Zoho data quality, identify obsolete records, and document custom fields and workflows.' },
      { '@type': 'HowToStep', position: 2, name: 'Export data from Zoho', text: 'Navigate to Setup → Data Administration → Export. Export Contacts, Deals, Leads, and Accounts as CSV files. Note the 200,000-record limit and 7-day download window.' },
      { '@type': 'HowToStep', position: 3, name: 'Prepare data for import', text: 'Reformat dates to YYYY-MM-DD and phone numbers to E.164 format. Map Zoho fields to GHL custom fields.' },
      { '@type': 'HowToStep', position: 4, name: 'Recreate custom fields in GHL', text: 'In GoHighLevel, recreate all Zoho custom fields, pipelines, and tags before importing.' },
      { '@type': 'HowToStep', position: 5, name: 'Test import', text: 'Import 100-200 contacts as a test batch. Verify field mapping, date formats, and phone numbers.' },
      { '@type': 'HowToStep', position: 6, name: 'Full import', text: 'Run the full import after test batch verification passes.' },
      { '@type': 'HowToStep', position: 7, name: 'Rebuild workflows in GHL', text: "Document Zoho workflows and manually rebuild them in GHL's workflow builder." },
      { '@type': 'HowToStep', position: 8, name: 'Run parallel and cutover', text: 'Run Zoho and GHL in parallel for 2-3 weeks, validate, then cut over.' },
    ],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ghlscaleup.com/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.ghlscaleup.com/blog' },
      { '@type': 'ListItem', position: 3, name: 'Zoho to GoHighLevel Migration: Data Mapping & Workflow Rebuild', item: CANONICAL },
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />
      <ZohoToGoHighLevelMigrationClient />
    </>
  );
}