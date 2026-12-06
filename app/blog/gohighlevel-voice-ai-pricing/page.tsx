import { Metadata } from 'next';
import Script from 'next/script';
import GHLVoiceAIPricingClient from './client';

const SLUG = 'gohighlevel-voice-ai-pricing';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/${SLUG}-og.jpg`;

export const metadata: Metadata = {
  title: 'GoHighLevel Voice AI Pricing: Per-Minute Costs Explained',
  description:
    'GoHighLevel Voice AI pricing explained: per-minute AI rates, LC Phone charges, AI Employee plans and setup costs, with budgets from 100 to 5,000 minutes.',
  keywords:
    'gohighlevel voice ai pricing, GoHighLevel Voice AI cost, GoHighLevel Voice AI per minute, GoHighLevel AI Employee pricing, GoHighLevel phone number pricing, LC Phone pricing, GoHighLevel AI voice agent pricing, AI receptionist cost',
  authors: [{ name: 'Radhika Agrawal' }],
  openGraph: {
    title: 'GoHighLevel Voice AI Pricing: Per-Minute Costs Explained',
    description:
      'GoHighLevel Voice AI pricing explained: per-minute AI rates, LC Phone charges, AI Employee plans and setup costs, with budgets from 100 to 5,000 minutes.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-12-05T00:00:00Z',
    modifiedTime: '2026-12-05T00:00:00Z',
    authors: ['Radhika Agrawal'],
    tags: ['GoHighLevel', 'Voice AI', 'Pricing', 'AI', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Diagram of the costs in a GoHighLevel Voice AI call: phone minutes, AI usage and optional transfer leg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel Voice AI Pricing: Per-Minute Costs Explained',
    description:
      'GoHighLevel Voice AI pricing explained: per-minute AI rates, LC Phone charges, AI Employee plans and setup costs, with budgets from 100 to 5,000 minutes.',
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
    q: 'Is GoHighLevel Voice AI free with my HighLevel plan?',
    a: "No. Voice AI is not included in HighLevel's $97, $297 or $497 platform plans. A sub-account pays for it per minute or through an AI Employee plan (Growth at $50 or Unlimited at $97 a month), and phone charges are billed separately on top.",
  },
  {
    q: 'How much does GoHighLevel Voice AI cost per minute?',
    a: 'The AI side costs $0.06 to $0.215 a minute for traditional voices, plus language-model tokens, or $0.10 to $0.20 a minute for speech-to-speech models. Phone minutes are added on top: $0.01165 a minute for inbound calls to a US local number and $0.0166 a minute for outbound calls.',
  },
  {
    q: 'Does AI Employee Unlimited cover outbound calls?',
    a: "Yes, according to HighLevel's most recent documents (November 2026), which say Unlimited covers inbound, outbound and widget Voice AI, subject to fair use. One older pricing guide line mentions only inbound, so confirm in your AI Suite if outbound volume is a large part of your plan.",
  },
  {
    q: 'Are phone charges included in AI Employee Unlimited?',
    a: 'No. Unlimited covers the AI portion of the call only. Phone numbers and call minutes are billed separately on every plan.',
  },
  {
    q: 'Do I pay for unanswered calls?',
    a: 'On the phone side, HighLevel says that if nobody picks up and no voicemail is left, "you are generally not charged for this call", with some restrictions depending on the call outcome and type. HighLevel does not publish how the AI side bills very short or unanswered calls.',
  },
  {
    q: 'How are Voice AI calls rounded?',
    a: 'Phone charges are billed in full minutes, with any partial minute rounded up, so a 70-second call is billed as two phone minutes. HighLevel does not publish the billing increment for AI minutes.',
  },
  {
    q: 'Can agencies mark up Voice AI for clients?',
    a: "Yes, if the agency is on the $497-a-month plan. That plan is required to rebill AI Employee usage, and agencies can charge either a fixed rate per Voice AI minute or a markup on HighLevel's cost. On the $297 plan, phone usage can be rebilled without markup.",
  },
  {
    q: 'Is there a setup fee for Voice AI?',
    a: 'HighLevel does not list a setup fee for Voice AI. The setup cost is the time to plan, build and test the agent, done by your own team or a partner you hire.',
  },
];

export default function GHLVoiceAIPricingPage() {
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
              'How Much Does GoHighLevel Voice AI Cost? Per-Minute Pricing and Real Setup Costs',
            description:
              'GoHighLevel Voice AI pricing explained: per-minute AI rates, LC Phone charges, AI Employee plans and setup costs, with budgets from 100 to 5,000 minutes.',
            image: OG_IMAGE,
            datePublished: '2026-12-05',
            dateModified: '2026-12-05',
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
            articleSection: 'AI',
            keywords: [
              'gohighlevel voice ai pricing',
              'GoHighLevel Voice AI cost',
              'GoHighLevel Voice AI per minute',
              'GoHighLevel AI Employee pricing',
              'GoHighLevel phone number pricing',
              'LC Phone pricing',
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
              { '@type': 'ListItem', position: 3, name: 'GoHighLevel Voice AI Pricing', item: CANONICAL },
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

      <GHLVoiceAIPricingClient />
    </>
  );
}