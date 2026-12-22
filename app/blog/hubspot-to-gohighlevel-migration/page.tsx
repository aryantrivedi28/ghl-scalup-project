import { Metadata } from 'next';
import Script from 'next/script';
import HubSpotToGHLMigrationClient from './client';

export const metadata: Metadata = {
  title: 'How to Migrate from HubSpot to GoHighLevel: Step-by-Step Guide',
  description: 'Learn how to migrate from HubSpot to GoHighLevel, including data export, pipelines, custom fields, workflow rebuilds, parallel running, timelines, and common mistakes.',
  keywords: 'HubSpot to GoHighLevel migration, migrate from HubSpot to GoHighLevel, HubSpot to GHL migration guide, how to migrate HubSpot to GoHighLevel, HubSpot data export to GoHighLevel, GoHighLevel migration service',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'How to Migrate from HubSpot to GoHighLevel: Step-by-Step Guide',
    description: 'Learn how to migrate from HubSpot to GoHighLevel, including data export, pipelines, custom fields, workflow rebuilds, parallel running, timelines, and common mistakes.',
    type: 'article',
    publishedTime: '2026-05-22T00:00:00Z',
    modifiedTime: '2026-05-22T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'HubSpot', 'CRM Migration', 'GHL Migration', '2026'],
    images: [{ url: 'https://www.ghlscaleup.com/images/blog/hubspot-to-ghl-migration-og.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'How to Migrate from HubSpot to GoHighLevel: Step-by-Step Guide',
    description: 'Learn how to migrate from HubSpot to GoHighLevel, including data export, pipelines, custom fields, workflow rebuilds, parallel running, timelines, and common mistakes.',
    images: ['https://www.ghlscaleup.com/images/blog/hubspot-to-ghl-migration-og.jpg'],
  },
  alternates: {
    canonical: 'https://www.ghlscaleup.com/blog/hubspot-to-gohighlevel-migration',
  },
};

export default function HubSpotToGHLMigrationPage() {
  return (
    <>
      {/* Article Schema JSON-LD */}
      <Script
        id="article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "How to Migrate from HubSpot to GoHighLevel: Step-by-Step Guide",
            "description": "Learn how to migrate from HubSpot to GoHighLevel, including data export, pipelines, custom fields, workflow rebuilds, parallel running, timelines, and common mistakes.",
            "image": "https://www.ghlscaleup.com/images/blog/hubspot-to-ghl-migration-og.jpg",
            "datePublished": "2026-05-22",
            "dateModified": "2026-05-22",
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
              "@id": "https://www.ghlscaleup.com/blog/hubspot-to-gohighlevel-migration"
            }
          })
        }}
      />
      <HubSpotToGHLMigrationClient />      {/* Breadcrumb schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.ghlscaleup.com/" },
              { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.ghlscaleup.com/blog" },
              { "@type": "ListItem", "position": 3, "name": "How to Migrate from HubSpot to GoHighLevel: Step-by-Step Guide", "item": "https://www.ghlscaleup.com/blog/hubspot-to-gohighlevel-migration" }
            ]
          }).replace(/</g, '\\u003c')
        }}
      />

    </>
  );
}