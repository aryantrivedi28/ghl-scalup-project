import { Metadata } from 'next';
import Script from 'next/script';
import TakeOverUnfinishedSetupClient from './client';

const SLUG = 'take-over-unfinished-gohighlevel-setup';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/${SLUG}-og.jpg`;

export const metadata: Metadata = {
  title: 'Can Someone Take Over My GoHighLevel Setup? (How It Works)',
  description:
    'Yes, an expert can usually finish a half-built GoHighLevel setup. Learn how ownership, access, transfers and audits work before you hand it over.',
  keywords:
    'fix a half-built GoHighLevel setup, take over unfinished GoHighLevel setup, GoHighLevel account takeover, finish GoHighLevel setup, GoHighLevel audit, GoHighLevel sub-account transfer, GoHighLevel eject, GoHighLevel expert takeover, half-built GoHighLevel setup',
  authors: [{ name: 'Radhika Agrawal' }],
  openGraph: {
    title: 'Can Someone Take Over My GoHighLevel Setup? (How It Works)',
    description:
      'Yes, an expert can usually finish a half-built GoHighLevel setup. Learn how ownership, access, transfers and audits work before you hand it over.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-12-02T00:00:00Z',
    modifiedTime: '2026-12-02T00:00:00Z',
    authors: ['Radhika Agrawal'],
    tags: ['GoHighLevel', 'Setup', 'Takeover', 'Hire Guide', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Can Someone Take Over and Finish My GoHighLevel Setup?',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'Can Someone Take Over My GoHighLevel Setup? (How It Works)',
    description:
      'Yes, an expert can usually finish a half-built GoHighLevel setup. Learn how ownership, access, transfers and audits work before you hand it over.',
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
    q: 'Can I hire someone to fix my GoHighLevel setup instead of starting over?',
    a: "Yes, in most cases. An expert should audit the existing account first, keep what works, and fix or finish the rest. A full rebuild only makes sense when the account's structure (pipelines, fields and core process) does not fit your business or nobody can trust what is live, and even then it can usually happen inside the same sub-account.",
  },
  {
    q: 'How do I find reliable help for a messy GoHighLevel setup?',
    a: 'Look for someone who starts with an audit, asks for their own user login, gives you a written scope and a fix-or-rebuild recommendation, and tests and documents their work. Our guide on where to hire GoHighLevel experts covers hiring channels and vetting.',
  },
  {
    q: 'Should I give a GoHighLevel expert my login?',
    a: 'No. Add them as their own user with the user type and role the job needs. HighLevel lets you choose Agency or Account user types and Admin or User roles. A separate user can be limited, its changes are recorded under its name, and you can remove it when the work is done.',
  },
  {
    q: "What if my previous agency won't respond?",
    a: 'A transfer must be started by the agency that holds your sub-account, so their cooperation matters. Keep a written record of your requests, contact HighLevel support with proof of ownership (without assuming they can release the account), export what you can while you still have access, and be ready to rebuild in an account you own.',
  },
  {
    q: 'Will my workflows, numbers and integrations move if my sub-account is transferred?',
    a: "Partly. According to HighLevel's documentation, workflows move but are set to Draft after an eject, and authorised connections such as Google and Facebook, Stripe settings, Mailgun or SMTP settings and domains need to be set up again. LC Phone numbers and A2P status move when both agencies use LC Phone; Twilio numbers do not move automatically. Our sub-account transfer guide has the details.",
  },
  {
    q: 'How long does it take to finish a half-built setup?',
    a: 'It depends on what the audit finds. Finishing email authentication and a few broken workflows is a much smaller job than rebuilding pipelines and automations or waiting for A2P registration to be reviewed. Ask for a timeline after the audit, not before.',
  },
  {
    q: "What's the most affordable way to finish a GoHighLevel setup?",
    a: 'Start with an audit, then fix the items that block leads, messages and payments first, and phase the rest. Avoid paying for a full rebuild until someone has shown you why repairing will not work. Our article on GoHighLevel expert costs explains common pricing models.',
  },
  {
    q: 'Is a freelancer or an agency better for taking over a setup?',
    a: 'Either can work. The deciding factors are the size of the account, how much needs fixing, and whether you want ongoing support afterwards. Our agency vs freelancer comparison covers the trade-offs.',
  },
  {
    q: 'Can HighLevel support finish my setup for me?',
    a: "HighLevel's support team helps with how the platform works and with platform issues. Building or finishing your workflows, pipelines and funnels is normally done by you, your agency or an expert you hire.",
  },
];

export default function TakeOverUnfinishedSetupPage() {
  return (
    <>
      <Script
        id="blogposting-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: 'Can Someone Take Over and Finish My GoHighLevel Setup?',
            description:
              'Yes, an expert can usually finish a half-built GoHighLevel setup. Learn how ownership, access, transfers and audits work before you hand it over.',
            image: OG_IMAGE,
            datePublished: '2026-12-02',
            dateModified: '2026-12-02',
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
            keywords: [
              'fix a half-built GoHighLevel setup',
              'take over unfinished GoHighLevel setup',
              'GoHighLevel account takeover',
              'GoHighLevel audit',
              'GoHighLevel sub-account transfer',
              'GoHighLevel eject',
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
              { '@type': 'ListItem', position: 3, name: 'Take Over a GoHighLevel Setup', item: CANONICAL },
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

      <TakeOverUnfinishedSetupClient />
    </>
  );
}