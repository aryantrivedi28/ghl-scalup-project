// app/blog/a2p-brand-rejected-fix/page.tsx
import { Metadata } from 'next';
import A2PBrandRejectedFixClient from './client';

const SLUG = 'a2p-brand-rejected-fix';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/a2p-brand-rejected-fix-og.jpg`;

export const metadata: Metadata = {
  title: 'A2P Brand Rejected in GoHighLevel: Causes and How to Fix',
  description:
    'A2P brand rejected or failed in GoHighLevel? Diagnose the failure, fix EIN and legal name mismatches, and know when to resubmit or contact support.',
  keywords:
    'a2p brand rejected gohighlevel, gohighlevel a2p brand registration failed, a2p ein mismatch error gohighlevel, gohighlevel a2p brand maximum tries exhausted, a2p brand registration appeal gohighlevel, new ein a2p registration rejected, a2p brand rejected resubmit, gohighlevel a2p brand review pending',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'A2P Brand Rejected in GoHighLevel: Causes and How to Fix',
    description:
      'A2P brand rejected or failed in GoHighLevel? Diagnose the failure, fix EIN and legal name mismatches, and know when to resubmit or contact support.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-05-14T00:00:00Z',
    modifiedTime: '2026-05-14T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['A2P 10DLC', 'Brand Rejected', 'Fix Guide', '2026'],
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'A2P Brand Rejected in GoHighLevel: Causes and How to Fix' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'A2P Brand Rejected in GoHighLevel: Causes and How to Fix',
    description:
      'A2P brand rejected or failed in GoHighLevel? Diagnose the failure, fix EIN and legal name mismatches, and know when to resubmit or contact support.',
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
    q: 'Why was my A2P brand rejected?',
    a: 'Usually because the submitted legal name, registration number or address could not be matched to official records. Other documented causes are a new EIN, an entity type that could not be verified, the wrong Brand type and contact verification problems.',
  },
  {
    q: 'How do I fix an EIN mismatch?',
    a: 'Take the exact legal name from your CP 575 or 147C, correct the Brand details, and resubmit.',
  },
  {
    q: 'Can I resubmit a rejected A2P brand?',
    a: 'Generally yes, but attempts are limited. After the limit, contact HighLevel Support with your complete CP 575.',
  },
  {
    q: 'How long should I wait before resubmitting?',
    a: "If the failure is a genuine mismatch, correct it and resubmit. If your EIN is new, HighLevel's sources differ, so confirm with Support. There is no guaranteed waiting period.",
  },
  {
    q: 'What if my legal name differs from my DBA?',
    a: 'Register the Brand under the legal name on the record. If you message under a DBA, HighLevel advises declaring it in the Campaign description and keeping your website and consent wording consistent.',
  },
  {
    q: 'When should I contact support or appeal?',
    a: 'When your details match the record and the Brand still fails, when self service attempts are used up, when the EIN is very new, or when the Brand is suspended.',
  },
  {
    q: 'Can I register another brand instead?',
    a: 'It rarely helps. A new Brand with the same details will fail the same way, and HighLevel discourages many Brands on one EIN. Fix the existing one or ask Support first.',
  },
];

export default function A2PBrandRejectedFixPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'A2P Brand Rejected in GoHighLevel: Why It Happens and How to Fix It',
    description:
      'A2P Brand Registration answers one question: who is sending the messages? A rejected or failed Brand means the business details in that submission could not be verified or did not meet the Brand requirements. HighLevel submits your details to TCR, and the verification decision comes from TCR and its partners, not from HighLevel itself.',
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

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Fix an A2P Brand Rejection in GoHighLevel',
    description:
      'Step-by-step process to diagnose and fix a rejected A2P brand registration in GoHighLevel.',
    step: [
      { '@type': 'HowToStep', position: 1, name: 'Confirm the failure', text: 'Make sure it is a Brand failure and not a pending review or a Campaign rejection.' },
      { '@type': 'HowToStep', position: 2, name: 'Verify the source information', text: 'Check your CP 575, 147C or national registry record.' },
      { '@type': 'HowToStep', position: 3, name: 'Correct every mismatch', text: 'Fix all of the listed problems, not just the first.' },
      { '@type': 'HowToStep', position: 4, name: 'Update the Brand details and resubmit', text: 'Resubmit in the A2P registration area of your sub-account, following the prompts HighLevel shows.' },
      { '@type': 'HowToStep', position: 5, name: 'Monitor the new status', text: 'Avoid duplicate submissions while a review is running.' },
      { '@type': 'HowToStep', position: 6, name: 'Escalate if the documented fix does not work', text: 'Contact HighLevel Support with your complete CP 575 PDF if the fix does not resolve the rejection.' },
    ],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ghlscaleup.com/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.ghlscaleup.com/blog' },
      { '@type': 'ListItem', position: 3, name: 'A2P Brand Rejected in GoHighLevel: Causes and How to Fix', item: CANONICAL },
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
      <A2PBrandRejectedFixClient />
    </>
  );
}