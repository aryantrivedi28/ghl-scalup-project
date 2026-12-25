import { Metadata } from 'next';
import Script from 'next/script';
import GoHighLevelForNonprofitsClient from './client';

export const metadata: Metadata = {
  title: 'GoHighLevel for Nonprofits: Donors and Fundraising (2026)',
  description: 'How nonprofits use GoHighLevel to manage donors, automate fundraising campaigns, coordinate volunteers and send tax receipts. A complete nonprofit guide.',
  keywords: 'gohighlevel for nonprofits, ghl for nonprofits, gohighlevel donor management, gohighlevel fundraising automation, crm for nonprofits gohighlevel, does gohighlevel work for nonprofits, gohighlevel volunteer management, gohighlevel recurring donations',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'GoHighLevel for Nonprofits: Donors and Fundraising (2026)',
    description: 'How nonprofits use GoHighLevel to manage donors, automate fundraising campaigns, coordinate volunteers and send tax receipts. A complete nonprofit guide.',
    type: 'article',
    publishedTime: '2026-07-02T00:00:00Z',
    modifiedTime: '2026-07-02T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'Nonprofits', 'Donor Management', 'Fundraising', '2026'],
    images: [{ url: 'https://www.ghlscaleup.com/images/blog/gohighlevel-for-nonprofits-og.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel for Nonprofits: Donors and Fundraising (2026)',
    description: 'How nonprofits use GoHighLevel to manage donors, automate fundraising campaigns, coordinate volunteers and send tax receipts. A complete nonprofit guide.',
    images: ['https://www.ghlscaleup.com/images/blog/gohighlevel-for-nonprofits-og.jpg'],
  },
  alternates: {
    canonical: 'https://www.ghlscaleup.com/blog/gohighlevel-for-nonprofits',
  },
};

export default function GoHighLevelForNonprofitsPage() {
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
            "headline": "GoHighLevel for Nonprofits: Donors and Fundraising (2026)",
            "description": "How nonprofits use GoHighLevel to manage donors, automate fundraising campaigns, coordinate volunteers and send tax receipts. A complete nonprofit guide.",
            "image": "https://www.ghlscaleup.com/images/blog/gohighlevel-for-nonprofits-og.jpg",
            "datePublished": "2026-07-02",
            "dateModified": "2026-07-02",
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
              "@id": "https://www.ghlscaleup.com/blog/gohighlevel-for-nonprofits"
            }
          })
        }}
      />
      <GoHighLevelForNonprofitsClient />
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
              { "@type": "ListItem", "position": 3, "name": "GoHighLevel for Nonprofits: Donors and Fundraising (2026)", "item": "https://www.ghlscaleup.com/blog/gohighlevel-for-nonprofits" }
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
                "name": "Does GoHighLevel work for nonprofits?",
                "acceptedAnswer": { "@type": "Answer", "text": "Yes, with realistic expectations. GoHighLevel works well for nonprofits that need to consolidate donor CRM, email and SMS campaigns, recurring donation processing via Stripe, volunteer scheduling, and automated thank-you sequences into one platform. It does not replace dedicated nonprofit software for grant management, IRS reporting integrations, peer-to-peer fundraising, or complex pledge tracking. For nonprofits currently managing donor communication across 5 to 7 disconnected tools, GHL offers meaningful consolidation at $97 to $297 per month." }
              },
              {
                "@type": "Question",
                "name": "Does GoHighLevel offer a nonprofit discount?",
                "acceptedAnswer": { "@type": "Answer", "text": "As of the date of this guide, GoHighLevel does not offer a dedicated nonprofit pricing plan or standard nonprofit discount. You should verify this directly with GoHighLevel's current pricing page, as policies can change. Stripe, which GoHighLevel uses for payment processing, does offer discounted transaction rates for verified 501(c)(3) organisations in the US verify current rates and eligibility at stripe.com directly, as these can also change." }
              },
              {
                "@type": "Question",
                "name": "Can you collect recurring donations through GoHighLevel?",
                "acceptedAnswer": { "@type": "Answer", "text": "Yes. GoHighLevel uses Stripe for payment processing. When building a donation form in GHL, you can enable recurring payment options, allowing donors to choose monthly, quarterly, or annual giving. Stripe processes the recurring charges automatically on the donor's chosen frequency. If a payment fails, you can configure a GHL workflow to automatically send the donor an SMS or email asking them to update their payment details. Verify current Stripe processing fees and recurring billing capabilities at stripe.com." }
              },
              {
                "@type": "Question",
                "name": "How does GoHighLevel handle tax receipts for donations?",
                "acceptedAnswer": { "@type": "Answer", "text": "You can configure a GHL email workflow that fires automatically when a donation is processed, including the donor's name, donation amount, and date. For US organisations, the IRS requires a written acknowledgment for donations of $250 or more that includes specific language about whether goods or services were provided in exchange for the donation. Consult your accountant to ensure your GHL email receipt template includes the correct IRS-required language and meets any state-specific requirements for your organisation. GHL's workflow system can deliver the receipt immediately after payment confirmation." }
              },
              {
                "@type": "Question",
                "name": "Can GoHighLevel replace Bloomerang or DonorPerfect for nonprofits?",
                "acceptedAnswer": { "@type": "Answer", "text": "For some organisations, yes and for others, no. GHL can replace Bloomerang or DonorPerfect for the CRM, donor communication, and campaign automation functions. It cannot replace the grant management, pledge tracking, IRS reporting integrations, and donor advised fund management that dedicated nonprofit CRMs provide at higher tiers. Nonprofits that primarily need a better communication system and donor contact database may find GHL sufficient. Nonprofits that depend heavily on grant reporting or complex donor stewardship workflows should evaluate whether GHL plus a lightweight nonprofit CRM makes sense, rather than a full replacement." }
              },
              {
                "@type": "Question",
                "name": "Is GoHighLevel secure for storing donor data?",
                "acceptedAnswer": { "@type": "Answer", "text": "Based on available information from June 2026, GoHighLevel holds SOC 2 Type II certification and ISO 27001 certification. Verify these certifications are current at GoHighLevel's Trust Center or security documentation page. Donor contact information, communication history, and donation amounts are appropriate to store in GHL. Full Social Security Numbers and government ID numbers should not be stored in GHL contact fields. If your organisation handles Protected Health Information, consult your compliance officer before using GHL, regardless of whether you subscribe to the HIPAA add-on." }
              },
              {
                "@type": "Question",
                "name": "Can GHL Scale Up set up GoHighLevel for a nonprofit organisation?",
                "acceptedAnswer": { "@type": "Answer", "text": "Yes. GHL Scale Up builds GoHighLevel systems for nonprofits and community organisations including donor CRM pipeline configuration, recurring donation form setup, automated thank-you and tax receipt sequences, volunteer coordination workflows, and Giving Tuesday campaign funnels. Book a free strategy call at ghlscaleup.com/contact to discuss your organisation's specific needs." }
              }
            ]
          }).replace(/</g, '\\u003c')
        }}
      />
    </>
  );
}