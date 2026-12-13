import { Metadata } from 'next';
import Script from 'next/script';
import GHLPlanForSaaSModeClient from './client';

const SLUG = 'gohighlevel-plan-for-saas-mode';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/${SLUG}-og.jpg`;

export const metadata: Metadata = {
  title: 'GoHighLevel SaaS Pro Plan: Which Plan You Need for SaaS Mode',
  description:
    "SaaS Mode needs HighLevel's $497 Founder plan (formerly Agency Pro/SaaS Pro). See what $297 Unlimited can and can't do, real usage costs and which plan fits.",
  keywords:
    'gohighlevel saas pro plan, GoHighLevel Founder plan, Agency Pro plan, GoHighLevel Pro plan, GoHighLevel SaaS pricing, Unlimited vs Pro, $297 vs $497, GoHighLevel plan comparison, SaaS Mode requirements, SaaS account vs regular account, what is SaaS Mode in GHL, GoHighLevel rebilling, SaaS Configurator',
  authors: [{ name: 'Radhika Agrawal' }],
  openGraph: {
    title: 'GoHighLevel SaaS Pro Plan: Which Plan You Need for SaaS Mode',
    description:
      "SaaS Mode needs HighLevel's $497 Founder plan (formerly Agency Pro/SaaS Pro). See what $297 Unlimited can and can't do, real usage costs and which plan fits.",
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-12-12T00:00:00Z',
    modifiedTime: '2026-12-12T00:00:00Z',
    authors: ['Radhika Agrawal'],
    tags: ['GoHighLevel', 'SaaS Mode', 'Pricing', 'Founder Plan', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Comparison of the GoHighLevel Unlimited plan for managing client accounts and the Founder plan required for SaaS Mode',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel SaaS Pro Plan: Which Plan You Need for SaaS Mode',
    description:
      "SaaS Mode needs HighLevel's $497 Founder plan (formerly Agency Pro/SaaS Pro). See what $297 Unlimited can and can't do, real usage costs and which plan fits.",
    images: [OG_IMAGE],
  },
  alternates: { canonical: CANONICAL },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
};

const FAQS = [
  {
    q: 'Can I use SaaS Mode on the GoHighLevel $297 plan?',
    a: 'No. SaaS Mode is only available on the $497/month Founder plan. The $297 Unlimited plan includes unlimited sub-accounts, a white-label desktop app, basic API access and at-cost usage rebilling, but not SaaS Configurator plans, self-service checkout or automated provisioning.',
  },
  {
    q: 'What is the cheapest GoHighLevel plan that lets me sell SaaS accounts?',
    a: 'The Founder plan at $497/month is the lowest self-serve plan that includes SaaS Mode. HighLevel offers a 14-day free trial on any plan, which you can use to test the SaaS Configurator before paying.',
  },
  {
    q: 'Is GoHighLevel SaaS Pro the same as Agency Pro and Founder?',
    a: 'Yes. They are names for the same $497/month plan. HighLevel renamed Agency Pro to Founder in November 2026, and some official HighLevel pages still say "SaaS Pro" or "Pro Plan". Existing Agency Pro customers moved to Founder automatically.',
  },
  {
    q: 'Can I start on Unlimited and upgrade to Founder later without losing client accounts?',
    a: 'You can upgrade from Unlimited to Founder at any time, and HighLevel prorates the charge. Founder includes everything in Unlimited, and HighLevel does not describe any change to existing sub-accounts on upgrade. Your existing clients will not be placed on SaaS plans automatically; you would move them yourself or with bulk SaaS activation.',
  },
  {
    q: 'What happens to SaaS clients if I downgrade from Founder?',
    a: 'HighLevel says you lose access to Founder-exclusive features, and that add-ons and phone numbers are not cancelled automatically. It does not document what happens to active SaaS subscriptions, payment-provider subscriptions or marked-up rebilling. Confirm with HighLevel support in writing before downgrading.',
  },
  {
    q: 'Can I mark up SMS and calls on the Unlimited plan?',
    a: 'No. Unlimited lets you rebill usage at cost. LC Phone and LC Email rebilling on Unlimited use a 1.05x multiplier that you cannot change, which HighLevel says is there to cover Stripe charges. Setting your own markup requires the Founder plan.',
  },
  {
    q: 'Do I need Stripe for GoHighLevel SaaS Mode?',
    a: "Not necessarily. SaaS V1 uses your agency's Stripe connection. SaaS V2 uses an Agency Sub-Account with a supported payment provider; HighLevel's SaaS FAQs list Stripe, NMI, Authorize.net and Square. Check HighLevel's current documentation for the provider you want to use.",
  },
  {
    q: 'How many sub-accounts does each GoHighLevel plan include?',
    a: "Unlimited and Founder include unlimited sub-accounts. Starter is limited: HighLevel's pricing page says three, while another HighLevel page says two, so confirm with HighLevel if the limit matters to you.",
  },
  {
    q: 'Is the white-label mobile app included in the $497 plan?',
    a: 'No. The white-label mobile app is a $497/month add-on on every self-serve plan, and is listed as included on Enterprise. The $49/month figure often quoted refers to the Branded Client Portal App, charged per sub-account.',
  },
];

export default function GHLPlanForSaaSModePage() {
  return (
    <>
      <Script
        id="blogposting-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline:
              'Which GoHighLevel Plan Do You Need for SaaS Mode? Unlimited ($297) vs Founder/SaaS Pro ($497)',
            description:
              "SaaS Mode needs HighLevel's $497 Founder plan (formerly Agency Pro/SaaS Pro). See what $297 Unlimited can and can't do, real usage costs and which plan fits.",
            image: OG_IMAGE,
            datePublished: '2026-12-12',
            dateModified: '2026-12-12',
            author: {
              '@type': 'Person',
              name: 'Radhika Agrawal',
              jobTitle: 'VP Growth and Marketing',
              worksFor: {
                '@type': 'Organization',
                name: 'GHL Scale Up',
                url: 'https://www.ghlscaleup.com',
              },
            },
            publisher: {
              '@type': 'Organization',
              name: 'GHL Scale Up',
              logo: {
                '@type': 'ImageObject',
                url: 'https://www.ghlscaleup.com/web-app-manifest-192x192.png',
              },
            },
            articleSection: 'SaaS Mode',
            keywords: [
              'gohighlevel saas pro plan',
              'GoHighLevel Founder plan',
              'Agency Pro plan',
              'GoHighLevel SaaS pricing',
              'Unlimited vs Pro',
              '$297 vs $497',
              'GoHighLevel plan comparison',
              'SaaS Mode requirements',
            ],
            mainEntityOfPage: { '@type': 'WebPage', '@id': CANONICAL },
          }),
        }}
      />

      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ghlscaleup.com/' },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.ghlscaleup.com/blog' },
              { '@type': 'ListItem', position: 3, name: 'GoHighLevel Plan for SaaS Mode', item: CANONICAL },
            ],
          }),
        }}
      />

      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQS.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }),
        }}
      />

      <GHLPlanForSaaSModeClient />
    </>
  );
}