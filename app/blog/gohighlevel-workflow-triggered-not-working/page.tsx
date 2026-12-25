// app/blog/gohighlevel-workflow-triggered-not-working/page.tsx
import { Metadata } from 'next';
import GoHighLevelWorkflowTriggeredNotWorkingClient from './client';

const SLUG = 'gohighlevel-workflow-triggered-not-working';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/blog-images/gohighlevel-workflow-triggered-not-working-og.jpg`;

export const metadata: Metadata = {
  title: 'GoHighLevel Workflow Triggered but Not Working? Fix It',
  description:
    "The contact entered the workflow but something downstream didn't happen. Find the last successful step, see where it diverges and fix it.",
  keywords:
    'GoHighLevel workflow triggered but not working, GoHighLevel workflow failed step, GoHighLevel workflow not completing, GoHighLevel workflow execution logs, GoHighLevel workflow troubleshooting, GoHighLevel workflow waiting, GoHighLevel workflow If Else wrong path, GoHighLevel workflow skipped step, GoHighLevel workflow action failed, GoHighLevel workflow completed but no result',
  authors: [{ name: 'GHL Scale Up Team' }],
  category: 'GoHighLevel Troubleshooting',
  openGraph: {
    title: 'GoHighLevel Workflow Triggered but Not Working? Fix It',
    description:
      "The contact entered the workflow but something downstream didn't happen. Find the last successful step, see where it diverges and fix it.",
    url: CANONICAL,
    siteName: 'GHL Scale Up',
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'GoHighLevel Workflow Triggered but Not Working? Fix It',
      },
    ],
    locale: 'en_US',
    type: 'article',
    publishedTime: '2026-09-23T00:00:00.000Z',
    modifiedTime: '2026-09-23T00:00:00.000Z',
    authors: ['GHL Scale Up Team'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GoHighLevel Workflow Triggered but Not Working? Fix It',
    description:
      "The contact entered the workflow but something downstream didn't happen. Find the last successful step, see where it diverges and fix it.",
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
    q: 'Why did my GoHighLevel workflow trigger but not complete?',
    a: "Most often because it's genuinely still waiting on a Wait step, took an If/Else branch you didn't expect, or an action failed or was skipped partway through. Check the contact's execution path rather than guessing.",
  },
  {
    q: 'How do I know which GoHighLevel workflow step failed?',
    a: "Confirm enrollment, open the contact's execution path in Execution Logs, find the last step that shows success, then inspect the very next step — that boundary is almost always where the answer is.",
  },
  {
    q: 'What does it mean if a GoHighLevel workflow is still "in progress"?',
    a: "The contact is actively moving through the workflow and hasn't reached a wait, an error, or the end. Compare elapsed time against any configured wait durations before assuming something's wrong.",
  },
  {
    q: 'Why is my GoHighLevel workflow stuck on a wait step?',
    a: "It may not be stuck — waits run for their full configured duration in live conditions, unlike in test mode where GoHighLevel compresses timers to seconds. Confirm the actual wait length before troubleshooting further.",
  },
  {
    q: 'Why did my GoHighLevel workflow take the wrong If/Else path?',
    a: "The condition evaluated correctly against the contact's data at the exact moment execution reached it. Check the field, tag, or value the condition actually reads, and confirm it had the value you expected at that point in the sequence — not just at enrollment.",
  },
  {
    q: 'What does a skipped GoHighLevel workflow step mean?',
    a: 'Either the step is disabled, or an attached condition evaluated to false. Neither is automatically an error — check whether the skip matches what you configured.',
  },
  {
    q: 'Can a webhook execute successfully in GoHighLevel while the external system still fails?',
    a: "Yes. GoHighLevel confirms the request was sent, not that the receiving system processed it correctly. Failures on the receiving end need to be checked in that system's own logs.",
  },
  {
    q: 'Why does a GoHighLevel workflow say "completed" when the expected result didn\'t happen?',
    a: "Completed confirms the workflow reached its final step — it doesn't confirm every action produced its intended real-world result. Verify the actual outcome (delivery, pipeline state, notification) separately.",
  },
  {
    q: 'How do I troubleshoot a failed GoHighLevel workflow action?',
    a: 'Identify the specific failure category — missing data, expired integration connection, invalid value, or a rejected webhook — since each needs a different fix, then check the relevant configuration for that category specifically rather than the workflow as a whole.',
  },
];

export default function GoHighLevelWorkflowTriggeredNotWorkingPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'GoHighLevel Workflow Triggered but Not Working? Fix It',
    description:
      "The contact entered the workflow but something downstream didn't happen. Find the last successful step, see where it diverges and fix it.",
    image: [OG_IMAGE],
    datePublished: '2026-09-23T00:00:00.000Z',
    dateModified: '2026-09-23T00:00:00.000Z',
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
      name: 'GoHighLevel Workflow Troubleshooting',
      description:
        "A comprehensive guide to diagnosing a GoHighLevel workflow that triggered but didn't complete as expected",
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
        name: 'GoHighLevel Workflow Triggered but Not Working? Fix It',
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
      <GoHighLevelWorkflowTriggeredNotWorkingClient />
    </>
  );
}