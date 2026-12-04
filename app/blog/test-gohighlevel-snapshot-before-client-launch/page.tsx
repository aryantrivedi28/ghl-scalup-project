import { Metadata } from 'next';
import Script from 'next/script';
import TestSnapshotBeforeLaunchClient from './client';

const SLUG = 'test-gohighlevel-snapshot-before-client-launch';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/${SLUG}-og.jpg`;

export const metadata: Metadata = {
  title: 'How to Test a GoHighLevel Snapshot Before Client Launch',
  description:
    'Loaded a GoHighLevel snapshot? Test workflows, forms, calendars, email, SMS and integrations in a new sub-account before your client goes live. Checklist inside.',
  keywords:
    'test a GoHighLevel snapshot, GoHighLevel snapshot testing checklist, import snapshot in GoHighLevel, GoHighLevel sub-account setup, GoHighLevel test workflow, GoHighLevel snapshot QA, GoHighLevel sandbox, GoHighLevel snapshot retry, fix GoHighLevel snapshot',
  authors: [{ name: 'Radhika Agrawal' }],
  openGraph: {
    title: 'How to Test a GoHighLevel Snapshot Before Client Launch',
    description:
      'Loaded a GoHighLevel snapshot? Test workflows, forms, calendars, email, SMS and integrations in a new sub-account before your client goes live. Checklist inside.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-12-03T00:00:00Z',
    modifiedTime: '2026-12-03T00:00:00Z',
    authors: ['Radhika Agrawal'],
    tags: ['GoHighLevel', 'Snapshot', 'QA', 'Tutorial', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Diagram showing a GoHighLevel snapshot loaded into a test sub-account and checked before it reaches a client account',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'How to Test a GoHighLevel Snapshot Before Client Launch',
    description:
      'Loaded a GoHighLevel snapshot? Test workflows, forms, calendars, email, SMS and integrations in a new sub-account before your client goes live. Checklist inside.',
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
    q: 'Can you undo a GoHighLevel snapshot after loading it?',
    a: 'No. HighLevel states that once applied, a snapshot cannot be "unloaded" or "deleted". You can only delete or change individual items by hand. Any Override choice made while loading into an existing sub-account cannot be undone through the snapshot load, which is why first tests belong in a new sub-account.',
  },
  {
    q: 'Does a GoHighLevel snapshot copy contacts or conversations?',
    a: 'No. Contacts, appointments, conversations, conversation history, messages and reputation data do not transfer. A snapshot copies configuration, such as workflows, forms and pipelines, not customer data.',
  },
  {
    q: 'Do custom values keep their content in a snapshot?',
    a: "Custom values are listed as a copyable asset, but HighLevel's documentation does not say whether the content of each value is carried. HighLevel users have reported that only the name and key arrive. Open each custom value in your test account and confirm its content before testing.",
  },
  {
    q: 'Does testing a GoHighLevel workflow send real emails and texts?',
    a: 'Yes. HighLevel says Test Workflow runs real actions: messages are sent and records are created or changed. Test Action for integrations also makes a real API call to the connected app. Use only internal test contacts and test credentials.',
  },
  {
    q: 'How long do I have to retry a failed snapshot load?',
    a: "48 hours. Failed loads can be retried from Load History with Retry All Failed or Retry Selected. Loads older than 48 hours can't be retried, so start a new load. If the snapshot was refreshed since the original load, also start a new load.",
  },
  {
    q: 'Why are my snapshot funnels and websites not live?',
    a: 'They arrive as drafts. HighLevel copies funnels and websites into the new sub-account as drafts, and you need to connect a custom domain and publish them.',
  },
  {
    q: 'Does GoHighLevel have a sandbox for testing snapshots?',
    a: "Not for agency sub-accounts. HighLevel's Marketplace sandbox accounts are for developers building apps. Agencies test snapshots in a separate sub-account with internal test data, remembering that messages and integration actions sent from it are still real.",
  },
  {
    q: 'Is loading a snapshot the same as transferring a sub-account?',
    a: 'No. A snapshot copies configuration into another sub-account. A transfer moves a whole sub-account, including its data, to a different agency. See our guide to transferring a GoHighLevel sub-account for that process.',
  },
];

export default function TestSnapshotBeforeLaunchPage() {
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
              'How to Test a GoHighLevel Snapshot in a New Sub-Account Before a Client Uses It',
            description:
              'Loaded a GoHighLevel snapshot? Test workflows, forms, calendars, email, SMS and integrations in a new sub-account before your client goes live. Checklist inside.',
            image: OG_IMAGE,
            datePublished: '2026-12-03',
            dateModified: '2026-12-03',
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
            articleSection: 'Tutorial',
            keywords: [
              'test a GoHighLevel snapshot',
              'GoHighLevel snapshot testing checklist',
              'import snapshot in GoHighLevel',
              'GoHighLevel sub-account setup',
              'GoHighLevel test workflow',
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
              { '@type': 'ListItem', position: 3, name: 'Test a GoHighLevel Snapshot Before Client Launch', item: CANONICAL },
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

      <TestSnapshotBeforeLaunchClient />
    </>
  );
}