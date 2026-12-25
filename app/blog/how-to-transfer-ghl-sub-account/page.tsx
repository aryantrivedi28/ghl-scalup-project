// app/blog/how-to-transfer-ghl-sub-account/page.tsx
import { Metadata } from 'next';
import HowToTransferGHLSubAccountClient from './client';

const SLUG = 'how-to-transfer-ghl-sub-account';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/how-to-transfer-ghl-sub-account-og.jpg`;
const TITLE = 'How to Transfer a GoHighLevel Sub-Account (2026 Guide)';
const DESCRIPTION =
  "How to transfer a GoHighLevel sub-account to another agency: what transfers, what doesn't, phone number handling and the Eject alternative, step by step.";
const CATEGORY = 'GHL Migration';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    'how to transfer gohighlevel sub-account, transfer ghl sub-account to another agency, gohighlevel sub-account transfer guide, move client from one ghl agency to another, ghl sub-account transfer relationship number, ghl eject sub-account to new agency, what transfers when ghl sub-account moved, ghl bulk sub-account transfer',
  authors: [{ name: 'GHL Scale Up Team' }],
  category: CATEGORY,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-07-19T00:00:00Z',
    modifiedTime: '2026-07-19T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['Sub-Account Transfer', 'GHL Migration', 'Agency Guide', '2026'],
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
    description: DESCRIPTION,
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
    q: 'How long does a GoHighLevel sub-account transfer take?',
    a: "Once initiated by the sending agency, the transfer request appears in the receiving agency's dashboard within minutes. Once accepted by the receiving agency, the sub-account moves to their dashboard almost immediately, with all contacts, workflows, funnels, and calendars intact. The end-to-end timeline typically takes hours from initiation to full completion — but the delay is usually the receiving agency's response time, not GHL's processing time. Bulk transfers of 1,000 sub-accounts have similar processing speed once accepted.",
  },
  {
    q: 'What happens to phone numbers when I transfer a GoHighLevel sub-account?',
    a: 'It depends on the phone infrastructure. If both the sending and receiving agencies are on LeadConnector (LC), all phone numbers transfer automatically with the sub-account and existing A2P 10DLC registrations remain valid — no re-registration is required. All future phone usage charges are billed to the receiving agency. If either agency is on Twilio instead of LC, phone numbers do NOT transfer through GoHighLevel — you must coordinate directly with Twilio and the previous account owner to port the numbers manually.',
  },
  {
    q: 'Do I lose my A2P 10DLC registration when transferring a sub-account?',
    a: "Not if both agencies are on LeadConnector. Confirmed from GHL's official documentation: sub-accounts do not need to re-register phone numbers that are already A2P registered when transferring between LC-based agencies. The brand and campaign registrations continue seamlessly, and SMS delivery is not interrupted. If either agency is on Twilio, the A2P registration situation must be handled through Twilio directly — HighLevel does not manage that path.",
  },
  {
    q: 'Does Stripe transfer when I move a GoHighLevel sub-account?',
    a: "No. Stripe (and other external payment gateway connections) are external auth connections, which are all disconnected during the transfer. The receiving agency must reconnect Stripe or the client's payment gateway after the transfer. Any active Stripe subscriptions must be CANCELLED before the transfer with the reason 'Transferring to another agency' — if left active, the transfer will error. This is the single most common transfer failure.",
  },
  {
    q: 'Can I transfer a white-label GoHighLevel sub-account?',
    a: "No. White-label sub-accounts operating under SaaS Mode cannot be transferred using the standard Transfer Sub-Account feature. SaaS Mode is auto-disabled before any transfer takes place, but the underlying restriction on white-label transfers remains. There are two workarounds: (1) disable SaaS Mode on the sub-account first (which changes the client's branding view), or (2) use the Eject to New Agency path instead, which converts the sub-account to its own standalone agency account.",
  },
  {
    q: 'What is the difference between Transfer and Eject in GoHighLevel?',
    a: "Transfer moves a sub-account to another EXISTING agency account (you need their Relationship Number, and they must accept the request). Eject converts the sub-account itself into a brand-new standalone agency account (you nominate a user, they receive a $97/month signup link via email, and once they sign up they become the agency owner of the newly independent account). Eject also generates a 40% affiliate commission to the sending agency on all future renewals from the ejected agency — confirmed from GHL's official Eject documentation.",
  },
  {
    q: 'How do I find my GoHighLevel agency Relationship Number?',
    a: "Log in to your agency dashboard. Click the question mark (?) help icon in the top-right area of the interface. The Relationship Number is displayed at the top of the help section. Copy this number and send it securely to the sending agency (via email or private channel — never on a public form). The Relationship Number is required for both single sub-account transfers and bulk transfers of up to 1,000 sub-accounts at a time.",
  },
];

export default function HowToTransferGHLSubAccountPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    description: DESCRIPTION,
    image: [OG_IMAGE],
    datePublished: '2026-07-19',
    dateModified: '2026-07-19',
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

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Transfer a GoHighLevel Sub-Account to Another Agency',
    description:
      'Step-by-step guide to transferring a GHL sub-account to another agency, including prerequisites, relationship number, transfer vs eject, and what transfers.',
    step: [
      { '@type': 'HowToStep', position: 1, name: 'Confirm eligibility', text: "Verify the sub-account is not white-label, your agency is not multi-location, and all active subscriptions are cancelled with reason 'Transferring to another agency.'" },
      { '@type': 'HowToStep', position: 2, name: 'Get the Relationship Number', text: 'Ask the receiving agency owner to send you their agency Relationship Number from the help icon in their dashboard.' },
      { '@type': 'HowToStep', position: 3, name: 'Navigate to the sub-account', text: 'Log in to Agency Level dashboard, go to Sub-Accounts, find the sub-account, click Manage Client.' },
      { '@type': 'HowToStep', position: 4, name: 'Initiate the transfer', text: 'Click Actions, select Transfer Sub-Account from the dropdown.' },
      { '@type': 'HowToStep', position: 5, name: 'Choose Transfer to Existing Agency', text: 'Select Transfer to an Existing Agency (not Eject to a New Agency).' },
      { '@type': 'HowToStep', position: 6, name: 'Enter the Relationship Number', text: "Input the Receiving Agency's Relationship Number. Double-check the number." },
      { '@type': 'HowToStep', position: 7, name: 'Review and confirm', text: 'Review transfer guidelines, check the confirmation box, enter your password, click Confirm.' },
      { '@type': 'HowToStep', position: 8, name: 'Wait for receiving agency to approve', text: 'The receiving agency must accept the transfer request in their dashboard before the sub-account moves.' },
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />
      <HowToTransferGHLSubAccountClient />
    </>
  );
}