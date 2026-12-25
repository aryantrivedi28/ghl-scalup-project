// app/blog/what-happens-ghl-sub-account-agency-closes/page.tsx
import { Metadata } from 'next';
import WhatHappensGHLSubAccountAgencyClosesClient from './client';

const SLUG = 'what-happens-ghl-sub-account-agency-closes';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/ghl-sub-account-closure-og.jpg`;

export const metadata: Metadata = {
  title: 'What Happens to Your GHL Sub-Account If Agency Closes?',
  description:
    'Access lost immediately. Phone numbers deleted in 14 days. Data gone after 90 days. What to do right now to protect your data.',
  keywords:
    'what happens to GHL sub account if agency closes, GHL sub account locked agency went out of business, can I get my GHL data if agency closes, GHL sub account owner rights, remove agency access from GHL sub account, GHL sub account agency unresponsive, how to protect GHL sub account from agency closing',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'What Happens to Your GHL Sub-Account If Agency Closes?',
    description:
      'Lose access immediately. Contacts, workflows, funnels become inaccessible. Phone numbers delete after 14 days. 90 days before permanent deletion. Here is exactly what to do right now.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-05-28T00:00:00Z',
    modifiedTime: '2026-05-28T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'Sub-Account', 'GHL Agency', 'Data Protection', '2026'],
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'What Happens to Your GHL Sub-Account If Agency Closes?' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'What Happens to Your GHL Sub-Account If Your Agency Closes?',
    description:
      'Lose access immediately. Phone numbers delete after 14 days. 90 days before permanent deletion. Here is what to do right now.',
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
    q: 'What happens to my GHL sub-account if my agency cancels their subscription?',
    a: "When an agency cancels their GoHighLevel subscription, all sub-accounts under that agency immediately lose access to contacts, conversations, calendars, automations, and funnels. Phone numbers are deleted 14 days after cancellation. The data is not permanently deleted for 90 days, but you cannot access it during that period unless the agency reactivates their account. After 90 days, all data is permanently and irreversibly deleted. You cannot initiate a transfer yourself — this requires the agency's cooperation or GHL support intervention.",
  },
  {
    q: "Can I transfer my GHL sub-account to another agency without my current agency's permission?",
    a: "No. GoHighLevel's transfer and eject processes must be initiated by the agency that owns the account. As a sub-account user, you do not have the ability to initiate a transfer yourself. If your agency is unresponsive, your best option is to contact GHL support at help.gohighlevel.com with documentation showing you are the business owner inside the sub-account. GHL support may be able to assist, though there is no guarantee. This is a widely documented limitation in GHL's community.",
  },
  {
    q: 'How long do I have to recover my GHL data after an agency closes?',
    a: "You have 90 days from the date the agency cancels their subscription before your data is permanently deleted. However, you cannot access the data during those 90 days unless the agency reactivates their account. The 90-day window is a recovery window for the agency, not a grace period for you to export your data. Phone numbers are deleted sooner — 14 days after cancellation. If you have not already exported your contacts as a CSV before the cancellation, that export is no longer available.",
  },
  {
    q: "Can I remove my agency's access to my GHL sub-account data?",
    a: "No. By default, agency account owners have full visibility of all data inside every sub-account they manage. There is no setting available inside a sub-account that blocks or restricts agency-level access. The only way to fully remove an agency's access to your data is to move your data out of their account — either through an eject to your own agency account, a transfer to a different agency, or by rebuilding in a completely new GHL account. This is a frequently requested feature in GHL's Ideas forum but is not currently available.",
  },
  {
    q: 'My agency has closed and I cannot log into my GHL sub-account. What should I do?',
    a: "Contact GHL support immediately at help.gohighlevel.com. Open a support ticket explaining that your agency has cancelled their subscription, you are a sub-account owner, and you need emergency assistance accessing your business data. Provide your sub-account name, your business name, any contracts or invoices with the agency, and screenshots of your access before it was lost. GHL does not publicly guarantee recovery in these cases, but a documented support ticket is your best available path. If the agency has been cancelled for more than 90 days, the data is permanently deleted and recovery is not possible.",
  },
  {
    q: 'What is the difference between a GHL sub-account and my own GHL agency account?',
    a: "A GHL sub-account is a workspace that lives inside an agency's master account. The agency owns the subscription, controls billing, and has full visibility of everything inside your sub-account. You are a user, not an owner. A GHL agency account is one you own directly — you pay the $97 or $297 per month subscription, you control who has access, and no one above you in the hierarchy can see or remove your data. Moving from a sub-account to your own agency account is the way to gain full ownership and independence.",
  },
  {
    q: 'If I start my own GHL account, how much does it cost?',
    a: 'A GoHighLevel agency account starts at $97 per month for the Starter plan, which includes up to 3 sub-accounts and all core features for managing your own business. The Unlimited plan at $297 per month gives you unlimited sub-accounts, white-label branding, and Snapshot deployment — suitable if you plan to manage your own clients. If you are moving from a sub-account just to manage your own business, the $97 Starter plan is sufficient.',
  },
  {
    q: 'Can GHL Scale Up help me rebuild if I have lost my sub-account data?',
    a: 'Yes. GHL Scale Up helps businesses that have lost sub-account access get set up on their own independent GHL account quickly. If you were able to export your contacts as a CSV before losing access, we can import those into a new account and rebuild your pipelines, workflows, and automations from your documentation. If you lost everything, we can help you rebuild from scratch using your memory of how the system worked. Most fresh builds are live in 5 to 7 business days. Book a free call at ghlscaleup.com/book-a-call.',
  },
];

export default function WhatHappensGHLSubAccountAgencyClosesPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'What Happens to Your GHL Sub-Account If Agency Closes?',
    description:
      'If your GHL agency closes, you lose access to your sub-account immediately. Contacts, workflows, and funnels become inaccessible. Phone numbers delete after 14 days. You have 90 days before permanent deletion. Here is exactly what to do right now.',
    image: OG_IMAGE,
    datePublished: '2026-05-28',
    dateModified: '2026-05-28',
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
      { '@type': 'ListItem', position: 3, name: 'What Happens to Your GHL Sub-Account If Agency Closes?', item: CANONICAL },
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
      <WhatHappensGHLSubAccountAgencyClosesClient />
    </>
  );
}