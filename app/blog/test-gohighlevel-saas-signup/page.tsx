import { Metadata } from 'next';
import Script from 'next/script';
import TestGHLSaaSSignupClient from './client';

const SLUG = 'test-gohighlevel-saas-signup';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/${SLUG}-og.jpg`;

export const metadata: Metadata = {
  title: 'How to Test a GoHighLevel SaaS Signup, Snapshot and Access',
  description:
    'Test a GoHighLevel SaaS signup end to end: check payment, sub-account, snapshot, login and permissions separately before real customers buy. Checklist inside.',
  keywords:
    'gohighlevel saas signup, gohighlevel saas snapshot, gohighlevel saas onboarding, ghl saas onboarding, gohighlevel saas mode, ghl saas mode, gohighlevel sub account, gohighlevel sub account setup, ghl sub account creation, gohighlevel user permissions, gohighlevel client access, gohighlevel welcome email, gohighlevel snapshot checklist, ghl saas launch checklist',
  authors: [{ name: 'Radhika Agrawal' }],
  openGraph: {
    title: 'Payment Went Through. Did Your SaaS Customer Get a Working Account?',
    description:
      'Eight checks that show whether a new GoHighLevel SaaS customer got the right account, snapshot, login and permissions, plus a go or no-go checklist.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-12-25T00:00:00Z',
    modifiedTime: '2026-12-25T00:00:00Z',
    authors: ['Radhika Agrawal'],
    tags: ['GoHighLevel', 'SaaS Mode', 'Signup', 'Snapshot', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Eight-step SaaS signup journey from payment to onboarding',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'Payment Went Through. Did Your SaaS Customer Get a Working Account?',
    description:
      'Eight checks that show whether a new GoHighLevel SaaS customer got the right account, snapshot, login and permissions, plus a go or no-go checklist.',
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
    q: 'Does Stripe test mode create a GoHighLevel sub-account?',
    a: 'No. HighLevel says test-mode purchases do not create sub-accounts. Use test mode to check the form, price, trial and declined cards, then confirm provisioning on a genuine order.',
  },
  {
    q: 'Why did payment succeed without a GoHighLevel account being created?',
    a: 'Payment and provisioning are separate steps. Documented causes include a test-mode order, mismatched Stripe accounts on V1, a product not set as an Agency Plan, an email that already has an account and a payment that has not cleared. Search for an existing account before you charge the customer again.',
  },
  {
    q: 'Why are workflows missing after a SaaS signup?',
    a: 'The snapshot may not have been refreshed after the workflows were added, the load may be unfinished, or the workflows may never have been included. Check the version and load details, then compare the account with your expected list. Look for draft workflows before you call one missing.',
  },
  {
    q: 'What should I do if a customer used the wrong email address?',
    a: "Confirm the customer's identity against the order, then correct the email on the user record and have them sign in again. Do not start a second signup. It may create a duplicate account, or none.",
  },
  {
    q: 'Do snapshot updates automatically reach existing customers?',
    a: 'No. Refreshing a snapshot updates the snapshot itself. Existing sub-accounts change only when you push the update to them, and you choose which accounts and assets receive it.',
  },
  {
    q: 'How often should an agency retest its SaaS signup process?',
    a: 'Retest after any change to the plan, payment setup, snapshot, order form, email, login domain or security settings. A scheduled check is also sensible if you rarely change anything, because HighLevel updates its product often.',
  },
];

export default function TestGHLSaaSSignupPage() {
  return (
    <>
      <Script
        id="schema-graph"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebSite',
                '@id': 'https://www.ghlscaleup.com/#website',
                url: 'https://www.ghlscaleup.com/',
                name: 'GHL Scale Up',
                publisher: { '@id': 'https://www.ghlscaleup.com/#organization' },
              },
              {
                '@type': 'Organization',
                '@id': 'https://www.ghlscaleup.com/#organization',
                name: 'GHL Scale Up',
                url: 'https://www.ghlscaleup.com/',
                logo: {
                  '@type': 'ImageObject',
                  url: 'https://www.ghlscaleup.com/web-app-manifest-192x192.png',
                },
              },
              {
                '@type': 'BlogPosting',
                headline:
                  'How to Test That a New GoHighLevel SaaS Signup Gets the Correct Snapshot and Account Access',
                description:
                  'Test a GoHighLevel SaaS signup end to end: check payment, sub-account, snapshot, login and permissions separately before real customers buy. Checklist inside.',
                mainEntityOfPage: CANONICAL,
                url: CANONICAL,
                image: OG_IMAGE,
                datePublished: '2026-12-25',
                dateModified: '2026-12-25',
                author: {
                  '@type': 'Person',
                  name: 'Radhika Agrawal',
                  jobTitle: 'VP Growth and Marketing',
                  worksFor: {
                    '@type': 'Organization',
                    name: 'GHL Scale Up',
                    url: 'https://www.ghlscaleup.com/',
                  },
                },
                publisher: { '@id': 'https://www.ghlscaleup.com/#organization' },
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ghlscaleup.com/' },
                  { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.ghlscaleup.com/blog' },
                  { '@type': 'ListItem', position: 3, name: 'Test a GoHighLevel SaaS Signup', item: CANONICAL },
                ],
              },
              {
                '@type': 'FAQPage',
                mainEntity: FAQS.map((f) => ({
                  '@type': 'Question',
                  name: f.q,
                  acceptedAnswer: { '@type': 'Answer', text: f.a },
                })),
              },
            ],
          }),
        }}
      />

      <TestGHLSaaSSignupClient />
    </>
  );
}