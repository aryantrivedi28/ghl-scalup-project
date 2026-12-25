// app/blog/gohighlevel-review/page.tsx
import { Metadata } from 'next';
import GoHighLevelReviewClient from './client';

const SLUG = 'gohighlevel-review';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/ghl-review-og.jpg`;

export const metadata: Metadata = {
  title: 'GoHighLevel Review 2026: Honest Verdict (4.4/5)',
  description:
    'Honest GHL review from a team with 200+ builds — real pros, real weaknesses, email deliverability issues, and who should use it.',
  keywords:
    'gohighlevel review, gohighlevel reviews, is gohighlevel worth it, gohighlevel pros and cons, gohighlevel complaints, gohighlevel reddit, gohighlevel 2026',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'GoHighLevel Review 2026: Honest Verdict After 200+ Real Builds (4.4/5)',
    description:
      'Honest rating, real pros and cons, email deliverability issues, learning curve reality, and who should actually use GoHighLevel in 2026.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-05-18T00:00:00Z',
    modifiedTime: '2026-05-18T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'GHL Review', 'GoHighLevel Review 2026', 'Is GHL Worth It'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'GoHighLevel Review 2026: Honest Verdict After 200+ Real Builds (4.4/5)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel Review 2026: Honest Verdict After 200+ Real Builds (4.4/5)',
    description:
      'Honest rating, real pros and cons, and who should actually use GoHighLevel in 2026.',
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
    q: 'Is GoHighLevel worth it in 2026?',
    a: 'For marketing agencies and service businesses, yes. GoHighLevel at $97–$297/month replaces 6–8 tools costing $400–$1,200/month combined. The white-label and SaaS resale features are genuinely unique at this price point. The main caveat: it requires a 2–4 week learning curve and a proper setup to deliver its full value.',
  },
  {
    q: 'What are the main GoHighLevel complaints?',
    a: 'The most documented complaints across Reddit, G2, and the GHL Facebook community are: email deliverability issues when DKIM/SPF/DMARC is not properly configured before sending, a steep learning curve for new users, inconsistent customer support quality on complex issues, some features that feel unfinished compared to dedicated alternatives, and white-label mobile app instability including call crashes.',
  },
  {
    q: 'Is GoHighLevel good for beginners?',
    a: "Not immediately. GoHighLevel has hundreds of features and a complex interface. Most users report 2–4 weeks of learning before feeling comfortable. For complete beginners with no marketing background, simpler tools like HubSpot Free or Mailchimp are easier starting points. GoHighLevel rewards investment in learning but it does not hand-hold through the process.",
  },
  {
    q: 'Does GoHighLevel have a free trial?',
    a: 'Yes. GoHighLevel offers a standard 14-day free trial with full access to all features on your chosen plan, no credit card required. Some agency partner links provide a 30-day extended trial. Use the trial to test the workflow builder, create one complete automation, and run a real lead through your pipeline.',
  },
  {
    q: 'How does GoHighLevel email deliverability compare to other platforms?',
    a: "GoHighLevel's email deliverability is the platform's most consistent criticism. It lags behind dedicated email platforms like Mailchimp, ActiveCampaign, and Klaviyo for cold or warm list sending. The core issue is that DKIM, SPF, and DMARC configuration must be completed manually before high-volume sends. Users who complete proper domain authentication and warm their sending domain typically see acceptable deliverability.",
  },
  {
    q: 'What did GoHighLevel add in 2026?',
    a: "GoHighLevel's major 2026 updates include: AI Voice Agent (inbound call handling with appointment booking), Workflow AI Builder (describe automation in plain English), multi-lingual Voice AI transcription in 10 languages, AI Employee Unlimited plan ($97/mo per sub-account), Mobile App v4.0 with dark mode and universal search, and expanded Voice AI Custom Actions for real-time webhook calls.",
  },
  {
    q: 'Can GoHighLevel replace HubSpot?',
    a: 'For most agencies and service businesses, yes. GoHighLevel covers CRM, pipeline management, email, SMS, funnels, booking, reputation management, and AI features — areas where HubSpot requires multiple hubs at dramatically higher cost. The main exceptions: enterprises needing advanced multi-touch attribution, predictive lead scoring, or 1,500+ native integrations.',
  },
  {
    q: 'Who should not use GoHighLevel?',
    a: 'GoHighLevel is not a good fit for: pure e-commerce businesses needing inventory management, businesses that rely heavily on email deliverability and cannot invest in domain warm-up, solo freelancers who only need a simple CRM, businesses needing enterprise-grade compliance and governance tools, or anyone wanting a platform that works out of the box without configuration time.',
  },
];

export default function GoHighLevelReviewPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'GoHighLevel Review 2026: Honest Verdict After 200+ Real Builds (4.4/5)',
    description:
      'Honest GHL review from a team with 200+ builds — real pros, real weaknesses, email deliverability issues, and who should use it.',
    image: [OG_IMAGE],
    datePublished: '2026-05-18',
    dateModified: '2026-05-18',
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
        name: 'GoHighLevel Review 2026: Honest Verdict (4.4/5)',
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
      <GoHighLevelReviewClient />
    </>
  );
}