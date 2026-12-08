import { Metadata } from 'next';
import Script from 'next/script';
import FacebookLeadAdsClient from './client';

const SLUG = 'facebook-lead-ads-not-showing-in-gohighlevel';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/${SLUG}-og.jpg`;

export const metadata: Metadata = {
  title: 'Facebook Lead Ads Not Showing in GoHighLevel? Trace a Test Lead',
  description:
    "Facebook leads missing in GoHighLevel? Send a test lead with Meta's Lead Ads Testing Tool and trace it through Lead Access, mapping, contacts and workflows.",
  keywords:
    'facebook leads not showing in gohighlevel, facebook lead ads testing tool, meta lead ads testing tool, lead ads testing tool, how to test facebook lead ads, gohighlevel facebook integration, how to connect facebook lead form to gohighlevel, facebook lead ads not working, facebook lead ads crm integration, facebook leads not syncing, gohighlevel troubleshooting',
  authors: [{ name: 'Radhika Agrawal' }],
  openGraph: {
    title: 'Facebook Lead Ads Not Showing in GoHighLevel? Trace a Test Lead',
    description:
      "Facebook leads missing in GoHighLevel? Send a test lead with Meta's Lead Ads Testing Tool and trace it through Lead Access, mapping, contacts and workflows.",
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-12-08T00:00:00Z',
    modifiedTime: '2026-12-08T00:00:00Z',
    authors: ['Radhika Agrawal'],
    tags: ['GoHighLevel', 'Facebook Lead Ads', 'Troubleshooting', 'Integration', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Flow diagram tracing a Facebook lead ads test lead from Meta through LeadConnector to a GoHighLevel contact and workflow',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'Facebook Lead Ads Not Showing in GoHighLevel? Trace a Test Lead',
    description:
      "Facebook leads missing in GoHighLevel? Send a test lead with Meta's Lead Ads Testing Tool and trace it through Lead Access, mapping, contacts and workflows.",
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
    q: 'Why are my Facebook leads not showing in GoHighLevel?',
    a: "The most common causes are LeadConnector missing from Meta's Lead Access, an expired Facebook connection, a form that is not enabled or mapped in GoHighLevel, the Page being connected to a different sub-account, or duplicate contact settings updating an existing contact. Sending one test lead and checking each stage shows which one applies.",
  },
  {
    q: 'How do I send a test lead from Facebook to GoHighLevel?',
    a: "Open Meta's Lead Ads Testing Tool, select your Page and the exact form used in your ad, delete any earlier test lead, then use Preview Form to submit an email and phone that are not already in your sub-account. Click Track Status until it shows success, then search for the contact in GoHighLevel.",
  },
  {
    q: 'Why can I only create one test lead per form?',
    a: 'Meta allows one test lead per form. To create another, delete the existing test lead in the testing tool first. Only the person who created the test lead can delete it.',
  },
  {
    q: 'Does a Facebook test lead trigger my GoHighLevel workflow?',
    a: 'HighLevel does not document this either way. A test lead is a real lead submission on that form, so a published workflow whose Page Is and Form Is filters match would be expected to enrol it, but you should confirm this in your own account. If the contact arrives but the workflow does not run, check the trigger filters and workflow status first.',
  },
  {
    q: 'How do I give LeadConnector access to my Facebook leads?',
    a: 'In Meta Business settings, go to Integrations > Leads Access, select the Page, click Assign CRMs, select LeadConnector and click Assign. If you cannot see these options, ask an admin of the business portfolio to make the change.',
  },
  {
    q: 'Why did my Facebook leads suddenly stop syncing?',
    a: 'Sudden stops are usually caused by an expired connection. HighLevel lists password changes, token expiry, the app being de-authorised, logging out of Facebook and Page permission changes as common causes. Check for the "Facebook connection has expired" email, then reconnect Facebook in the sub-account and resolve any Troubleshoot warnings.',
  },
  {
    q: 'Can I recover Facebook leads that never synced?',
    a: 'Often, yes. After fixing the cause, use Sync Leads under Troubleshoot on the Facebook integration card and choose a time range. It syncs all mapped forms across all connected Pages in that sub-account. HighLevel does not guarantee every lead can be recovered, so check the results afterwards.',
  },
  {
    q: 'Should I use Zapier instead of the native GoHighLevel integration?',
    a: 'For most accounts, the native integration is simpler because it has fewer moving parts. HighLevel mentions Zapier or Pabbly as alternatives, which can help in unusual setups, but they add another app that needs its own lead access and can fail independently. If you do use Zapier, our guide to connecting Zapier to GoHighLevel explains the setup.',
  },
];

export default function FacebookLeadAdsPage() {
  return (
    <>
      <Script
        id="blogposting-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: 'Facebook Lead Ads Not Showing in GoHighLevel? How to Trace a Test Lead',
            description:
              "Facebook leads missing in GoHighLevel? Send a test lead with Meta's Lead Ads Testing Tool and trace it through Lead Access, mapping, contacts and workflows.",
            image: OG_IMAGE,
            datePublished: '2026-12-08',
            dateModified: '2026-12-08',
            author: {
              '@type': 'Person',
              name: 'Radhika Agrawal',
              jobTitle: 'VP Growth and Marketing',
              worksFor: {
                '@type': 'Organization',
                name: 'GHL Scale Up',
                url: 'https://www.ghlscaleup.com',
              },
            },
            publisher: {
              '@type': 'Organization',
              name: 'GHL Scale Up',
              logo: {
                '@type': 'ImageObject',
                url: 'https://www.ghlscaleup.com/web-app-manifest-192x192.png',
              },
            },
            articleSection: 'Troubleshooting',
            keywords: [
              'facebook leads not showing in gohighlevel',
              'facebook lead ads testing tool',
              'meta lead ads testing tool',
              'how to test facebook lead ads',
              'gohighlevel facebook integration',
              'facebook lead ads crm integration',
              'facebook leads not syncing',
            ],
            mainEntityOfPage: { '@type': 'WebPage', '@id': CANONICAL },
          }),
        }}
      />

      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ghlscaleup.com/' },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.ghlscaleup.com/blog' },
              { '@type': 'ListItem', position: 3, name: 'Facebook Lead Ads Not Showing in GoHighLevel', item: CANONICAL },
            ],
          }),
        }}
      />

      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQS.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }),
        }}
      />

      <FacebookLeadAdsClient />
    </>
  );
}