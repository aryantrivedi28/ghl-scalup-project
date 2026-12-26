// app/blog/best-crm-to-migrate-to-gohighlevel/page.tsx
import { Metadata } from 'next';
import BestCRMToMigrateToGHLClient from './client';

const SLUG = 'best-crm-to-migrate-to-gohighlevel';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/best-crm-to-migrate-og.jpg`;

export const metadata: Metadata = {
  title: 'Easiest CRM to Migrate to GoHighLevel: 8 Platforms Ranked',
  description:
    'Which platform is easiest to migrate to GoHighLevel? Eight platforms ranked by migration difficulty, what transfers, what breaks and realistic timelines.',
  keywords:
    'easiest platform to migrate to gohighlevel, gohighlevel migration difficulty comparison, which platform is hardest to migrate to ghl, gohighlevel migration complexity by platform, hubspot vs activecampaign vs clickfunnels migration, kajabi gohighlevel migration difficulty, salesforce to gohighlevel migration difficulty, mailchimp to gohighlevel migration',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'Easiest CRM to Migrate to GoHighLevel: 8 Platforms Ranked',
    description:
      'Which platform is easiest to migrate to GoHighLevel? Eight platforms ranked by migration difficulty, what transfers, what breaks and realistic timelines.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-05-14T00:00:00Z',
    modifiedTime: '2026-05-14T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'CRM Migration', 'GHL Migration', 'Migration Difficulty', '2026'],
    images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'Easiest CRM to Migrate to GoHighLevel: 8 Platforms Ranked',
    description:
      'Which platform is easiest to migrate to GoHighLevel? Eight platforms ranked by migration difficulty, what transfers, what breaks and realistic timelines.',
    images: [OG_IMAGE],
  },
  alternates: {
    canonical: CANONICAL,
  },
};

export default function BestCRMToMigrateToGHLPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Which Platform Is Easiest to Migrate to GoHighLevel? 8 Platforms Ranked by Difficulty',
    description:
      'This is a migration-difficulty comparison, not a "best CRM" ranking — several platforms compared here (ClickFunnels, Kajabi, Mailchimp) are not CRMs at all. What they have in common is that GHL Scale Up has a dedicated migration guide for each, and this page exists to help you figure out which one to read first based on how hard your specific move will actually be.',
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

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is the easiest platform to migrate to GoHighLevel from?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Mailchimp, due to its simple, primarily email-centric data model. Among platforms with more CRM/automation depth, ClickFunnels and ActiveCampaign are tied for easiest.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the hardest platform to migrate to GoHighLevel from?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Salesforce, because its multi-object data model (leads, contacts, accounts, opportunities, custom objects) doesn't map directly onto GoHighLevel's contact-centric structure — this is true of Salesforce migrations generally, not specific to GoHighLevel.",
        },
      },
      {
        '@type': 'Question',
        name: 'Does GoHighLevel have a Kajabi course importer?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. It automatically imports video, image, and text content for published Kajabi lessons. Quizzes, assignments, and assessments are not included and require manual recreation.',
        },
      },
      {
        '@type': 'Question',
        name: "Does migration difficulty mean GoHighLevel isn't a good fit for that platform's users?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No. Difficulty measures manual rebuild effort, not whether GoHighLevel suits your business. Salesforce ranks hardest because of its data model, not because GoHighLevel is a worse fit for Salesforce users — many still find GHL the right platform once they need the operational breadth Salesforce does not provide.',
        },
      },
      {
        '@type': 'Question',
        name: "How long does each platform's migration typically take?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Simple migrations range from 1–4 weeks across all 8 platforms. Salesforce and HubSpot typically run longest at standard-to-complex scale (up to 8–12 weeks for Salesforce) due to data model complexity and account age respectively. Automation count is the biggest driver of timeline within any single platform.',
        },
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
        name: 'Easiest CRM to Migrate to GoHighLevel: 8 Platforms Ranked',
        item: CANONICAL,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />
      <BestCRMToMigrateToGHLClient />
    </>
  );
}