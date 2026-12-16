import type { Metadata } from 'next';
import CaseStudyContent from './CaseStudyContent';

export const metadata: Metadata = {
  title: 'GoHighLevel Training Case Study: Major Marketing | GHL Scale Up',
  description:
    'Discover how GHL Scale Up trained Major Marketing through a comprehensive GoHighLevel agency programme covering CRM, workflows, AI, websites, compliance and SEO.',
  alternates: {
    canonical: 'https://www.ghlscaleup.com/case-studies/gohighlevel-team-training',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'article',
    siteName: 'GHL Scale Up',
    title: 'From GoHighLevel Beginners to a Trained Agency Team | GHL Scale Up',
    description:
      'How GHL Scale Up trained the Major Marketing team across Canada, Pakistan and India with a structured GoHighLevel Agency Mastery programme.',
    url: 'https://www.ghlscaleup.com/case-studies/gohighlevel-team-training',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'From GoHighLevel Beginners to a Trained Agency Team',
    description:
      'A GoHighLevel Agency Mastery training case study: CRM, workflows, AI, websites, compliance and SEO.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'From GoHighLevel Beginners to a Trained Agency Team',
      description:
        'How GHL Scale Up trained the Major Marketing team through a structured GoHighLevel Agency Mastery programme covering CRM, automation, AI, website development, compliance and SEO.',
      datePublished: '2026-12-16',
      dateModified: '2026-12-16',
      inLanguage: 'en',
      mainEntityOfPage:
        'https://www.ghlscaleup.com/case-studies/gohighlevel-team-training',
      author: {
        '@type': 'Organization',
        name: 'GHL Scale Up',
        url: 'https://www.ghlscaleup.com/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'GHL Scale Up',
        url: 'https://www.ghlscaleup.com/',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.ghlscaleup.com/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Case Studies',
          item: 'https://www.ghlscaleup.com/case-studies',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'GoHighLevel Training Case Study: Major Marketing',
          item: 'https://www.ghlscaleup.com/case-studies/gohighlevel-team-training',
        },
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CaseStudyContent />
    </>
  );
}