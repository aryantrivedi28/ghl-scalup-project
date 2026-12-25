// app/blog/gohighlevel-pricing/page.tsx
import { Metadata } from 'next';
import GoHighLevelPricingClient from './client';

const SLUG = 'gohighlevel-pricing';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/ghl-pricing-og.jpg`;
const TITLE = 'GoHighLevel Pricing 2026: All Plans and Real Costs';
const DESCRIPTION =
  '$97, $297, $497 plans broken down: usage fees for SMS, email, AI costs, and total monthly cost for real agency scenarios.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    'gohighlevel pricing, gohighlevel cost, gohighlevel plans, gohighlevel pricing plans, gohighlevel agency pro pricing, gohighlevel saas mode pricing, gohighlevel starter plan, gohighlevel free trial',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: TITLE,
    description:
      "GoHighLevel costs $97, $297, or $497/month. But that's not your real cost. Every plan, every usage fee, AI pricing, and which plan is right for you.",
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-05-13T00:00:00Z',
    modifiedTime: '2026-05-13T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'GHL Pricing', 'GoHighLevel Plans', 'GHL Cost', '2026'],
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
    description:
      'Every plan, every usage fee, AI pricing, and which plan is right for your business.',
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
    q: 'How much does GoHighLevel cost per month?',
    a: 'GoHighLevel costs $97/month for the Starter plan, $297/month for the Unlimited plan, and $497/month for the Agency Pro (SaaS) plan. These are base subscription prices. Usage fees for SMS ($0.0079/segment), email ($0.675/1,000), phone calls ($0.014/min outbound), and AI features are billed separately through the GoHighLevel Agency Wallet. Most users pay $20–$150 more than the base price depending on usage volume.',
  },
  {
    q: 'What is included in all GoHighLevel plans?',
    a: 'All three GoHighLevel plans include unlimited contacts, unlimited users, full CRM with pipelines, funnel and website builder, workflow automation, email and SMS marketing, booking calendar, reputation management, course and membership hosting, and the social media planner. The differences between plans are sub-account limits (3 on Starter, unlimited on Unlimited and Pro), white-labelling (Unlimited and Pro), and SaaS Mode (Pro only).',
  },
  {
    q: 'Does GoHighLevel offer annual billing?',
    a: 'Yes. Annual billing saves approximately 17%, equivalent to two months free. The annual rates are $970/year (Starter), $2,970/year (Unlimited), and $4,970/year (Agency Pro). The discount applies to the base subscription only — usage fees for SMS, email, calls, and AI are billed separately regardless of billing cycle. Annual billing is not refundable, so confirm you are on the right plan before committing.',
  },
  {
    q: "What are GoHighLevel's hidden costs?",
    a: "GoHighLevel's additional costs beyond the base plan include: SMS at $0.0079 per segment (emojis and long messages cost more), outbound calls at $0.014/min, local phone numbers at $1.15/month, email at $0.675 per 1,000 sends, A2P 10DLC SMS registration ($4–$19 one-time, required for US SMS), AI Employee at $97/month per sub-account for unlimited use, HIPAA compliance at $297/month, and the white-label mobile app at $49/month. These are usage-based services documented in GHL's pricing guide.",
  },
  {
    q: 'Does GoHighLevel have a free trial?',
    a: 'Yes. GoHighLevel offers a standard 14-day free trial with full access to all features on your chosen plan. No credit card is required to start. Some agency partners provide extended 30-day trials. Use the trial to set up one complete workflow, one funnel, and one calendar sequence — this gives you a realistic sense of what the platform can do before committing.',
  },
  {
    q: 'What is GoHighLevel AI Employee pricing?',
    a: "AI Employee has two billing options. Pay-as-you-go: Conversation AI at $0.02/message, Voice AI (inbound) at approximately $0.13/minute, Reviews AI at $0.08/automated response. Alternatively, the AI Employee Unlimited plan covers Conversation AI, Voice AI (inbound), Reviews AI, and Content AI for $97/month per sub-account. Voice AI outbound and Agent Studio are not included in the Unlimited plan and are billed separately. Only Agency Pro ($497/mo) can rebill AI costs to clients with a markup.",
  },
  {
    q: 'What is the difference between GoHighLevel Unlimited and Agency Pro?',
    a: "The Unlimited plan ($297/mo) includes unlimited sub-accounts, white-label desktop branding, snapshots, and enhanced API access. Agency Pro ($497/mo) adds SaaS Mode — the ability to resell GHL as your own branded software product, with automated client provisioning, a white-label mobile app, tiered client pricing, and full markup control on all usage fees including AI. If you want to charge clients a monthly fee for access to 'your software,' you need Agency Pro.",
  },
  {
    q: 'Is GoHighLevel pricing worth it?',
    a: 'For agencies and service businesses that set it up properly, yes. GoHighLevel at $97–$297/month replaces 6–8 tools that typically cost $400–$1,200/month combined. The risk is paying for a subscription and using only 10–20% of the platform — which is why professional setup matters. Businesses that invest in proper configuration from day one consistently see faster ROI than those who self-build slowly over months.',
  },
];

export default function GoHighLevelPricingPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    description: DESCRIPTION,
    image: [OG_IMAGE],
    datePublished: '2026-05-13',
    dateModified: '2026-05-13',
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />
      <GoHighLevelPricingClient />
    </>
  );
}