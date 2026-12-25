// app/blog/gohighlevel-missed-call-text-back/page.tsx
import { Metadata } from 'next';
import MissedCallTextBackClient from './client';

const SLUG = 'gohighlevel-missed-call-text-back';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/gohighlevel-missed-call-text-back-og.jpg`;

export const metadata: Metadata = {
  title: 'GoHighLevel Missed Call Text Back: Setup Guide (2026)',
  description:
    "Set up GHL's missed call text back to respond to every missed call in 15 seconds. Full configuration guide with real examples.",
  keywords:
    'gohighlevel missed call text back, missed call text back gohighlevel, gohighlevel missed call text, ghl missed call text back, missed call text back setup, gohighlevel sms automation, ghl missed call automation',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'GoHighLevel Missed Call Text Back: Setup Guide (2026)',
    description:
      "Set up GHL's missed call text back to respond to every missed call in 15 seconds. Full configuration guide with real examples.",
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-05-14T00:00:00Z',
    modifiedTime: '2026-05-14T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'Missed Call Text Back', 'SMS Automation', '2026'],
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'GoHighLevel Missed Call Text Back: Setup Guide (2026)' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel Missed Call Text Back: Setup Guide (2026)',
    description:
      "Set up GHL's missed call text back to respond to every missed call in 15 seconds. Full configuration guide with real examples.",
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
    q: 'What is GoHighLevel missed call text back?',
    a: "GoHighLevel missed call text back is a built-in feature that automatically sends a pre-written SMS to any caller whose call goes unanswered. The text fires within 15 seconds while the caller is still looking at their phone and replies land in your GHL Conversations inbox. It requires no workflow to activate and works 24/7.",
  },
  {
    q: 'How fast does GoHighLevel send the missed call text back?',
    a: 'GoHighLevel sends the missed call text back within 15 seconds of the call going unanswered. This is intentionally fast enough to reach the caller while they are still holding their phone, before they open a search engine to find a competitor.',
  },
  {
    q: 'Does missed call text back work after business hours?',
    a: "Yes. Missed call text back fires 24 hours a day, 7 days a week, regardless of your business hours settings. For after-hours calls, customise the message to set appropriate expectations for example: 'Our office is closed right now but we'll call you first thing tomorrow morning.'",
  },
  {
    q: 'How much does GoHighLevel missed call text back cost?',
    a: "The feature itself is included on all GoHighLevel plans at no extra cost. You pay the standard GHL SMS usage rate for each text sent, which is approximately $0.0079 per SMS segment (160 characters). For a business receiving 50 missed calls per month, that's under $0.50 per month in SMS costs.",
  },
  {
    q: 'Can I use missed call text back with my own Twilio number?',
    a: "Yes. Missed call text back works with both GoHighLevel's native LC Phone numbers and your own Twilio numbers. Whichever number the caller dials, the text will be sent from that same number if the feature is enabled on it.",
  },
  {
    q: 'What is the difference between the native missed call text back and building a workflow for it?',
    a: "The native feature sends one text and stops. A workflow version gives you more control: you can add the contact to a CRM pipeline, send a follow-up if they don't reply, assign a task to your team, and add conditional logic. For most businesses, start with the native feature for speed, then upgrade to a workflow once you understand the basics.",
  },
  {
    q: 'Why is my GoHighLevel missed call text back not sending?',
    a: 'The most common reasons are: (1) incomplete A2P 10DLC registration for US numbers, (2) the feature is not enabled for the specific phone number the caller dialed, (3) the caller has previously opted out of SMS, or (4) you have both the native feature and a workflow running simultaneously, causing conflicts. Check each in order.',
  },
];

export default function GoHighLevelMissedCallTextBackPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'GoHighLevel Missed Call Text Back: How It Works + Full Setup Guide (2026)',
    description:
      "Set up GHL's missed call text back to respond to every missed call in 15 seconds. Full configuration guide with real examples.",
    image: OG_IMAGE,
    datePublished: '2026-05-14',
    dateModified: '2026-05-14',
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
      { '@type': 'ListItem', position: 3, name: 'GoHighLevel Missed Call Text Back: Setup Guide (2026)', item: CANONICAL },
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
      <MissedCallTextBackClient />
    </>
  );
}