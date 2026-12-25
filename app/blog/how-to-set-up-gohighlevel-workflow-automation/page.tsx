// app/blog/how-to-set-up-gohighlevel-workflow-automation/page.tsx
import { Metadata } from 'next';
import WorkflowAutomationClient from './client';

const SLUG = 'how-to-set-up-gohighlevel-workflow-automation';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/ghl-workflow-automation-og.jpg`;

export const metadata: Metadata = {
  title: 'How to Set Up GoHighLevel Workflow Automation (2026)',
  description:
    'Step-by-step guide to building GHL workflows triggers, actions, If/Else logic, and the 5 automations agencies build first.',
  keywords:
    'GoHighLevel workflow automation, GHL workflow tutorial, how to set up GHL automation, beginner workflow guide, GoHighLevel triggers and actions',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'How to Set Up GoHighLevel Workflow Automation (2026)',
    description:
      'Step-by-step guide to building GHL workflows triggers, actions, If/Else logic, and the 5 automations agencies build first.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-05-06T00:00:00Z',
    modifiedTime: '2026-05-06T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'Workflow Automation', 'GHL Tutorial', 'Marketing Automation'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'How to Set Up GoHighLevel Workflow Automation (2026)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'How to Set Up GoHighLevel Workflow Automation (2026)',
    description:
      'Step-by-step guide to building GHL workflows triggers, actions, If/Else logic, and the 5 automations agencies build first.',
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
    q: 'What is a workflow in GoHighLevel?',
    a: "A GoHighLevel workflow is an automated sequence of actions triggered by a specific event. When a defined trigger occurs such as a form submission, missed call, or appointment booking GHL automatically executes the actions you've configured, like sending SMS messages, emails, assigning to a pipeline, or tagging the contact. Workflows run 24/7 without any manual input.",
  },
  {
    q: 'Do I need coding or technical skills to build GHL workflows?',
    a: "No. GoHighLevel's workflow builder is a visual drag-and-drop interface with no coding required. In 2026, GHL also added the Workflow AI Builder you describe what you want in plain English and it generates the workflow for you to review and customise. Beginners can build their first working workflow in under 30 minutes.",
  },
  {
    q: 'How many workflows can I create in GoHighLevel?',
    a: 'GoHighLevel allows unlimited workflows with unlimited automation steps on every plan, including the $97 Starter plan. There is no cap on the number of workflows you can create or the number of contacts they can process.',
  },
  {
    q: 'What is the difference between a trigger and an action in GHL?',
    a: 'A trigger is the event that starts the workflow for example, someone submitting a form or missing a call. An action is what happens after the trigger fires for example, sending an SMS, adding a tag, or creating a pipeline opportunity. Every workflow needs at least one trigger and one action.',
  },
  {
    q: 'What is an If/Else condition in a GoHighLevel workflow?',
    a: "An If/Else condition is a decision point inside your workflow that routes contacts down different paths based on their behaviour or attributes. For example: after sending an SMS, wait 24 hours, then check if the contact replied. If yes, send a booking link. If no, send a different follow-up. This lets your automation respond differently to different people.",
  },
  {
    q: 'Why is my GoHighLevel workflow not firing?',
    a: "The most common reasons are: (1) the workflow is not published make sure it is set to Active; (2) the trigger filter is too narrow and excluding contacts; (3) the contact already went through the workflow and the 'Allow Re-entry' setting is off; (4) the form connected to your trigger is not the same form you're testing with. Check each of these in order before troubleshooting further.",
  },
  {
    q: 'What are GoHighLevel workflow recipes?',
    a: 'Workflow recipes are pre-built automation templates provided by GoHighLevel inside the workflow builder. In 2026, GHL offers 17 native recipe templates covering common use cases like appointment booking, lead nurturing, email drip sequences, and webinar registration. You can import a recipe, customise it for your business, and publish it without building from scratch.',
  },
  {
    q: 'How do I test a GoHighLevel workflow before going live?',
    a: "In the workflow builder, click 'Test Workflow' in the top bar and add your own contact details. GHL will run the workflow against your test contact, compressing wait timers to seconds. After the test, open the History tab and check each step green means success, red means error. Fix all errors before publishing, and always run a real form submission test to confirm the trigger fires correctly in live conditions.",
  },
];

export default function WorkflowAutomationPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'How to Set Up GoHighLevel Workflow Automation (2026)',
    description:
      'Step-by-step guide to building GHL workflows triggers, actions, If/Else logic, and the 5 automations agencies build first.',
    image: [OG_IMAGE],
    datePublished: '2026-05-06',
    dateModified: '2026-05-06',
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
      {
        '@type': 'ListItem',
        position: 3,
        name: 'How to Set Up GoHighLevel Workflow Automation (2026)',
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
      <WorkflowAutomationClient />
    </>
  );
}