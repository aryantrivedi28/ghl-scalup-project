import { Metadata } from 'next';
import Script from 'next/script';
import VerifyMigratedDealsClient from './client';

const SLUG = 'verify-migrated-deals-gohighlevel-pipeline-stages';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/${SLUG}-og.jpg`;

export const metadata: Metadata = {
  title: "GoHighLevel Pipeline Migration: Verify Every Deal's Stage",
  description:
    "After a GoHighLevel pipeline migration, check every deal's pipeline, stage, value, owner and status, find duplicates, and fix mapping errors safely.",
  keywords:
    'gohighlevel pipeline migration, gohighlevel opportunity import, import opportunities into gohighlevel, gohighlevel pipeline stages, gohighlevel opportunity migration, gohighlevel deal migration, gohighlevel pipeline mapping, gohighlevel data validation, gohighlevel duplicate opportunities, gohighlevel export opportunities, gohighlevel opportunity status, data migration validation, data migration reconciliation, crm migration checklist',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: "GoHighLevel Pipeline Migration: Verify Every Deal's Stage",
    description:
      "After a GoHighLevel pipeline migration, check every deal's pipeline, stage, value, owner and status, find duplicates, and fix mapping errors safely.",
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-12-19T00:00:00Z',
    modifiedTime: '2026-12-19T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'Migration', 'Pipeline', 'Opportunities', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Source CRM deals mapped to matching GoHighLevel pipeline stages during migration QA',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: "GoHighLevel Pipeline Migration: Verify Every Deal's Stage",
    description:
      "After a GoHighLevel pipeline migration, check every deal's pipeline, stage, value, owner and status, find duplicates, and fix mapping errors safely.",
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
    q: 'What breaks most often when you migrate a pipeline into GoHighLevel, and how do you catch it early?',
    a: 'Stage mapping, status mapping and duplicates are the most common problems, followed by deals moved by workflows or integrations after import. Catch them early by importing a small test batch, then comparing counts and value totals by pipeline, stage and status against the source before importing the full dataset.',
  },
  {
    q: 'Do I need to create pipelines and stages before importing opportunities?',
    a: 'For a CSV opportunity import, yes. HighLevel says the Pipeline value should correspond to an existing pipeline and any stage you include must already exist in it. The native HubSpot importer is different: it imports pipelines and stages along with deals.',
  },
  {
    q: 'Why did my imported opportunities duplicate?',
    a: 'The usual causes are re-running the full import file, importing updates without the Opportunity ID (so HighLevel creates new opportunities instead of updating), and API upserts sent without the correct ID. Also check whether Allow Multiple Opportunities per Contact is enabled, because genuine multiple deals for one contact can look like duplicates.',
  },
  {
    q: 'Can I undo an opportunity import in GoHighLevel?',
    a: 'No. HighLevel states that completed imports do not have a one-click undo. For the HubSpot importer, overwritten values cannot be restored. Export your opportunity data before every import or bulk correction so you have a copy to restore from.',
  },
  {
    q: 'Does importing opportunities trigger GoHighLevel workflows?',
    a: "HighLevel's documentation does not say. The trigger articles confirm that manual stage moves fire Pipeline Stage Changed, but they do not cover imports, Bulk Edit or API writes. Test with five to ten records in a sandbox sub-account before importing everything, and keep stage-moving workflows controlled until you know.",
  },
  {
    q: 'How do I move many opportunities to the correct stage at once?',
    a: 'Use Bulk Edit. Filter to the opportunities that need the same change, select them, click Edit and update Pipeline, Stage, Status or other supported fields. If many records need different changes, a corrective CSV import with Opportunity IDs is usually safer.',
  },
  {
    q: 'Do deal notes and activity history come across during migration?',
    a: "It depends on the method. HighLevel's HubSpot importer brings across notes and emails (imported emails are read-only), with some limits such as no recurring tasks. HighLevel's opportunity CSV import article does not describe importing notes or activity history. For other CRMs and third-party tools, history transfer is not confirmed by HighLevel, so ask your provider and check samples after import.",
  },
];

export default function VerifyMigratedDealsPage() {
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
              'How to Verify Migrated Deals Landed in the Right GoHighLevel Pipeline Stages',
            description:
              "After a GoHighLevel pipeline migration, check every deal's pipeline, stage, value, owner and status, find duplicates, and fix mapping errors safely.",
            image: OG_IMAGE,
            datePublished: '2026-12-19',
            dateModified: '2026-12-19',
            author: {
              '@type': 'Organization',
              name: 'GHL Scale Up Team',
              url: 'https://www.ghlscaleup.com',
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
            articleSection: 'Migration',
            keywords: [
              'gohighlevel pipeline migration',
              'gohighlevel opportunity import',
              'gohighlevel pipeline stages',
              'gohighlevel opportunity migration',
              'gohighlevel data validation',
              'gohighlevel duplicate opportunities',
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
                name: 'Verify Migrated Deals in GoHighLevel Pipeline Stages',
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

      <VerifyMigratedDealsClient />
    </>
  );
}