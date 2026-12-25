// app/blog/kajabi-to-gohighlevel-migration/page.tsx
import { Metadata } from 'next';
import KajabiToGHLMigrationClient from './client';

const SLUG = 'kajabi-to-gohighlevel-migration';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/kajabi-to-ghl-migration-og.jpg`;

export const metadata: Metadata = {
  title: 'Kajabi to GoHighLevel Migration: What Transfers & Breaks',
  description:
    'What transfers from Kajabi to GoHighLevel and what must be rebuilt: contacts, courses, lessons, memberships, email sequences and automations.',
  keywords:
    'kajabi to gohighlevel migration, migrate kajabi to gohighlevel, kajabi course migration gohighlevel, kajabi to ghl migration guide, does gohighlevel have a kajabi importer, can kajabi courses be imported into gohighlevel, what happens to kajabi students when migrating',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'Kajabi to GoHighLevel Migration: What Transfers & Breaks',
    description:
      'What transfers from Kajabi to GoHighLevel and what must be rebuilt: contacts, courses, lessons, memberships, email sequences and automations.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-05-14T00:00:00Z',
    modifiedTime: '2026-05-14T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'Kajabi', 'Course Migration', 'Membership Migration', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Kajabi to GoHighLevel Migration: What Transfers & Breaks',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'Kajabi to GoHighLevel Migration: What Transfers & Breaks',
    description:
      'What transfers from Kajabi to GoHighLevel and what must be rebuilt: contacts, courses, lessons, memberships, email sequences and automations.',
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
    q: 'Can GoHighLevel import Kajabi course content automatically?',
    a: "Yes, for published lessons. GoHighLevel's Kajabi Course Importer brings over videos, images, and text content automatically. Quizzes, assignments, and assessments are not included and must be rebuilt manually, and unpublished lessons don't transfer at all.",
  },
  {
    q: 'Does GoHighLevel have a Kajabi email importer too?',
    a: "Yes — a separate tool imports individual email template designs by sending them to a generated address inside GHL's Email Marketing → Templates section. It imports the visual design only, not the automation logic (triggers, sequences, timing) behind it, which still needs to be rebuilt as a GHL workflow.",
  },
  {
    q: 'How long does a Kajabi to GoHighLevel migration take?',
    a: 'A simple migration with 1–2 courses and minimal quizzes takes 1–2 weeks. A standard migration with 3–5 courses and some assessments takes 3–5 weeks. A complex migration with 6+ courses, heavy assessments, and deep automation takes 5–8 weeks. Quiz/assignment rebuilding and automation logic drive the timeline more than the course content import itself.',
  },
  {
    q: 'What happens to my existing Kajabi students during the migration?',
    a: 'Students are invited to create a new login in the GHL member portal. We recommend keeping Kajabi active for 2–4 weeks after the GHL portal launches so students can transition at their own pace, and confirming active access before cancelling Kajabi.',
  },
  {
    q: 'Can GoHighLevel replace Kajabi for course creators?',
    a: "For course creators who also run coaching, service, or agency operations, yes — GoHighLevel's membership module now imports most course content automatically and adds native SMS, AI Voice Agent, booking, and CRM pipeline that Kajabi lacks. Kajabi remains the stronger choice for a pure course-first business where the polished student experience and community are the primary product.",
  },
];

export default function KajabiToGHLMigrationPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Kajabi to GoHighLevel Migration: What Transfers & Breaks',
    description:
      'What transfers from Kajabi to GoHighLevel and what must be rebuilt: contacts, courses, lessons, memberships, email sequences and automations.',
    image: [OG_IMAGE],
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
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Kajabi to GoHighLevel Migration: What Transfers & Breaks',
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
      <KajabiToGHLMigrationClient />
    </>
  );
}