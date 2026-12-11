import { Metadata } from 'next';
import Script from 'next/script';
import GHLAccountAuditClient from './client';

const SLUG = 'gohighlevel-account-audit';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/${SLUG}-og.jpg`;

export const metadata: Metadata = {
  title: 'GoHighLevel Audit: What It Includes and Who Needs One',
  description:
    'What a GoHighLevel account audit checks, from workflows and pipelines to email, A2P, integrations and permissions, plus who needs one and what you should get.',
  keywords:
    'GoHighLevel account audit, GoHighLevel audit, GHL audit, GoHighLevel CRM audit, GoHighLevel workflow audit, GoHighLevel automation audit, CRM audit, CRM audit checklist, CRM data audit, GoHighLevel setup review, GoHighLevel troubleshooting, GoHighLevel best practices',
  authors: [{ name: 'Radhika Agrawal' }],
  openGraph: {
    title: 'GoHighLevel Audit: What It Includes and Who Needs One',
    description:
      'What a GoHighLevel account audit checks, from workflows and pipelines to email, A2P, integrations and permissions, plus who needs one and what you should get.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-12-11T00:00:00Z',
    modifiedTime: '2026-12-11T00:00:00Z',
    authors: ['Radhika Agrawal'],
    tags: ['GoHighLevel', 'Audit', 'Hire Guide', 'Troubleshooting', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'GoHighLevel account audit checklist covering 15 areas, from users and workflows to A2P, integrations and reporting',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel Audit: What It Includes and Who Needs One',
    description:
      'What a GoHighLevel account audit checks, from workflows and pipelines to email, A2P, integrations and permissions, plus who needs one and what you should get.',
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
    q: 'Is a GoHighLevel account audit worth paying for if my CRM is already in use?',
    a: 'It is worth it when problems are unclear, affect several areas, or when you are about to scale, onboard clients or migrate. It is usually not worth it when one known fault can be fixed directly. An account that is already in use is often the best candidate, because real leads are at risk.',
  },
  {
    q: 'How long does a GoHighLevel audit take?',
    a: 'There is no standard duration. It depends on how many sub-accounts and specialist areas are in scope. As published examples on 11 December 2026, one marketplace listing on Contra offered an audit with a fix plan in 7 days (seen in an October 2026 copy of the page), and Automate the Journey quoted 10 business days for one sub-account including fixes. Ask any provider for a timeline based on your actual scope.',
  },
  {
    q: 'How much does a GoHighLevel audit cost?',
    a: 'There is no standard price. Published examples on 11 December 2026 ranged from a free audit followed by cleanup from $200 (Autoesta), to an audit and fix plan from $997 (a Contra listing), to $1,500 for one sub-account including fixes (Automate the Journey, described as a launch rate). These packages cover different scopes, so compare what is included, not just the price. For wider context, see our guide to the cost of hiring a GoHighLevel expert.',
  },
  {
    q: 'Does an audit fix the problems it finds?',
    a: 'Usually not. An audit diagnoses and prioritises; fixing is a separate step with its own scope and quote. Some providers bundle both, so check what an offer includes.',
  },
  {
    q: 'Do I need to give the auditor my password?',
    a: 'No. Add the auditor as a user with a suitable role, and remove their access when the work is finished. Our takeover guide explains how access works when someone else owns the account.',
  },
  {
    q: 'What is the difference between GoHighLevel Audit Logs and an account audit?',
    a: 'Audit Logs are a native HighLevel feature that records who changed what in an account, kept for 60 days (HighLevel: Audit Logs). An account audit is a review of the whole setup by a person, and it uses Audit Logs as one source of evidence.',
  },
  {
    q: 'Can an audit break my live automations?',
    a: 'A properly run audit should not, because it is read-only. Changes happen later, in a planned fix with testing. Test contacts do run through live workflows, so the auditor should use contact details they control and tell your team when testing is happening.',
  },
  {
    q: 'How often should a GoHighLevel account be audited?',
    a: 'HighLevel does not prescribe an official schedule. As practical guidance, review the account after major changes, before scaling or migrating, and whenever several problems appear at once. Many agencies also run lighter monthly or quarterly checks of key sub-accounts. Because Audit Logs keep only 60 days of history, checking them within that window gives you a usable change record.',
  },
];

export default function GHLAccountAuditPage() {
  return (
    <>
      <Script
        id="blogposting-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: 'What Does a GoHighLevel Audit Include, and Who Needs One?',
            description:
              'What a GoHighLevel account audit checks, from workflows and pipelines to email, A2P, integrations and permissions, plus who needs one and what you should get.',
            image: OG_IMAGE,
            datePublished: '2026-12-11',
            dateModified: '2026-12-11',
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
            articleSection: 'Hire Guide',
            about: [
              { '@type': 'Thing', name: 'GoHighLevel' },
              { '@type': 'Thing', name: 'CRM audit' },
            ],
            keywords: [
              'GoHighLevel account audit',
              'GoHighLevel audit',
              'GHL audit',
              'GoHighLevel CRM audit',
              'GoHighLevel workflow audit',
              'GoHighLevel automation audit',
              'CRM audit checklist',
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
              { '@type': 'ListItem', position: 3, name: 'GoHighLevel Account Audit', item: CANONICAL },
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

      <GHLAccountAuditClient />
    </>
  );
}