import { Metadata } from 'next';
import Script from 'next/script';
import GHLMigrationCostClient from './client';

const SLUG = 'gohighlevel-migration-cost';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/${SLUG}-og.jpg`;

export const metadata: Metadata = {
  title: 'GoHighLevel Migration Cost: What Changes the Quote | GHL Scale Up',
  description:
    'What a GoHighLevel migration really costs, why published quotes run from $99 to $5,000+, and how data, workflows and integrations change the price.',
  keywords:
    'gohighlevel migration cost, crm data migration, crm migration cost, crm implementation cost, gohighlevel migration service, crm migration services, data migration cost, gohighlevel migration, workflow migration to gohighlevel, hubspot to gohighlevel migration, migrate clickfunnels to gohighlevel, ghl transfer subaccount, a2p registration cost, gohighlevel pricing',
  authors: [{ name: 'Radhika Agrawal' }],
  openGraph: {
    title: 'GoHighLevel Migration Cost: What Changes the Quote | GHL Scale Up',
    description:
      'What a GoHighLevel migration really costs, why published quotes run from $99 to $5,000+, and how data, workflows and integrations change the price.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-12-10T00:00:00Z',
    modifiedTime: '2026-12-10T00:00:00Z',
    authors: ['Radhika Agrawal'],
    tags: ['GoHighLevel', 'Migration', 'Pricing', 'CRM', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Diagram of the three jobs in a GoHighLevel migration: moving data, rebuilding the system and reconnecting infrastructure',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel Migration Cost: What Changes the Quote | GHL Scale Up',
    description:
      'What a GoHighLevel migration really costs, why published quotes run from $99 to $5,000+, and how data, workflows and integrations change the price.',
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
    q: 'How much does it cost to migrate to GoHighLevel?',
    a: "It depends on scope. Published GoHighLevel migration prices we checked in December 2026 range from $99 for a three-page funnel moved by HighLevel's Marketplace to starting prices of $5,000 for a full CRM rebuild. Data-only work is at the lower end; rebuilding workflows and reconnecting integrations, payments and phone numbers moves the price up.",
  },
  {
    q: 'Is a contact import the same as a GoHighLevel migration?',
    a: 'No. A contact import moves records. A migration also rebuilds your pipelines, workflows, funnels, forms and calendars, and reconnects integrations, payments, phone numbers and sending domains. A successful contact import does not mean your CRM has been migrated.',
  },
  {
    q: 'Can GoHighLevel import my HubSpot data automatically?',
    a: "Partly. HighLevel's native HubSpot importer can bring in contacts, companies, deals, tasks, notes and emails, with limits: emails are read-only, recurring tasks are not supported, opportunities need an associated contact, and calculated fields become text fields. Workflows are not part of the importer, and HighLevel's documentation is currently inconsistent on file attachments.",
  },
  {
    q: 'Will my conversation history move to GoHighLevel?',
    a: "Not through a standard CSV import, a snapshot or a phone number port. HighLevel's Conversations API can backfill historical inbound messages with their original timestamps, but that is development work. Many migrations keep key history as notes or an archive export instead.",
  },
  {
    q: 'Do my workflows transfer, or do they have to be rebuilt?',
    a: "Workflows from another platform have to be rebuilt using GoHighLevel's triggers and actions. Snapshots can copy workflows only between HighLevel accounts.",
  },
  {
    q: 'Does moving my phone number cost extra or cause downtime?',
    a: "HighLevel's porting guide does not list a porting fee, so check with HighLevel support and your carrier. HighLevel estimates about 2 to 4 weeks for fewer than 50 numbers once documents are submitted. Keep the number active with your current provider until the port completes, and check your A2P registration, because it does not move automatically.",
  },
  {
    q: 'Is the GoHighLevel subscription included in a migration price?',
    a: 'Usually not. Every provider page we reviewed that addresses it says the HighLevel subscription is billed separately.',
  },
  {
    q: 'Can I migrate to GoHighLevel myself?',
    a: "Yes, if your data is small and clean, your automations are simple and you have few integrations. HighLevel's CSV and HubSpot importers support a do-it-yourself move. Larger datasets, complex workflows, multiple sub-accounts or phone and email infrastructure usually justify specialist help.",
  },
];

export default function GHLMigrationCostPage() {
  return (
    <>
      <Script
        id="blogposting-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: 'How Much Does a GoHighLevel Migration Cost? What Changes the Quote',
            description:
              'What a GoHighLevel migration really costs, why published quotes run from $99 to $5,000+, and how data, workflows and integrations change the price.',
            image: OG_IMAGE,
            datePublished: '2026-12-10',
            dateModified: '2026-12-10',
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
            articleSection: 'Migration',
            keywords: [
              'gohighlevel migration cost',
              'crm data migration',
              'crm migration cost',
              'gohighlevel migration service',
              'workflow migration to gohighlevel',
              'hubspot to gohighlevel migration',
              'ghl transfer subaccount',
              'a2p registration cost',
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
              { '@type': 'ListItem', position: 3, name: 'GoHighLevel Migration Cost', item: CANONICAL },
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

      <GHLMigrationCostClient />
    </>
  );
}