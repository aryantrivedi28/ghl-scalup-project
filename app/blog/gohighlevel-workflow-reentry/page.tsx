// app/blog/gohighlevel-workflow-reentry/page.tsx
import { Metadata } from 'next';
import GoHighLevelWorkflowReentryClient from './client';

const SLUG = 'gohighlevel-workflow-reentry';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/blog-images/gohighlevel-workflow-reentry-og.jpg`;

export const metadata: Metadata = {
  title: 'GoHighLevel Workflow Re-Entry Explained (2026)',
  description:
    "Why won't a GoHighLevel contact enter a workflow again? Learn how Allow Re-entry actually works, its trigger-specific exceptions, and how to troubleshoot it.",
  keywords:
    'GoHighLevel workflow re-entry, GoHighLevel Allow Re-entry, GoHighLevel workflow not triggering again, GoHighLevel workflow re-enroll, GoHighLevel workflow re-enrollment, GoHighLevel contact enter workflow again',
  authors: [{ name: 'GHL Scale Up Team' }],
  category: 'GoHighLevel Troubleshooting',
  openGraph: {
    title: 'GoHighLevel Workflow Re-Entry Explained (2026)',
    description:
      "Why won't a GoHighLevel contact enter a workflow again? Learn how Allow Re-entry actually works, its trigger-specific exceptions, and how to troubleshoot it.",
    url: CANONICAL,
    siteName: 'GHL Scale Up',
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'GoHighLevel Workflow Re-Entry Explained',
      },
    ],
    locale: 'en_US',
    type: 'article',
    publishedTime: '2026-09-18T00:00:00.000Z',
    modifiedTime: '2026-09-18T00:00:00.000Z',
    authors: ['GHL Scale Up Team'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GoHighLevel Workflow Re-Entry Explained (2026)',
    description:
      "Why won't a GoHighLevel contact enter a workflow again? Learn how Allow Re-entry actually works, its trigger-specific exceptions, and how to troubleshoot it.",
    images: [OG_IMAGE],
    site: '@GHLScaleUp',
    creator: '@GHLScaleUp',
  },
  alternates: {
    canonical: CANONICAL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const FAQS = [
  {
    q: 'What is workflow re-entry in GoHighLevel?',
    a: "The ability for a contact who already has one enrollment in a workflow to generate a second, independent enrollment when a later event satisfies the trigger again — governed by the workflow's re-entry configuration, not automatic.",
  },
  {
    q: 'What does Allow Re-entry do in GoHighLevel?',
    a: "It permits a contact to enter a workflow again after completing or being removed from a previous run. It doesn't override trigger filters — a repeat event still has to qualify on its own.",
  },
  {
    q: 'Can the same contact enter a GoHighLevel workflow more than once?',
    a: 'Yes, if Allow Re-entry is enabled (or the trigger has its own re-entry exception, as some appointment and invoice triggers do) and the new event satisfies every trigger condition.',
  },
  {
    q: 'Why does my GoHighLevel workflow trigger once but not again?',
    a: "Most commonly because Allow Re-entry is disabled, the second event doesn't match the trigger's filters the way the first one did, or the second event hasn't actually happened yet.",
  },
  {
    q: "Why isn't my workflow re-enrolling a contact even though Allow Re-entry is enabled?",
    a: 'The setting only removes the re-entry restriction — the new event still has to independently satisfy the trigger. Check the event and filters again, separately from re-entry.',
  },
  {
    q: 'How can I confirm whether a contact entered the workflow again?',
    a: 'Check Enrollment History for that contact. A second, distinct record confirms re-entry; its absence points back to the trigger and re-entry configuration.',
  },
  {
    q: 'Does a new triggering event always cause a workflow to re-enroll?',
    a: "No. It only does if re-entry is permitted for that contact's state and the event fully satisfies the trigger's conditions.",
  },
  {
    q: "What should I check if the contact re-entered but the workflow action didn't happen?",
    a: 'Stop looking at re-entry — the trigger worked. Investigate execution for that specific run instead.',
  },
];

export default function GoHighLevelWorkflowReentryPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'GoHighLevel Workflow Re-Entry Explained (2026)',
    description:
      "Why won't a GoHighLevel contact enter a workflow again? Learn how Allow Re-entry actually works, its trigger-specific exceptions, and how to troubleshoot it.",
    image: [OG_IMAGE],
    datePublished: '2026-09-18T00:00:00.000Z',
    dateModified: '2026-09-18T00:00:00.000Z',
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
    about: {
      '@type': 'Thing',
      name: 'GoHighLevel Workflow Re-Entry',
      description: 'A comprehensive guide to GoHighLevel workflow re-entry and troubleshooting',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ghlscaleup.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.ghlscaleup.com/blog' },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'GoHighLevel Workflow Re-Entry Explained (2026)',
        item: CANONICAL,
      },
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
      <GoHighLevelWorkflowReentryClient />
    </>
  );
}