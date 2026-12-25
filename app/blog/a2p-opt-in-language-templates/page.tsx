// app/blog/a2p-opt-in-language-templates/page.tsx
import { Metadata } from 'next';
import A2POptInLanguageTemplatesClient from './client';

const SLUG = 'a2p-opt-in-language-templates';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/a2p-opt-in-language-templates-og.jpg`;

export const metadata: Metadata = {
  title: 'A2P Opt-In Language for GoHighLevel: Rules & Examples',
  description:
    'What A2P opt in language needs to say in GoHighLevel: consent checkboxes, marketing vs non-marketing wording, policies, proof and common rejection causes.',
  keywords:
    'A2P opt in language, A2P opt in language GoHighLevel, GoHighLevel SMS consent, A2P consent checkbox, A2P opt in requirements, GoHighLevel A2P compliance, A2P SMS consent language, A2P marketing consent, A2P non-marketing consent, A2P registration GoHighLevel',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'A2P Opt-In Language for GoHighLevel: Rules & Examples',
    description:
      'What A2P opt in language needs to say in GoHighLevel: consent checkboxes, marketing vs non-marketing wording, policies, proof and common rejection causes.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-07-05T00:00:00Z',
    modifiedTime: '2026-09-01T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: [
      'A2P 10DLC',
      'GoHighLevel',
      'Opt In Language',
      'SMS Compliance',
      'A2P Registration',
    ],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'A2P Opt-In Language for GoHighLevel: Rules & Examples',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'A2P Opt-In Language for GoHighLevel: Rules & Examples',
    description:
      'A practical guide to A2P opt in language, consent checkboxes, marketing and non-marketing SMS consent, policies, proof and common rejection causes.',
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
    q: 'Do I need a checkbox for A2P consent?',
    a: "For web opt in, HighLevel's guidance expects separate, unchecked and optional consent checkboxes. Keyword, paper and other methods need a clear call to action with the same disclosures.",
  },
  {
    q: 'Can I pre check the box or require consent?',
    a: 'No. HighLevel says checkboxes cannot be pre selected and consent cannot be required to submit the form, even if the phone number is required.',
  },
  {
    q: 'Do I need separate marketing and non marketing consent?',
    a: 'Yes when you send both. Contacts must be able to opt into one, both or neither.',
  },
  {
    q: 'Is entering a phone number enough?',
    a: 'No. HighLevel states that collecting a phone number does not by itself establish consent to receive SMS.',
  },
  {
    q: 'Can I use verbal consent, a paper form or a QR code?',
    a: 'HighLevel lists these as consent methods you can register through Manual Setup. Each still needs the disclosures and accessible proof of what the contact saw or heard.',
  },
  {
    q: 'What if my opt in form is behind a login?',
    a: 'Reviewers cannot sign in. Provide accessible proof, such as a screenshot uploaded to HighLevel Media Storage with a shareable link.',
  },
  {
    q: 'Does my Privacy Policy need SMS language?',
    a: 'Yes. HighLevel specifies a mobile data non sharing statement and says the policy should not mention lead selling or affiliation.',
  },
  {
    q: 'Can I text existing customers once my Campaign is approved?',
    a: 'Only those who gave valid consent for that type of message. Registration is separate from consent.',
  },
  {
    q: 'What if I change my consent wording after approval?',
    a: 'HighLevel says your Campaign details, consent flow and live messaging should stay aligned. I found no documented rule for post approval changes, so if your wording or flow changes materially, contact HighLevel Support before relying on the existing approval.',
  },
  {
    q: 'How do agencies handle this for clients?',
    a: 'Each client business needs its own consent flow and evidence. See A2P registration for GoHighLevel agencies.',
  },
];

export default function A2POptInLanguageTemplatesPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline:
      'A2P Opt In Language for GoHighLevel: Requirements and Examples',
    description:
      'What A2P opt in language needs to say in GoHighLevel: consent checkboxes, marketing vs non-marketing wording, policies, proof and common rejection causes.',
    image: OG_IMAGE,
    datePublished: '2026-07-05',
    dateModified: '2026-09-01',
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
      { '@type': 'ListItem', position: 3, name: 'A2P Opt In Language for GoHighLevel: Requirements and Examples', item: CANONICAL },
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
      <A2POptInLanguageTemplatesClient />
    </>
  );
}