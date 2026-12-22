import { Metadata } from 'next';
import GHLWhiteLabelSaaSClient from './client';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'White Label SaaS: How It Works, Costs & Best Platforms',
  description: 'White label SaaS lets you resell software under your own brand. Learn how it works, revenue models, real costs, and how to pick the best platform in 2026.',
  keywords: 'gohighlevel saas mode, ghl white label saas, how to set up gohighlevel saas mode, gohighlevel saas mode pricing, gohighlevel saas configurator, how to sell gohighlevel as saas, gohighlevel reseller',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'GoHighLevel White Label SaaS: How SaaS Mode Works & Full Setup Guide (2026)',
    description: 'Resell GHL as your own software automated Stripe billing, self-service sign-up, and up to 20 pricing tiers. Full setup guide for Agency Pro.',
    type: 'article',
    publishedTime: '2026-05-21T00:00:00Z',
    modifiedTime: '2026-05-21T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'SaaS Mode', 'White Label SaaS', 'GHL Agency Pro', '2026'],
    images: [{ url: 'https://www.ghlscaleup.com/images/blog/ghl-white-label-saas-og.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel White Label SaaS: How SaaS Mode Works & Full Setup Guide',
    description: 'Automated Stripe billing, self-service sign-up, and up to 20 pricing tiers.',
    images: ['https://www.ghlscaleup.com/images/blog/ghl-white-label-saas-og.jpg'],
  },
  alternates: {
    canonical: 'https://www.ghlscaleup.com/blog/ghl-white-label-saas-guide',
  },
};

export default function GHLWhiteLabelSaaSPage() {
  return (
    <>
    <Script
  id="article-schema"
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "GoHighLevel White Label SaaS: How SaaS Mode Works & Full Setup Guide (2026)",
      "description": "GoHighLevel white label SaaS (SaaS Mode) lets you resell GHL as your own software — automated Stripe billing, self-service sign-up, and up to 20 pricing tiers. Full setup guide for Agency Pro.",
      "image": "https://www.ghlscaleup.com/images/blog/ghl-white-label-saas-og.jpg",
      "datePublished": "2026-05-21",
      "dateModified": "2026-05-21",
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
        "@id": "https://www.ghlscaleup.com/blog/ghl-white-label-saas-guide"
      }
    })
  }}
/>
      <GHLWhiteLabelSaaSClient />;      {/* Breadcrumb schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.ghlscaleup.com/" },
              { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.ghlscaleup.com/blog" },
              { "@type": "ListItem", "position": 3, "name": "White Label SaaS: How It Works, Costs & Best Platforms", "item": "https://www.ghlscaleup.com/blog/ghl-white-label-saas-guide" }
            ]
          }).replace(/</g, '\\u003c')
        }}
      />

    </>
  );
}