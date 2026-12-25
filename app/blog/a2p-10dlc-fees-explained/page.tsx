// app/blog/a2p-10dlc-fees-explained/page.tsx
import { Metadata } from 'next';
import A2P10DLCFeesExplainedClient from './client';

const SLUG = 'a2p-10dlc-fees-explained';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/a2p-10dlc-fees-explained-og.jpg`;

export const metadata: Metadata = {
  title: 'A2P 10DLC Fees in GoHighLevel: 2026 Cost Breakdown',
  description:
    'What A2P 10DLC costs in GoHighLevel: brand and campaign registration, monthly campaign fees and SMS/MMS carrier costs, from current HighLevel pricing.',
  keywords:
    'a2p 10dlc fees gohighlevel, a2p 10dlc registration cost, gohighlevel a2p monthly fee, a2p campaign vetting fee, is a2p 10dlc free, a2p resubmission fee gohighlevel, carrier sms fees a2p gohighlevel, does gohighlevel markup a2p fees',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'A2P 10DLC Fees in GoHighLevel: 2026 Cost Breakdown',
    description:
      'What A2P 10DLC costs in GoHighLevel: brand and campaign registration, monthly campaign fees and SMS/MMS carrier costs, from current HighLevel pricing.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-05-14T00:00:00Z',
    modifiedTime: '2026-05-14T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['A2P 10DLC', 'Fees', 'Cost Breakdown', '2026'],
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'A2P 10DLC Fees in GoHighLevel: 2026 Cost Breakdown' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'A2P 10DLC Fees in GoHighLevel: 2026 Cost Breakdown',
    description:
      'What A2P 10DLC costs in GoHighLevel: brand and campaign registration, monthly campaign fees and SMS/MMS carrier costs, from current HighLevel pricing.',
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
    q: 'Is A2P 10DLC free?',
    a: 'No. Registering a Brand and Campaign carries a one-time fee, active Campaigns carry a monthly fee, and sending messages carries a per-segment cost plus carrier surcharges.',
  },
  {
    q: 'Does GoHighLevel charge a markup on A2P fees?',
    a: 'No. HighLevel states that registration, vetting and monthly Campaign fees are passthrough charges from TCR, Twilio and carriers, with no HighLevel markup.',
  },
  {
    q: 'Is there a fee to resubmit a rejected Campaign?',
    a: 'No. HighLevel does not charge an additional Campaign Vetting Fee when you resubmit a rejected Campaign.',
  },
  {
    q: 'How much does A2P Brand registration cost?',
    a: '$22.50 for a Sole Proprietor or Low Volume Standard Brand, or $64.00 for a High Volume Standard Brand, bundled with your first Campaign and Fast Track processing.',
  },
  {
    q: 'Do I pay a fee for every Campaign?',
    a: 'Your first Campaign is included in the Brand registration bundle. Each additional Campaign under the same Brand costs $15.00.',
  },
  {
    q: 'Are fees different for agencies?',
    a: 'The underlying TCR fees are the same per Brand and per Campaign regardless of who manages the account. What differs is scale: an agency pays this once per client sub-account, not once for the whole agency.',
  },
];

export default function A2P10DLCFeesExplainedPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline:
      'A2P 10DLC Fees in GoHighLevel: Registration, Monthly and Carrier Costs',
    description:
      "A2P 10DLC is not free, but GoHighLevel does not add a markup to the registration or messaging fees. Three parties actually charge you: The Campaign Registry (TCR) for registration and vetting, TCR again for a recurring monthly fee per active Campaign, and mobile carriers for per-message surcharges on top of the SMS and MMS rate. Your first Brand and Campaign are billed together as one bundled fee, from $22.50 to $64.00 depending on the Brand type you register. Every Campaign after that costs $15.00 to submit. Resubmitting a rejected Campaign is free.",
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
      { '@type': 'ListItem', position: 3, name: 'A2P 10DLC Fees in GoHighLevel: 2026 Cost Breakdown', item: CANONICAL },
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
      <A2P10DLCFeesExplainedClient />
    </>
  );
}