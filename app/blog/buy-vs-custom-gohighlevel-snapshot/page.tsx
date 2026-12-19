import { Metadata } from 'next';
import Script from 'next/script';
import BuyVsCustomSnapshotClient from './client';

const SLUG = 'buy-vs-custom-gohighlevel-snapshot';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/${SLUG}-og.jpg`;

export const metadata: Metadata = {
  title: 'Buy vs Custom GoHighLevel Snapshot: Costs & Trade-offs',
  description:
    'Should you buy a GoHighLevel snapshot, pay for a custom one or customise a bought one? Compare real prices, licences, updates and first-year costs.',
  keywords:
    'gohighlevel snapshots for sale, go high level snapshots for sale, gohighlevel snapshot marketplace, go high level snapshot marketplace, ghl snapshot marketplace, custom gohighlevel snapshot, best gohighlevel snapshots, free go high level snapshots, buy a gohighlevel snapshot or pay for a custom one, gohighlevel real estate snapshot, gohighlevel saas snapshot, gohighlevel snapshot pricing, gohighlevel workflow templates',
  authors: [{ name: 'Radhika Agrawal' }],
  openGraph: {
    title: 'Buy vs Custom GoHighLevel Snapshot: Costs & Trade-offs',
    description:
      'Buy, build custom or customise? Compare GoHighLevel snapshot prices, licences, updates and first-year costs.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-12-19T00:00:00Z',
    modifiedTime: '2026-12-19T00:00:00Z',
    authors: ['Radhika Agrawal'],
    tags: ['GoHighLevel', 'Snapshot', 'Pricing', 'Hire Guide', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Three paths for getting a GoHighLevel snapshot: buy ready-made, build custom, or buy and customise',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'Buy vs Custom GoHighLevel Snapshot: Costs & Trade-offs',
    description:
      'Buy, build custom or customise? Compare GoHighLevel snapshot prices, licences, updates and first-year costs.',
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
    q: 'Is it better to buy a GoHighLevel snapshot or build one?',
    a: 'It depends on process fit, client count and how much control you need over updates. Buy when a niche snapshot matches the process and its licence fits your use. Build custom when your process is proven, complex or will be deployed across many clients. Buy and customise when a good base exists but needs adapting.',
  },
  {
    q: 'How much does a GoHighLevel snapshot cost?',
    a: 'Public ready-made listings we checked in December 2026 ranged from $99 for a single niche snapshot (seller page) to around $2,500 for premium bundles (third-party reports). Custom builds have no standard price. Public examples ranged from a $100 basic gig to agency setups from $1,500 that include snapshots, so quotes depend on scope.',
  },
  {
    q: 'Can I customise a purchased GoHighLevel snapshot?',
    a: "Yes, within your agency. You can adapt what the snapshot loads into your sub-accounts and save the result as your own master snapshot, and HighLevel allows protected assets to be reused in your own sub-accounts and snapshots. Protected assets keep their protection, so you cannot pass them to another agency, and the seller's licence still applies.",
  },
  {
    q: 'Do I own a GoHighLevel snapshot after buying it?',
    a: "Usually not in the sense of owning the intellectual property. You typically buy a licence to use it. HighLevel's marketplace documentation says a protected snapshot \"remains exclusive to its original creator\", and other sellers set their own terms, so read them before buying.",
  },
  {
    q: 'Can I use one snapshot for multiple clients?',
    a: "Technically yes, because HighLevel lets you load one snapshot into many sub-accounts. Whether you are allowed to depends on the seller's licence, and some marketplace snapshots charge each time the snapshot is pushed to a sub-account.",
  },
  {
    q: 'Can I resell a snapshot I bought?',
    a: "Not if it is a protected or marketplace snapshot. HighLevel blocks protected assets from being redistributed or resold to another agency, and marketplace buyers cannot repackage or resell snapshot assets. For other snapshots, check the seller's licence.",
  },
  {
    q: 'Does a snapshot include workflows, funnels and integrations?',
    a: 'A snapshot can include workflows, funnels, websites, forms, calendars and pipelines. It does not include integrations, Stripe connections, assigned phone numbers, contacts or conversation history. Those must be set up in each account.',
  },
  {
    q: 'What happens when a snapshot is updated?',
    a: "Nothing changes in client accounts until the snapshot owner refreshes it and pushes the update, and updates only push to sub-accounts inside the owner's agency. If you bought it from another agency, you need to import an updated share. Snapshot version history has no built-in revert action.",
  },
  {
    q: 'Can a purchased snapshot be used with SaaS Mode?',
    a: 'Yes. HighLevel lets agencies attach marketplace snapshots to SaaS plans, so they are added to new sub-accounts created through that plan. You need SaaS Mode enabled, and HighLevel notes that snapshots may be removed if there is a payment problem.',
  },
];

export default function BuyVsCustomSnapshotPage() {
  return (
    <>
      <Script
        id="blogposting-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: 'Should You Buy a GoHighLevel Snapshot or Pay for a Custom One?',
            description:
              'Should you buy a GoHighLevel snapshot, pay for a custom one or customise a bought one? Compare real prices, licences, updates and first-year costs.',
            mainEntityOfPage: CANONICAL,
            url: CANONICAL,
            image: OG_IMAGE,
            datePublished: '2026-12-19',
            dateModified: '2026-12-19',
            author: {
              '@type': 'Person',
              name: 'Radhika Agrawal',
              jobTitle: 'VP Growth and Marketing',
              worksFor: {
                '@type': 'Organization',
                name: 'GHL Scale Up',
                url: 'https://www.ghlscaleup.com/',
              },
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
            about: [
              { '@type': 'Thing', name: 'GoHighLevel snapshots' },
              {
                '@type': 'SoftwareApplication',
                name: 'HighLevel',
                applicationCategory: 'BusinessApplication',
              },
            ],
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
                name: 'Should You Buy a GoHighLevel Snapshot or Pay for a Custom One?',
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

      <BuyVsCustomSnapshotClient />
    </>
  );
}