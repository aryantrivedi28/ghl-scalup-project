// app/blog/gohighlevel-spf-dkim-dmarc/page.tsx
import { Metadata } from 'next';
import GoHighLevelSpfDkimDmarcClient from './client';

const SLUG = 'gohighlevel-spf-dkim-dmarc';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/gohighlevel-spf-dkim-dmarc-og.jpg`;

export const metadata: Metadata = {
  title: 'How to Set Up SPF, DKIM & DMARC in GoHighLevel and Test It',
  description:
    "What SPF, DKIM and DMARC do, where GoHighLevel users get the right values, and how to check both your DNS records and a real message's headers.",
  keywords:
    'GoHighLevel SPF DKIM DMARC, GoHighLevel email authentication, GoHighLevel SPF record, GoHighLevel DKIM record, GoHighLevel DMARC record, how to check SPF DKIM DMARC, SPF DKIM DMARC explained, how to set up SPF DKIM DMARC for GoHighLevel, GoHighLevel email DNS records, does GoHighLevel require DMARC, can I have more than one SPF record, does passing SPF DKIM DMARC guarantee inbox placement, alignment, selector, Return-Path, Authentication-Results, aggregate report',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'How to Set Up SPF, DKIM & DMARC in GoHighLevel and Test It',
    description:
      "What SPF, DKIM and DMARC do, where GoHighLevel users get the right values, and how to check both your DNS records and a real message's headers.",
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-10-30T00:00:00Z',
    modifiedTime: '2026-10-30T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'Email Setup', 'SPF', 'DKIM', 'DMARC', 'Email Authentication', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'How to Set Up SPF, DKIM and DMARC in GoHighLevel',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'How to Set Up SPF, DKIM & DMARC in GoHighLevel and Test It',
    description:
      "What SPF, DKIM and DMARC do, where GoHighLevel users get the right values, and how to check both your DNS records and a real message's headers.",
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
    q: 'Does GoHighLevel require SPF and DKIM?',
    a: "For a dedicated LC Email sending domain, HighLevel's records screen includes SPF and DKIM records, and the domain is verified against them. For custom SMTP or your own Mailgun, the requirements are set by that provider. For default shared LC Email, the pages I read describe nothing for you to publish.",
  },
  {
    q: 'Does GoHighLevel require a DMARC record?',
    a: "HighLevel's pages disagree. One lists DMARC among the domain records, while another set of pages lists five records and no DMARC. Google and Yahoo require DMARC from bulk senders. Check what your own records screen shows.",
  },
  {
    q: 'Can I have more than one SPF record?',
    a: 'No. Multiple SPF records at the same name are treated as an error. Combine them into one.',
  },
  {
    q: 'What happens if SPF or DKIM fails?',
    a: 'Receivers may treat the message with more suspicion, junk it or reject it. What happens depends on the receiver and, for DMARC, on your policy and alignment.',
  },
  {
    q: 'What is the difference between SPF and DKIM?',
    a: 'SPF checks whether the sending server is authorized for the envelope-sender domain. DKIM checks a cryptographic signature on the message.',
  },
  {
    q: 'If SPF and DKIM pass, will DMARC pass?',
    a: 'Not necessarily. DMARC also needs a passing result to align with the From domain.',
  },
  {
    q: 'Does DMARC improve deliverability?',
    a: 'Not by itself. It supports authentication and gives you reports. Bulk senders to Gmail and Yahoo are required to have it.',
  },
  {
    q: 'Which DMARC policy should I use?',
    a: 'That depends on your senders and your monitoring. The standard describes starting with p=none and fixing legitimate failures before enforcing.',
  },
  {
    q: 'How do I check whether my records work?',
    a: 'Look them up in DNS, and check the Authentication-Results line in a real test email.',
  },
  {
    q: "What if my HighLevel domain won't verify?",
    a: 'That is a verification problem, not an authentication one. See (Planned link, not yet published: how to troubleshoot a sending domain that will not verify).',
  },
];

export default function GoHighLevelSpfDkimDmarcPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'How to Set Up SPF, DKIM and DMARC in GoHighLevel',
    description:
      "What SPF, DKIM and DMARC do, where GoHighLevel users get the right values, and how to check both your DNS records and a real message's headers.",
    image: [OG_IMAGE],
    datePublished: '2026-10-30',
    dateModified: '2026-10-30',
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
    articleSection: 'Email Setup',
    keywords: [
      'GoHighLevel SPF DKIM DMARC',
      'GoHighLevel email authentication',
      'GoHighLevel SPF record',
      'GoHighLevel DKIM record',
      'GoHighLevel DMARC record',
      'how to check SPF DKIM DMARC',
      'SPF DKIM DMARC explained',
      'how to set up SPF DKIM DMARC for GoHighLevel',
      'GoHighLevel email DNS records',
      'does GoHighLevel require DMARC',
      'can I have more than one SPF record',
      'does passing SPF DKIM DMARC guarantee inbox placement',
      'alignment',
      'selector',
      'Return-Path',
      'Authentication-Results',
      'aggregate report',
    ],
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': CANONICAL,
    },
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

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ghlscaleup.com/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.ghlscaleup.com/blog' },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'How to Set Up SPF, DKIM & DMARC in GoHighLevel and Test It',
        item: CANONICAL,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />
      <GoHighLevelSpfDkimDmarcClient />
    </>
  );
}