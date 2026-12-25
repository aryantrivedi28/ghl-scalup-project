// app/blog/gohighlevel-vs-kartra/page.tsx
import { Metadata } from 'next';
import GoHighLevelVsKartraClient from './client';

const SLUG = 'gohighlevel-vs-kartra';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/ghl-vs-kartra-og.jpg`;

export const metadata: Metadata = {
  title: 'GoHighLevel vs Kartra (2026): Honest Comparison',
  description:
    'GHL suits agencies needing CRM, SMS, AI and sub-accounts. Kartra suits course creators needing native video hosting, helpdesk and webinars. Honest verdict.',
  keywords:
    'GoHighLevel vs Kartra, GoHighLevel vs Kartra 2026, Kartra vs GoHighLevel for course creators, is Kartra better than GoHighLevel, GoHighLevel Kartra pricing comparison, Kartra vs GoHighLevel for coaches, does GoHighLevel have helpdesk like Kartra, GoHighLevel AI vs Kartra',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'GoHighLevel vs Kartra (2026): Honest Comparison',
    description:
      'GHL suits agencies needing CRM, SMS, AI and sub-accounts. Kartra suits course creators needing native video hosting, helpdesk and webinars. Honest verdict.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-06-10T00:00:00Z',
    modifiedTime: '2026-06-10T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'Kartra', 'GHL Comparison', 'Course Creators', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'GoHighLevel vs Kartra (2026): Honest Comparison',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel vs Kartra (2026): Honest Comparison',
    description:
      'GHL suits agencies needing CRM, SMS, AI and sub-accounts. Kartra suits course creators needing native video hosting, helpdesk and webinars. Honest verdict.',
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
    q: 'Is Kartra better than GoHighLevel?',
    a: "For solo course creators and digital product sellers, Kartra is better in several specific ways: it has native video hosting with interactive overlays, a built-in helpdesk with ticketing, native live streaming and webinar creation, automatic international sales tax calculation, and a lower learning curve. For agencies managing multiple clients or businesses that need native SMS, AI automation, and white-label capability, GoHighLevel is significantly better. Kartra has no sub-accounts, no SMS, and no AI features at any tier. The answer depends on whether your business is agency-shaped or creator-shaped.",
  },
  {
    q: 'What does GoHighLevel have that Kartra does not?',
    a: "GoHighLevel has four capabilities Kartra does not have at any tier: true 2-way SMS and WhatsApp conversations, an AI Employee suite (AI Voice Agent that answers calls, Conversation AI that handles chat and SMS, Workflow AI that builds automations from plain language), unlimited sub-accounts for managing multiple client businesses, and white-label SaaS resale with automated Stripe billing. For agencies and service businesses where lead response speed and multi-client management matter, these are not minor differences.",
  },
  {
    q: 'What does Kartra have that GoHighLevel does not?',
    a: "Kartra has several features GoHighLevel does not include at any price: native video hosting with interactive elements and student engagement analytics, a built-in helpdesk with email ticketing and FAQ sections organised by department, native live streaming and webinar creation without third-party tools, automatic international sales tax calculation for digital product sales, and a more developed affiliate management system with commission tiers. For course creators and digital product sellers, these are core infrastructure, not nice-to-haves.",
  },
  {
    q: 'How does GoHighLevel vs Kartra pricing compare?',
    a: "GoHighLevel starts at $97/month and goes up to $497/month for Agency Pro, with unlimited contacts on every plan. However, SMS, calling, and email sending are billed on usage on top of the subscription. Kartra starts at $119/month and goes up to $549/month, with contact limits per plan, but the price is all-inclusive with no usage-based fees. For a business with low SMS and email volume, GHL's effective cost may be lower. For predictable budgeting with no surprises, Kartra's flat-fee model is simpler.",
  },
  {
    q: 'Can GoHighLevel replace Kartra for course creators?',
    a: "Partially. GoHighLevel's membership module covers the core of course delivery: video lessons, drip content, gated access by payment tier. What it does not replace: Kartra's native video hosting with interactive overlays and engagement analytics, the built-in helpdesk, native live streaming and webinars, and automatic international sales tax handling. Course creators who switch from Kartra to GoHighLevel typically do so because they need CRM, SMS, and lead automation alongside course delivery — not because GHL's course experience is better.",
  },
  {
    q: 'Does GoHighLevel have AI features like Kartra?',
    a: "GoHighLevel has AI features that Kartra does not have at all. As of March 2026, Kartra has no native AI layer. No AI features are built into the platform at any tier. GoHighLevel's AI Employee suite includes AI Voice Agent (answers inbound calls and books appointments automatically), Conversation AI (handles SMS, WhatsApp, and chat responses), and Workflow AI (builds automations from plain-language prompts). For businesses where automated lead response speed matters, this is one of GoHighLevel's most significant advantages over Kartra.",
  },
];

export default function GoHighLevelVsKartraPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'GoHighLevel vs Kartra (2026): Honest Comparison',
    description:
      'GHL suits agencies needing CRM, SMS, AI and sub-accounts. Kartra suits course creators needing native video hosting, helpdesk and webinars. Honest verdict.',
    image: [OG_IMAGE],
    datePublished: '2026-06-10',
    dateModified: '2026-06-10',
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
        name: 'GoHighLevel vs Kartra (2026): Honest Comparison',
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
      <GoHighLevelVsKartraClient />
    </>
  );
}