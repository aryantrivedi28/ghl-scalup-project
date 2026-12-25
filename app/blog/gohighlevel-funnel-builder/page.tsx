// app/blog/gohighlevel-funnel-builder/page.tsx
import { Metadata } from 'next';
import GoHighLevelFunnelBuilderClient from './client';

const SLUG = 'gohighlevel-funnel-builder';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/gohighlevel-funnel-builder-og.jpg`;

export const metadata: Metadata = {
  title: 'GoHighLevel Funnel Builder: Complete Feature Guide (2026)',
  description:
    'Guide to the GoHighLevel funnel builder: unlimited funnels, A/B testing, AI generation and native CRM integration, plus funnel types and limitations.',
  keywords:
    'gohighlevel funnels, gohighlevel funnel builder, how to build a funnel in gohighlevel, gohighlevel funnel templates, gohighlevel funnel builder vs clickfunnels, gohighlevel ai funnel builder, gohighlevel funnel split testing, gohighlevel funnel vs website',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'GoHighLevel Funnel Builder: Complete Feature Guide (2026)',
    description:
      'Guide to the GoHighLevel funnel builder: unlimited funnels, A/B testing, AI generation and native CRM integration, plus funnel types and limitations.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-06-14T00:00:00Z',
    modifiedTime: '2026-06-14T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'Funnel Builder', 'Features', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'GoHighLevel Funnel Builder: Complete Feature Guide (2026)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel Funnel Builder: Complete Feature Guide (2026)',
    description:
      'Guide to the GoHighLevel funnel builder: unlimited funnels, A/B testing, AI generation and native CRM integration, plus funnel types and limitations.',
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
    q: "Is GoHighLevel's funnel builder any good?",
    a: "GoHighLevel's funnel builder is genuinely capable for agencies and service businesses running lead generation. It includes unlimited funnels, a drag-and-drop visual editor, AI funnel generation, built-in A/B split testing, native Stripe payment processing, custom domains with automatic SSL, and direct integration with GHL's CRM and automation system. Its limitations are honest: the template library is smaller than ClickFunnels or Leadpages, the visual editor prioritises function over design fidelity, and page loading speed depends on how lean the build is. For agencies whose primary advantage is the automation and CRM layer behind the funnel, GHL's integration with the rest of the platform outweighs the design limitations.",
  },
  {
    q: 'Is the GoHighLevel funnel builder free?',
    a: 'Yes, the funnel builder is included in all GoHighLevel plans at no additional cost. Every plan from Starter ($97/month) upward includes the funnel builder with unlimited funnels and funnel steps. There is no separate funnel builder fee and no per-funnel charge. The AI Funnel Builder feature is also included you may want to verify current access details for the AI Funnel Builder in your specific plan, as AI features and their inclusion in base plans can change.',
  },
  {
    q: 'What is the difference between a funnel and a website in GoHighLevel?',
    a: 'Both funnels and websites use the same drag-and-drop editor and live in the Sites section of GHL. The key differences: funnels are linear sequences with one goal per page, no navigation menu, and native A/B split testing. Websites are multi-page structures with navigation menus and are better suited for company homepages and evergreen content. A/B split testing is only available on funnels, not websites. eCommerce online store functionality is only available on websites, not funnels. For campaign-specific pages where conversion rate matters, use a funnel.',
  },
  {
    q: 'How long does it take to build a funnel in GoHighLevel?',
    a: 'A simple two-page lead capture funnel landing page and thank-you page takes approximately 30 to 60 minutes to build from a template, including form setup and basic workflow connection. A more complex sales funnel with an order form, upsell page, and full automation sequence typically takes 2 to 4 hours. Using the AI Funnel Builder reduces initial page creation to 2 to 4 minutes per funnel, though manual refinement of copy, images, branding, and backend connections still requires additional time. Most experienced GHL builders estimate 30 to 45 minutes total for a complete client funnel using AI generation as a starting point.',
  },
  {
    q: 'Can you A/B test funnels in GoHighLevel?',
    a: 'Yes. GoHighLevel includes built-in A/B split testing for funnel pages. You create a variant of any funnel step, set the traffic split percentage between the original and the variant, and GHL tracks conversion rates per version in real time. No external split testing tool is required. A/B testing is available on funnel pages only it is not available on website pages. The standard guidance applies: test one element at a time, and run each test until you have at least 200 to 300 unique visitors per variant before drawing conclusions.',
  },
  {
    q: 'How does the GoHighLevel AI Funnel Builder work?',
    a: "The AI Funnel Builder generates a complete multi-step funnel with copy, layout, and structure from a text prompt, typically in 2 to 4 minutes. It has two modes: Assist Mode, which guides you through structured questions about your business and offer before generating the funnel, and Build Mode, which accepts free-text prompts and supports live chat refinement. The generated output is approximately 60% done the structure and copy direction are solid, but you still need to swap stock images for branded photography, refine copy for your exact voice, adjust colours to your brand palette, and configure all backend connections including the form workflow trigger, custom domain, and tracking pixels.",
  },
  {
    q: 'Can I clone a GoHighLevel funnel across multiple client accounts?',
    a: 'Yes, through Snapshots. A Snapshot is a complete copy of a GHL setup including funnels, pipelines, workflows, and forms that can be deployed to a new sub-account in one click. Agencies build a working funnel once, include it in a Snapshot, and deploy the Snapshot to each new client rather than rebuilding from scratch. The funnel then requires client-specific customisation (logo, offer, copy, domain) after deployment.',
  },
];

export default function GoHighLevelFunnelBuilderPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'GoHighLevel Funnel Builder: Complete Feature Guide (2026)',
    description:
      'Guide to the GoHighLevel funnel builder: unlimited funnels, A/B testing, AI generation and native CRM integration, plus funnel types and limitations.',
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

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ghlscaleup.com/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.ghlscaleup.com/blog' },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'GoHighLevel Funnel Builder: Complete Feature Guide (2026)',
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
      <GoHighLevelFunnelBuilderClient />
    </>
  );
}