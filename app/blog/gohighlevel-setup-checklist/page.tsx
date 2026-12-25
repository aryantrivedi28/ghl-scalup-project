import { Metadata } from 'next';
import Script from 'next/script';
import GHLSetupChecklistClient from './client';

const SLUG = 'gohighlevel-setup-checklist';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/${SLUG}-og.jpg`;

export const metadata: Metadata = {
  title: 'GoHighLevel Setup Checklist: What to Test Before Launch',
  description:
    "Use this GoHighLevel setup checklist to test forms, pipelines, lead routing, workflows, email, SMS and alerts before a client's first real lead arrives.",
  keywords:
    'gohighlevel setup checklist, gohighlevel onboarding checklist, gohighlevel launch checklist, crm go live checklist, gohighlevel setup mistakes, gohighlevel lead management, how to test workflow in gohighlevel, test a gohighlevel workflow, gohighlevel sub account setup, gohighlevel test booking, gohighlevel email not sending, how to assign leads in go high level, how to send a test email in go high level, gohighlevel lead generation workflow setup',
  authors: [{ name: 'Radhika Agrawal' }],
  openGraph: {
    title: 'GoHighLevel Setup Checklist: What to Test Before Launch',
    description:
      "Use this GoHighLevel setup checklist to test forms, pipelines, lead routing, workflows, email, SMS and alerts before a client's first real lead arrives.",
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-12-24T00:00:00Z',
    modifiedTime: '2026-12-24T00:00:00Z',
    authors: ['Radhika Agrawal'],
    tags: ['GoHighLevel', 'Checklist', 'Setup', 'Launch', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Test lead moving from form to contact, opportunity, owner, alert and reply',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel Setup Checklist: What to Test Before Launch',
    description:
      "Use this GoHighLevel setup checklist to test forms, pipelines, lead routing, workflows, email, SMS and alerts before a client's first real lead arrives.",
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
    q: 'Does testing a GoHighLevel workflow send real emails and texts?',
    a: 'Yes. A workflow test carries out the actions it contains, so messages go out and records can be created or changed. Enrol only contacts whose inbox and phone belong to your team.',
  },
  {
    q: 'Can I launch a GoHighLevel account before SMS is approved?',
    a: 'Possibly, if the account does not depend on SMS. Switch off or hold the text steps, use another channel such as email or phone calls, and test that channel fully. Treat it as a conditional go, with a named owner and a date for retesting SMS. For US numbers, texts sent before registration can fail.',
  },
  {
    q: 'What does a properly built GoHighLevel account look like?',
    a: "In a properly built GoHighLevel account, a lead from any live source creates or updates the right contact, has a clear owner, gets a timely response and can be traced from source to outcome. Its workflows are named and published deliberately, a fallback catches leads that match no rule, and the client's team can use it without asking the builder.",
  },
  {
    q: 'Should the person who built the account also test it?',
    a: 'They should test first, but not last. A builder knows which fields to fill and which path to take, so they tend to avoid the mistakes a real lead makes. Ask someone who did not build it to run the final pass, using the written expected results.',
  },
  {
    q: 'When should I test a GoHighLevel account again?',
    a: 'Retest after any change to forms, routing, workflows, users, phone numbers, domains or connected accounts. Test the part that changed and everything that follows it. It is also sensible to send a test lead before a large campaign, or when a new salesperson joins the rotation.',
  },
];

export default function GHLSetupChecklistPage() {
  return (
    <>
      <Script
        id="schema-graph"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebSite',
                '@id': 'https://www.ghlscaleup.com/#website',
                url: 'https://www.ghlscaleup.com/',
                name: 'GHL Scale Up',
                publisher: { '@id': 'https://www.ghlscaleup.com/#organization' },
              },
              {
                '@type': 'Organization',
                '@id': 'https://www.ghlscaleup.com/#organization',
                name: 'GHL Scale Up',
                url: 'https://www.ghlscaleup.com/',
                logo: {
                  '@type': 'ImageObject',
                  url: 'https://www.ghlscaleup.com/web-app-manifest-192x192.png',
                },
              },
              {
                '@type': 'BlogPosting',
                headline:
                  'GoHighLevel Setup Checklist: What to Test in a New Client Account Before the First Lead Arrives',
                description:
                  "Use this GoHighLevel setup checklist to test forms, pipelines, lead routing, workflows, email, SMS and alerts before a client's first real lead arrives.",
                mainEntityOfPage: CANONICAL,
                url: CANONICAL,
                image: OG_IMAGE,
                datePublished: '2026-12-24',
                dateModified: '2026-12-24',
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
                publisher: { '@id': 'https://www.ghlscaleup.com/#organization' },
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ghlscaleup.com/' },
                  { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.ghlscaleup.com/blog' },
                  { '@type': 'ListItem', position: 3, name: 'GoHighLevel Setup Checklist', item: CANONICAL },
                ],
              },
              {
                '@type': 'FAQPage',
                mainEntity: FAQS.map((f) => ({
                  '@type': 'Question',
                  name: f.q,
                  acceptedAnswer: { '@type': 'Answer', text: f.a },
                })),
              },
            ],
          }),
        }}
      />

      <GHLSetupChecklistClient />
    </>
  );
}