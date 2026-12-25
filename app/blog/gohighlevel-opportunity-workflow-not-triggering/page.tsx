// app/blog/gohighlevel-opportunity-workflow-not-triggering/page.tsx
import { Metadata } from 'next';
import GoHighLevelOpportunityWorkflowNotTriggeringClient from './client';

const SLUG = 'gohighlevel-opportunity-workflow-not-triggering';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/blog-images/gohighlevel-opportunity-workflow-not-triggering-og.jpg`;

export const metadata: Metadata = {
  title: 'GoHighLevel Opportunity Workflow Not Triggering? Fixes',
  description:
    "An opportunity was created or moved but the GoHighLevel workflow didn't start. Find which opportunity trigger you need and what is blocking enrollment.",
  keywords:
    'GoHighLevel opportunity workflow not triggering, GoHighLevel opportunity trigger not working, GoHighLevel Opportunity Created trigger, GoHighLevel Opportunity Changed trigger, GoHighLevel Pipeline Stage Changed trigger, GoHighLevel Stale Opportunities trigger, GoHighLevel pipeline filter, GoHighLevel stage filter, GoHighLevel opportunity status filter, GoHighLevel opportunity workflow troubleshooting',
  authors: [{ name: 'GHL Scale Up Team' }],
  category: 'GoHighLevel Troubleshooting',
  openGraph: {
    title: 'GoHighLevel Opportunity Workflow Not Triggering? Fixes',
    description:
      "An opportunity was created or moved but the GoHighLevel workflow didn't start. Find which opportunity trigger you need and what is blocking enrollment.",
    url: CANONICAL,
    siteName: 'GHL Scale Up',
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'GoHighLevel Opportunity Workflow Not Triggering? Fixes',
      },
    ],
    locale: 'en_US',
    type: 'article',
    publishedTime: '2026-09-25T00:00:00.000Z',
    modifiedTime: '2026-09-25T00:00:00.000Z',
    authors: ['GHL Scale Up Team'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GoHighLevel Opportunity Workflow Not Triggering? Fixes',
    description:
      "An opportunity was created or moved but the GoHighLevel workflow didn't start. Find which opportunity trigger you need and what is blocking enrollment.",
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
    q: 'Why is my GoHighLevel opportunity workflow not triggering?',
    a: "Most often because the workflow is built on the wrong opportunity trigger for the event that occurred — Opportunity Created, Opportunity Changed, Pipeline Stage Changed, and Stale Opportunities all watch for different things — or its pipeline, stage, or status filters don't match the actual opportunity.",
  },
  {
    q: 'Why does my opportunity enter the correct stage but not trigger the workflow?',
    a: "If the workflow uses Opportunity Created, it has no stage filter and only watches for the opportunity's first creation. Stage-specific automation needs the Pipeline Stage Changed trigger instead.",
  },
  {
    q: 'Can a pipeline stage change trigger a GoHighLevel workflow?',
    a: 'Yes, specifically through the Pipeline Stage Changed trigger, which is built for that exact event and supports Assigned To and Tag filters.',
  },
  {
    q: 'Why does the opportunity exist but the contact is not entering the workflow?',
    a: "Confirm the opportunity is actually associated with the contact you're checking — an unexpected contact association, or a filter that excludes this specific opportunity, can both produce this symptom.",
  },
  {
    q: 'Can multiple opportunities affect workflow enrollment?',
    a: "Yes. If a contact has more than one opportunity, diagnosing from the contact record alone can be misleading — identify which specific opportunity generated the event before troubleshooting further.",
  },
  {
    q: 'Does an existing contact need re-entry enabled for opportunity workflows?',
    a: "Only when the contact is already enrolled or has completed a prior run and you need a new opportunity event to enroll them again — that's governed by Allow Re-entry, not by the opportunity trigger itself.",
  },
  {
    q: 'How can I verify whether an opportunity workflow actually enrolled the contact?',
    a: 'Check Enrollment History for that contact. A recorded enrollment confirms the trigger worked; its absence means the problem is upstream, in trigger selection, pipeline, stage, status, or filters.',
  },
  {
    q: 'What if the workflow enrolled but the expected action did not happen?',
    a: "That's no longer an opportunity trigger problem — it's an execution issue, covered in the workflow execution troubleshooting article.",
  },
];

export default function GoHighLevelOpportunityWorkflowNotTriggeringPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'GoHighLevel Opportunity Workflow Not Triggering? Fixes',
    description:
      "An opportunity was created or moved but the GoHighLevel workflow didn't start. Find which opportunity trigger you need and what is blocking enrollment.",
    image: [OG_IMAGE],
    datePublished: '2026-09-25T00:00:00.000Z',
    dateModified: '2026-09-25T00:00:00.000Z',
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
      name: 'GoHighLevel Opportunity Workflow Troubleshooting',
      description: "A comprehensive guide to fixing a GoHighLevel opportunity workflow that isn't triggering",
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
        name: 'GoHighLevel Opportunity Workflow Not Triggering? Fixes',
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
      <GoHighLevelOpportunityWorkflowNotTriggeringClient />
    </>
  );
}