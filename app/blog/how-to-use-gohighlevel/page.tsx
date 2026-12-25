// app/blog/how-to-use-gohighlevel/page.tsx
import { Metadata } from 'next';
import HowToUseGoHighLevelClient from './client';

const SLUG = 'how-to-use-gohighlevel';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/how-to-use-gohighlevel-og.jpg`;
const TITLE = "How to Use GoHighLevel: Beginner's Tutorial (2026)";
const DESCRIPTION =
  'New to GoHighLevel? Learn account setup, CRM, pipelines, funnels, automations and calendars step by step. Most people are functional in 1 to 2 weeks.';
const CATEGORY = 'GoHighLevel Tutorial';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    'how to use gohighlevel, gohighlevel tutorial, gohighlevel tutorial for beginners, gohighlevel setup, how to set up gohighlevel, gohighlevel for beginners, gohighlevel getting started, gohighlevel dashboard explained',
  authors: [{ name: 'GHL Scale Up Team' }],
  category: CATEGORY,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-06-14T00:00:00Z',
    modifiedTime: '2026-06-14T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'Tutorial', 'Beginners', 'CRM', 'Setup', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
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
    q: 'Is GoHighLevel easy to use for beginners?',
    a: 'GoHighLevel has a genuine learning curve — it is a comprehensive platform covering CRM, automation, funnels, phone, email, and reputation management, and that breadth means more to learn than a single-purpose tool. Most beginners are functional within 1 to 2 weeks. The learning curve is front-loaded: once you understand how contacts, pipelines, and workflows connect to each other, the rest of the platform follows the same logic throughout. GHL has its own knowledge base, community, and support team, and there are extensive third-party tutorial resources. A basic setup takes approximately 4 to 8 hours spread over a few days.',
  },
  {
    q: 'What do you need to set up first in GoHighLevel?',
    a: 'Complete these in order before building any funnels or automations: business profile (name, address, time zone, logo), email sending domain (connect a subdomain in Settings → Email Services and add the DNS records to your domain registrar), phone system (LC Phone or Twilio), calendar (create one calendar with your availability before anything that involves booking), and team member access if others are using the account. The Launchpad checklist GHL shows on first login covers the most critical setup tasks — complete it before building anything.',
  },
  {
    q: 'How long does it take to learn GoHighLevel?',
    a: 'Most beginners are functional within 1 to 2 weeks, meaning they can build basic pipelines, run automations, and send messages to contacts. Becoming proficient enough to configure advanced workflows, funnels, and sub-account architecture for client accounts takes most people 1 to 3 months of regular use. The platform is extensive — there is always more to learn — but the fundamentals (contacts, pipelines, automations) follow consistent logic that transfers across every area of the platform.',
  },
  {
    q: 'What is the difference between an agency view and a sub-account in GoHighLevel?',
    a: 'Agency View is the top-level management layer — it is where you manage billing, create client sub-accounts, configure white-label settings, and control which features each sub-account can access. Sub-account View (also called Location View) is where the actual business tools live: contacts, pipelines, funnels, automations, conversations, and calendars. If you are a solo business owner using GHL for your own business, your one sub-account is where you spend all your time. If you are an agency managing multiple clients, each client is a separate sub-account inside your Agency View.',
  },
  {
    q: 'Do I need to know how to code to use GoHighLevel?',
    a: 'No. GoHighLevel is a no-code platform. Funnels, websites, automations, workflows, and integrations are all built through visual interfaces without writing code. Some advanced customisations (embedding GHL forms on a third-party website, connecting to non-native integrations) may involve copying and pasting code snippets that GHL generates for you — but no coding knowledge is required to write or modify those snippets.',
  },
  {
    q: 'What is a GoHighLevel Snapshot?',
    a: 'A Snapshot is a complete, pre-built copy of a GHL setup that can be deployed to a new sub-account in one click. It contains pipeline stages, automation workflows, funnel pages, form templates, and other configurations. Agencies use Snapshots to onboard new clients quickly without rebuilding the same system from scratch each time. Pre-built Snapshots exist for specific industries — dental, real estate, home services, coaching — and can be customised after deployment.',
  },
  {
    q: 'What should I build first in GoHighLevel?',
    a: 'After completing account settings, email domain, phone system, and calendar: build the missed call text back automation first. It is the simplest automation in the platform, has the most immediate revenue impact (recovering calls that would have gone unanswered), and teaches you how the trigger-and-action workflow model works. Once it is live and tested, add the new lead instant follow-up sequence, then the appointment reminder sequence. Start with three automations that deliver measurable results before building anything more complex.',
  },
];

export default function HowToUseGoHighLevelPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    description: DESCRIPTION,
    image: [OG_IMAGE],
    datePublished: '2026-06-14',
    dateModified: '2026-06-14',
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
    name: "How to Set Up GoHighLevel: Complete Beginner's Setup Guide",
    description:
      'Step-by-step guide to setting up your GoHighLevel account including business profile, email domain, phone system, calendar, team members, Stripe, and Launchpad checklist.',
    totalTime: 'PT4H',
    estimatedCost: {
      '@type': 'MonetaryAmount',
      currency: 'USD',
      value: 0,
    },
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Set up your business profile',
        text: 'Go to Settings and complete your business name, address, time zone, and business hours. Upload your logo.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Configure your email sending domain',
        text: 'Go to Settings, then Email Services. Connect a subdomain (for example, mail.yourbusiness.com) as your sending domain. Add the DNS records at your domain registrar.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Set up your phone system',
        text: "Go to Settings, then Phone Numbers. Use GHL's built-in LC Phone or connect your Twilio account.",
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Choose your email provider',
        text: "Start with LC Email (GHL's built-in) or Mailgun for high-volume sending.",
      },
      {
        '@type': 'HowToStep',
        position: 5,
        name: 'Create your booking calendar',
        text: 'Go to Calendars and create a calendar with your availability, meeting duration, and buffer times.',
      },
      {
        '@type': 'HowToStep',
        position: 6,
        name: 'Add team members',
        text: 'Go to Settings and Team Members to add team members and assign permission levels.',
      },
      {
        '@type': 'HowToStep',
        position: 7,
        name: 'Connect Stripe for payments',
        text: 'Go to Settings and Integrations to connect your Stripe account for processing payments through funnels.',
      },
      {
        '@type': 'HowToStep',
        position: 8,
        name: 'Complete the Launchpad checklist',
        text: 'Return to the Launchpad and verify all critical items are checked off before building anything else.',
      },
    ],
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
        name: TITLE,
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
      <HowToUseGoHighLevelClient />
    </>
  );
}