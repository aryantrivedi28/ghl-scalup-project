import { Metadata } from 'next';
import GoHighLevelForAgenciesClient from './client';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'GoHighLevel for Agencies: Complete 2026 Guide',
  description: 'Sub-accounts, Snapshots, white-label, SaaS Mode, and the flat-rate pricing that replaces $8,900+/mo in separate tools.',
  keywords: 'gohighlevel for agencies, ghl agency, gohighlevel agency setup, gohighlevel for marketing agencies, gohighlevel sub-accounts for agencies, gohighlevel agency unlimited plan, gohighlevel saas agency',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'GoHighLevel for Agencies: Complete 2026 Guide (Setup, SaaS & Scaling)',
    description: 'GoHighLevel is the only all-in-one platform purpose-built for marketing agencies — unlimited clients, one dashboard, white-label branding, and SaaS resale built in.',
    type: 'article',
    publishedTime: '2026-05-20T00:00:00Z',
    modifiedTime: '2026-05-20T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'Agency Software', 'GHL Agency', 'SaaS Agency', '2026'],
    images: [{ url: 'https://www.ghlscaleup.com/images/blog/ghl-for-agencies-og.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel for Agencies: The Complete 2026 Guide',
    description: 'Unlimited clients, one dashboard, white-label branding, and SaaS resale built in.',
    images: ['https://www.ghlscaleup.com/images/blog/ghl-for-agencies-og.jpg'],
  },
  alternates: {
    canonical: 'https://www.ghlscaleup.com/blog/gohighlevel-for-agencies',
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

export default function GoHighLevelForAgenciesPage() {
  return (
    <>
      <Script
        id="article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "GoHighLevel for Agencies: The Complete 2026 Guide (Setup, SaaS & Scaling)",
            "description": "GoHighLevel is the only all-in-one platform purpose-built for marketing agencies — unlimited clients, one dashboard, white-label branding, and SaaS resale built in. This guide covers how agencies use GHL, which plan to choose, and how to scale correctly.",
            "image": "https://www.ghlscaleup.com/images/blog/ghl-for-agencies-og.jpg",
            "datePublished": "2026-05-20",
            "dateModified": "2026-05-20",
            "author": {
              "@type": "Organization",
              "name": "GHL Scale Up Team",
              "url": "https://www.ghlscaleup.com"
            },
            "publisher": {
              "@type": "Organization",
              "name": "GHL Scale Up",
              "logo": {
                "@type": "ImageObject",
                "url": "https://www.ghlscaleup.com/web-app-manifest-192x192.png"
              }
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://www.ghlscaleup.com/blog/gohighlevel-for-agencies"
            }
          })
        }}
      />
      <GoHighLevelForAgenciesClient />
      {/* Breadcrumb schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.ghlscaleup.com/" },
              { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.ghlscaleup.com/blog" },
              { "@type": "ListItem", "position": 3, "name": "GoHighLevel for Agencies: Complete 2026 Guide", "item": "https://www.ghlscaleup.com/blog/gohighlevel-for-agencies" }
            ]
          }).replace(/</g, '\\u003c')
        }}
      />
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Is GoHighLevel good for marketing agencies?",
                "acceptedAnswer": { "@type": "Answer", "text": "Yes GoHighLevel is specifically built for marketing agencies. Its sub-account model gives every client a fully isolated workspace managed from one agency dashboard. The Unlimited plan at $297/month includes unlimited client sub-accounts, white-label branding, and Snapshot deployment. No other platform in this price range offers this combination of multi-client management features. Agencies managing 3+ clients almost universally find the economics compelling." }
              },
              {
                "@type": "Question",
                "name": "How many clients can I manage on GoHighLevel?",
                "acceptedAnswer": { "@type": "Answer", "text": "On the Unlimited plan ($297/month) and Agency Pro ($497/month), there is no limit on the number of client sub-accounts you can create. Agencies run 50, 100, and 200+ client sub-accounts on a single Unlimited plan. The platform cost stays flat regardless of how many clients you add. Each sub-account is fully isolated with its own CRM, contacts, funnels, automations, and users." }
              },
              {
                "@type": "Question",
                "name": "What is the difference between GoHighLevel Unlimited and Agency Pro for agencies?",
                "acceptedAnswer": { "@type": "Answer", "text": "The Unlimited plan ($297/mo) gives you unlimited sub-accounts, white-label branding, Snapshots, and the full agency dashboard. You create sub-accounts manually and bill clients through your own system. Agency Pro ($497/mo) adds SaaS Mode automated Stripe billing, pricing tiers, self-service client sign-up, and a white-label mobile app add-on. Start on Unlimited; upgrade to Pro when you want clients to sign up and pay automatically." }
              },
              {
                "@type": "Question",
                "name": "What is a GoHighLevel sub-account?",
                "acceptedAnswer": { "@type": "Answer", "text": "A GoHighLevel sub-account is a fully isolated client workspace inside your agency's master account. Each sub-account has its own CRM, contacts, pipelines, funnels, automations, calendars, phone numbers, and users. Clients cannot see other clients' data. You can switch between all sub-accounts from one agency dashboard login. Creating a new sub-account takes under two minutes." }
              },
              {
                "@type": "Question",
                "name": "How do GoHighLevel Snapshots help agencies scale?",
                "acceptedAnswer": { "@type": "Answer", "text": "A Snapshot is a reusable template of a complete sub-account setup all workflows, funnels, pipelines, email templates, custom fields, and calendars packaged for one-click deployment. Instead of rebuilding each client system from scratch (8–40 hours), you attach your niche Snapshot when creating a new sub-account and customise the client-specific details in 20–60 minutes. Agencies with well-built Snapshots can onboard a new client in under an hour." }
              },
              {
                "@type": "Question",
                "name": "Can I white-label GoHighLevel for my agency clients?",
                "acceptedAnswer": { "@type": "Answer", "text": "Yes. On the Unlimited plan ($297/mo) and above, you can fully white-label GoHighLevel under your own brand. Clients log into your custom domain (e.g. app.youragency.com), see your logo and brand colours, and have no indication they are using GoHighLevel. On Agency Pro, you can also offer a white-label mobile app published under your agency name in the App Store." }
              },
              {
                "@type": "Question",
                "name": "How does GoHighLevel SaaS Mode work for agencies?",
                "acceptedAnswer": { "@type": "Answer", "text": "SaaS Mode, available on Agency Pro ($497/mo), lets you resell GoHighLevel under your own brand as a software subscription product. You configure pricing tiers, connect Stripe, and set up a self-service sign-up page. When a client pays, GoHighLevel automatically creates their sub-account, deploys your Snapshot, and sends them login credentials with zero manual work. You keep the difference between what clients pay you and what you pay GoHighLevel." }
              },
              {
                "@type": "Question",
                "name": "Is GoHighLevel better than HubSpot for agencies?",
                "acceptedAnswer": { "@type": "Answer", "text": "For most marketing agencies managing multiple client accounts, yes. GoHighLevel at $297/month gives you unlimited clients with white-label branding. HubSpot requires a separate account per client at $890/month per account, a 10-client agency setup costs $8,900+ per month. GoHighLevel also has native SMS, AI features, and SaaS resale capability that HubSpot does not offer at any tier. HubSpot wins for enterprise B2B companies with large in-house marketing teams." }
              }
            ]
          }).replace(/</g, '\\u003c')
        }}
      />
    </>
  );
}