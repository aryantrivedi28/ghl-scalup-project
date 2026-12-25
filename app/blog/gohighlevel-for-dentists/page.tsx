import { Metadata } from 'next';
import Script from 'next/script';
import GoHighLevelForDentistsClient from './client';

export const metadata: Metadata = {
  title: 'GoHighLevel for Dentists: 2026 Guide for Dental Practices',
  description: 'How dental practices use GoHighLevel to reduce no-shows, recover lapsed patients and automate Google review collection. A guide for dentists and DSOs.',
  keywords: 'GoHighLevel for dentists, GHL for dental practices, GoHighLevel dental marketing automation, dental CRM GoHighLevel 2026, GoHighLevel replace Weave dentist, GoHighLevel recall campaigns, GoHighLevel Google reviews dentist',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'GoHighLevel for Dentists: 2026 Guide for Dental Practices',
    description: 'How dental practices use GoHighLevel to reduce no-shows, recover lapsed patients and automate Google review collection. A guide for dentists and DSOs.',
    type: 'article',
    publishedTime: '2026-06-05T00:00:00Z',
    modifiedTime: '2026-06-05T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'Dentists', 'Dental CRM', 'Dental Marketing', '2026'],
    images: [{ url: 'https://www.ghlscaleup.com/images/blog/ghl-for-dentists-og.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel for Dentists: 2026 Guide for Dental Practices',
    description: 'How dental practices use GoHighLevel to reduce no-shows, recover lapsed patients and automate Google review collection. A guide for dentists and DSOs.',
    images: ['https://www.ghlscaleup.com/images/blog/ghl-for-dentists-og.jpg'],
  },
  alternates: {
    canonical: 'https://www.ghlscaleup.com/blog/gohighlevel-for-dentists',
  },
};

export default function GoHighLevelForDentistsPage() {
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
            "headline": "GoHighLevel for Dentists: 2026 Guide for Dental Practices",
            "description": "How dental practices use GoHighLevel to reduce no-shows, recover lapsed patients and automate Google review collection. A guide for dentists and DSOs.",
            "image": "https://www.ghlscaleup.com/images/blog/ghl-for-dentists-og.jpg",
            "datePublished": "2026-06-05",
            "dateModified": "2026-06-05",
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
              "@id": "https://www.ghlscaleup.com/blog/gohighlevel-for-dentists"
            }
          })
        }}
      />
      <GoHighLevelForDentistsClient />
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
              { "@type": "ListItem", "position": 3, "name": "GoHighLevel for Dentists: 2026 Guide for Dental Practices", "item": "https://www.ghlscaleup.com/blog/gohighlevel-for-dentists" }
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
                "name": "Is GoHighLevel good for dental practices?",
                "acceptedAnswer": { "@type": "Answer", "text": "Yes, particularly for dental practices running paid patient acquisition, dealing with high no-show rates, or wanting to systematically build Google reviews. GoHighLevel automates the marketing layer of a dental practice: new patient inquiry follow-up within 60 seconds, 3-step appointment reminder sequences that reduce no-shows by 30 to 40%, 6-month recall campaigns, and post-visit Google review requests. It does not replace clinical practice management software like Dentrix or Eaglesoft. It runs alongside it as the patient growth and communication layer." }
              },
              {
                "@type": "Question",
                "name": "Does GoHighLevel replace Dentrix or Eaglesoft?",
                "acceptedAnswer": { "@type": "Answer", "text": "No. Dentrix, Eaglesoft, Curve Dental, and Open Dental handle clinical records, insurance billing, treatment planning, and appointment scheduling within the clinical system. GoHighLevel handles the marketing layer: new patient inquiry capture, missed call text-back, appointment reminders via SMS and email, recall campaigns for lapsed patients, and Google review requests. The two systems run alongside each other. Patient contact data (name, email, phone, last visit date) is typically imported from the practice management system into GHL via CSV export." }
              },
              {
                "@type": "Question",
                "name": "Is GoHighLevel HIPAA compliant for dental practices?",
                "acceptedAnswer": { "@type": "Answer", "text": "Not by default. GoHighLevel offers a HIPAA-compliant add-on at an additional $297/month that includes a Business Associate Agreement, encrypted data handling, and audit logging. Most dental practices use GHL only for pre-clinical marketing communications (new patient inquiries, appointment reminders, and review requests) which does not involve storing Protected Health Information. In this configuration, HIPAA exposure is typically low. However, always consult your compliance officer before using any third-party platform in a healthcare setting." }
              },
              {
                "@type": "Question",
                "name": "Can GoHighLevel replace Weave or Podium for dental practices?",
                "acceptedAnswer": { "@type": "Answer", "text": "For most of the functionality dentists use Weave and Podium for, yes. Weave ($400 to $600/mo) and Podium ($299 to $499/mo) primarily handle patient SMS communication, missed call text-back, appointment reminders, and Google review requests. GoHighLevel covers all of these at $97/month. The trade-off: Weave integrates more deeply with some dental practice management systems natively, which GHL does not do out of the box. The contact data bridge between GHL and Dentrix or Eaglesoft is currently a CSV import process rather than a live integration." }
              },
              {
                "@type": "Question",
                "name": "How does GoHighLevel help dental practices get more Google reviews?",
                "acceptedAnswer": { "@type": "Answer", "text": "Two hours after an appointment is marked complete in GoHighLevel, an automated SMS sends to the patient with a direct link to the practice's Google review page. A busy practice doing 20 appointments per day can generate 200 to 400 new Google reviews per year from this single workflow with no manual action from the front desk. A dental practice going from 60 to 200 Google reviews typically sees a 15 to 25% increase in new patient calls from Google Maps for the same ad spend." }
              },
              {
                "@type": "Question",
                "name": "How do dental recall campaigns work in GoHighLevel?",
                "acceptedAnswer": { "@type": "Answer", "text": "A recall campaign in GHL uses the patient's last visit date (imported from your practice management system) to trigger a reminder sequence when the patient is approaching their 6-month or annual checkup window. At 5.5 months, GHL sends an SMS: 'It's almost time for your check-up book your preferred time here.' If the patient does not book within 7 days, a follow-up sends. This sequence typically converts 15 to 25% of contacted patients into booked appointments. For lapsed patients (18+ months without a visit), a reactivation campaign with a returning patient offer converts a portion of dormant contacts into revenue." }
              },
              {
                "@type": "Question",
                "name": "Can GHL Scale Up set up GoHighLevel for my dental practice?",
                "acceptedAnswer": { "@type": "Answer", "text": "Yes. GHL Scale Up builds complete GoHighLevel systems for dental practices and dental marketing agencies: patient CRM pipeline, missed call text-back, appointment reminder sequences, 6-month recall campaigns, Google review automation, and new patient acquisition funnel. Most single-location dental setups are live in 5 to 7 business days. Book a free strategy call and we will walk through the right configuration for your practice size and patient acquisition model." }
              }
            ]
          }).replace(/</g, '\\u003c')
        }}
      />
    </>
  );
}