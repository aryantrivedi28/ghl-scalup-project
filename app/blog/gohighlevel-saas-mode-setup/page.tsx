// app/blog/gohighlevel-saas-mode-setup/page.tsx
import { Metadata } from 'next';
import GoHighLevelSaaSModeSetupClient from './client';

const SLUG = 'gohighlevel-saas-mode-setup';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/ghl-saas-mode-setup-og.jpg`;

export const metadata: Metadata = {
  title: 'GoHighLevel SaaS Mode Setup: Beginner Step-by-Step',
  description:
    'Set up GoHighLevel SaaS Mode step by step: prerequisites, pricing plans, snapshots and going live. A plain-English beginner guide, no tech skills needed.',
  keywords:
    'GoHighLevel SaaS Mode setup, how to set up GoHighLevel SaaS Mode, GoHighLevel SaaS Mode tutorial 2026, GoHighLevel SaaS configurator setup, GoHighLevel SaaS Mode Stripe setup, GoHighLevel SaaS pricing tiers setup, GoHighLevel SaaS Mode go live checklist',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'GoHighLevel SaaS Mode Setup: Beginner Step-by-Step',
    description:
      'Set up GoHighLevel SaaS Mode step by step: prerequisites, pricing plans, snapshots and going live. A plain-English beginner guide, no tech skills needed.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-06-09T00:00:00Z',
    modifiedTime: '2026-06-09T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'SaaS Mode', 'Agency Pro', 'White Label SaaS', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'GoHighLevel SaaS Mode Setup: Beginner Step-by-Step',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel SaaS Mode Setup: Beginner Step-by-Step',
    description:
      'Set up GoHighLevel SaaS Mode step by step: prerequisites, pricing plans, snapshots and going live. A plain-English beginner guide, no tech skills needed.',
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
    q: 'Do I need to know how to code to set up GoHighLevel SaaS Mode?',
    a: "No. GoHighLevel SaaS Mode setup involves no coding at all. Every step is done through menus, switches, and forms inside GoHighLevel and Stripe. The only mildly technical part is pointing your web address at GoHighLevel (adding a DNS record), which is a copy-and-paste task your domain provider or a quick support request can help with. This guide explains every technical term in plain language as it comes up.",
  },
  {
    q: 'Which plan do I need for GoHighLevel SaaS Mode?',
    a: 'GoHighLevel SaaS Mode is only on the Agency Pro plan at $497/month. The Starter ($97/month) and Unlimited ($297/month) plans do not include it. Agency Pro is the only plan that unlocks the SaaS Configurator, automatic Stripe billing, self-service client sign-up, feature gating per plan, and usage rebilling.',
  },
  {
    q: 'What is Stripe and why do I need it for GoHighLevel SaaS Mode?',
    a: "Stripe is a payment company that securely collects credit card payments and deposits them into your bank account. GoHighLevel SaaS Mode uses Stripe to automatically charge your clients every month. You need a Stripe account in 'live mode', meaning you have completed Stripe's identity and bank verification, before real clients can pay you. PayPal and other processors are not supported for SaaS Mode billing.",
  },
  {
    q: 'What is a snapshot in GoHighLevel SaaS Mode?',
    a: 'A snapshot is a saved template of a complete client account, with all the pipelines, automations, forms, and workflows already built. When a client pays, GoHighLevel copies this template into their new account instantly, so they log in to a working system rather than a blank screen. Your snapshot must be built and fully tested before you use it in SaaS Mode, because every new client receives it automatically.',
  },
  {
    q: 'What happens when a GoHighLevel SaaS Mode client cancels?',
    a: "When a client cancels, GoHighLevel does not automatically switch off their access — this surprises many new operators. Their account stays active until you suspend it. The fix is to build a small automatic rule (a workflow) triggered by Stripe's cancellation signal that switches the account off within 24 hours. Without it, cancelled clients keep free access indefinitely, so this step is essential.",
  },
  {
    q: 'How long does GoHighLevel SaaS Mode setup take?',
    a: 'The setup itself takes about 2 to 4 hours once your four prerequisites are ready. Pointing your web address at GoHighLevel can add up to 24 hours of waiting for the internet to update, and building and testing a snapshot adds several hours if you have not done it yet. Budget one full working day from starting to a tested, live sign-up page.',
  },
  {
    q: 'Can GHL Scale Up set up GoHighLevel SaaS Mode for me?',
    a: 'Yes. GHL Scale Up handles the complete GoHighLevel SaaS Mode setup — connecting Stripe, creating your pricing plans, gating features, building and testing your snapshot, branding your sign-up page, setting up your sending email, and building the cancellation switch-off. Most setups go live in 5 to 7 business days. Book a free strategy call at ghlscaleup.com/book-a-call.',
  },
];

export default function GoHighLevelSaaSModeSetupPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'GoHighLevel SaaS Mode Setup: Beginner Step-by-Step',
    description:
      'Set up GoHighLevel SaaS Mode step by step: prerequisites, pricing plans, snapshots and going live. A plain-English beginner guide, no tech skills needed.',
    image: [OG_IMAGE],
    datePublished: '2026-06-09',
    dateModified: '2026-06-09',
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
        name: 'GoHighLevel SaaS Mode Setup: Beginner Step-by-Step',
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
      <GoHighLevelSaaSModeSetupClient />
    </>
  );
}