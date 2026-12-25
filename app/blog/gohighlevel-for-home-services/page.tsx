import { Metadata } from 'next';
import Script from 'next/script';
import GoHighLevelForHomeServicesClient from './client';

export const metadata: Metadata = {
  title: 'GoHighLevel for HVAC, Plumbers and Roofers: 2026 Guide',
  description: 'How HVAC, plumbing and roofing businesses use GoHighLevel to stop losing missed calls: instant text-back, emergency routing and automated review requests.',
  keywords: 'GoHighLevel for HVAC, GoHighLevel for plumbers, GoHighLevel for roofers, GoHighLevel for home services 2026, GoHighLevel for contractors, GoHighLevel missed call text back contractors, GoHighLevel vs Jobber, GoHighLevel HVAC plumbing roofing snapshot',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'GoHighLevel for HVAC, Plumbers and Roofers: 2026 Guide',
    description: 'How HVAC, plumbing and roofing businesses use GoHighLevel to stop losing missed calls: instant text-back, emergency routing and automated review requests.',
    type: 'article',
    publishedTime: '2026-06-12T00:00:00Z',
    modifiedTime: '2026-06-12T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'HVAC', 'Plumbing', 'Roofing', 'Home Services', '2026'],
    images: [{ url: 'https://www.ghlscaleup.com/images/blog/ghl-for-home-services-og.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel for HVAC, Plumbers and Roofers: 2026 Guide',
    description: 'How HVAC, plumbing and roofing businesses use GoHighLevel to stop losing missed calls: instant text-back, emergency routing and automated review requests.',
    images: ['https://www.ghlscaleup.com/images/blog/ghl-for-home-services-og.jpg'],
  },
  alternates: {
    canonical: 'https://www.ghlscaleup.com/blog/gohighlevel-for-home-services',
  },
};

export default function GoHighLevelForHomeServicesPage() {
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
            "headline": "GoHighLevel for HVAC, Plumbers and Roofers: 2026 Guide",
            "description": "How HVAC, plumbing and roofing businesses use GoHighLevel to stop losing missed calls: instant text-back, emergency routing and automated review requests.",
            "image": "https://www.ghlscaleup.com/images/blog/ghl-for-home-services-og.jpg",
            "datePublished": "2026-06-12",
            "dateModified": "2026-06-12",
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
              "@id": "https://www.ghlscaleup.com/blog/gohighlevel-for-home-services"
            }
          })
        }}
      />
      <GoHighLevelForHomeServicesClient />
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
              { "@type": "ListItem", "position": 3, "name": "GoHighLevel for HVAC, Plumbers and Roofers: 2026 Guide", "item": "https://www.ghlscaleup.com/blog/gohighlevel-for-home-services" }
            ]
          }).replace(/</g, '\\u003c')
        }}
      />
      {/* FAQ Schema JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Is GoHighLevel good for HVAC, plumbing, and roofing businesses?",
                "acceptedAnswer": { "@type": "Answer", "text": "Yes, particularly for businesses losing leads to slow follow-up or missed calls. GoHighLevel automates missed call text-back, AI-qualified call answering with emergency routing, online booking, and review requests on job completion. Across multiple implementations, 30 to 45% of inbound calls are missed at home service businesses, especially during peak hours. GHL closes that specific gap. It does not replace job and field management software like ServiceTitan, Jobber, or Housecall Pro, which handle quoting, invoicing, and crew dispatching." }
              },
              {
                "@type": "Question",
                "name": "Does GoHighLevel replace Jobber or ServiceTitan?",
                "acceptedAnswer": { "@type": "Answer", "text": "No. GoHighLevel and field management tools like Jobber, ServiceTitan, and Housecall Pro are complements, not competitors. Field tools manage the work you have already won: on-site quoting, invoicing, job scheduling, and crew dispatching. GoHighLevel helps win more work and keep customers coming back through lead capture, instant follow-up, AI call answering, and review automation. A native Housecall Pro integration connects job-scheduled and job-completed events directly to GHL workflows; other field tools connect via Zapier or webhooks." }
              },
              {
                "@type": "Question",
                "name": "What is the first automation a home service business should set up in GoHighLevel?",
                "acceptedAnswer": { "@type": "Answer", "text": "Missed call text-back. When an inbound call goes unanswered, GHL fires an automatic SMS within seconds apologising for the missed call and offering a booking link. This is consistently the first automation deployed because of its direct, immediate revenue impact. It recovers leads that would otherwise call the next business on their list. The second priority is an automated review request that fires the moment a job is marked complete." }
              },
              {
                "@type": "Question",
                "name": "How does GoHighLevel handle emergency calls for plumbers and HVAC?",
                "acceptedAnswer": { "@type": "Answer", "text": "For plumbers, AI Voice Agent answers emergency calls 24/7, captures the caller's address and the nature of the emergency, and routes the call to whoever is on call without the caller ever reaching voicemail. For HVAC, emergency keyword routing detects phrases like 'no heat' or 'AC is out' and immediately transfers the call to an on-call technician's cell phone, while routine calls (maintenance scheduling, quotes) stay in the automated booking workflow." }
              },
              {
                "@type": "Question",
                "name": "How long does it take to set up GoHighLevel for a home service business?",
                "acceptedAnswer": { "@type": "Answer", "text": "A basic automation setup covering missed call text-back and a booking calendar usually takes 3 to 5 days. Advanced systems including AI call answering, emergency routing, and full review automation workflows typically take 7 to 14 days depending on business complexity and the number of service types offered. Pre-built trade-specific Snapshots can reduce this further, though customisation for branding and specific service offers is still required." }
              },
              {
                "@type": "Question",
                "name": "Is GoHighLevel worth it for a solo contractor or small trade business?",
                "acceptedAnswer": { "@type": "Answer", "text": "It can be, but the calculation is different than for larger operations. GoHighLevel is genuinely powerful for 1 to 5 person teams losing leads to slow follow-up, but it requires an honest time investment: roughly 2 to 3 hours per week for the first month to learn the platform and configure automations correctly. Solo contractors who cannot dedicate that time, or whose business is already full by referral with no lead generation needs, may find a simpler standalone tool more appropriate." }
              },
              {
                "@type": "Question",
                "name": "Can GHL Scale Up set up GoHighLevel for my home service business?",
                "acceptedAnswer": { "@type": "Answer", "text": "Yes. GHL Scale Up builds complete GoHighLevel systems for HVAC, plumbing, and roofing businesses: missed call text-back, AI Voice Agent with trade-specific call routing, booking calendar configuration, and automated review collection on job completion. Most starter setups are live in 5 to 7 business days. Book a free strategy call and we will map out the right system for your trade and service area." }
              }
            ]
          }).replace(/</g, '\\u003c')
        }}
      />
    </>
  );
}