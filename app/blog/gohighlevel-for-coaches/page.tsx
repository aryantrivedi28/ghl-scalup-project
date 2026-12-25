// app/blog/gohighlevel-for-coaches/page.tsx
import { Metadata } from 'next';
import Script from 'next/script';
import GoHighLevelForCoachesClient from './client';

export const metadata: Metadata = {
  title: 'GoHighLevel for Coaches: Automate, Book Clients, Scale',
  description: 'How coaches use GoHighLevel to capture leads, automate follow-up, book discovery calls and onboard clients, plus pricing, limits and what to automate first.',
  keywords: 'GoHighLevel for coaches, GoHighLevel coaching automation, GHL CRM for coaches, GoHighLevel coaching funnel, GoHighLevel for business coaches, GoHighLevel for life coaches, GoHighLevel for executive coaches, GoHighLevel cost for coaches',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'GoHighLevel for Coaches: Automate, Book Clients, Scale',
    description: 'How coaches use GoHighLevel to capture leads, automate follow-up, book discovery calls and onboard clients, plus pricing, limits and what to automate first.',
    type: 'article',
    publishedTime: '2026-07-01T00:00:00Z',
    modifiedTime: '2026-07-01T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'Coaches', 'Consultants', 'Coaching CRM', '2026', 'Automation'],
    images: [{ url: 'https://www.ghlscaleup.com/images/blog/ghl-for-coaches-og.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel for Coaches: Automate, Book Clients, Scale',
    description: 'How coaches use GoHighLevel to capture leads, automate follow-up, book discovery calls and onboard clients, plus pricing, limits and what to automate first.',
    images: ['https://www.ghlscaleup.com/images/blog/ghl-for-coaches-og.jpg'],
  },
  alternates: {
    canonical: 'https://www.ghlscaleup.com/blog/gohighlevel-for-coaches',
  },
};

export default function GoHighLevelForCoachesPage() {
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
            "headline": "GoHighLevel for Coaches: Automate, Book Clients, Scale",
            "description": "How coaches use GoHighLevel to capture leads, automate follow-up, book discovery calls and onboard clients, plus pricing, limits and what to automate first.",
            "image": "https://www.ghlscaleup.com/images/blog/ghl-for-coaches-og.jpg",
            "datePublished": "2026-07-01",
            "dateModified": "2026-07-01",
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
              "@id": "https://www.ghlscaleup.com/blog/gohighlevel-for-coaches"
            }
          })
        }}
      />
      <GoHighLevelForCoachesClient />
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
              { "@type": "ListItem", "position": 3, "name": "GoHighLevel for Coaches: Automate, Book Clients, Scale", "item": "https://www.ghlscaleup.com/blog/gohighlevel-for-coaches" }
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
                "name": "Is GoHighLevel good for coaches?",
                "acceptedAnswer": { "@type": "Answer", "text": "Yes, for coaches who actively generate leads and sell through calls. GoHighLevel's strongest value for a coaching business is its sales-and-follow-up engine: capturing leads, responding within seconds, booking discovery calls, cutting no-shows with reminders, and nurturing prospects. It's less necessary for coaches who are full by referral and don't actively market." }
              },
              {
                "@type": "Question",
                "name": "How can coaches use GoHighLevel?",
                "acceptedAnswer": { "@type": "Answer", "text": "Coaches use GoHighLevel to capture leads from all sources into one CRM, respond instantly by SMS and email, book discovery calls automatically, send reminders, run sales pipelines, onboard new clients, collect testimonials, and reactivate old leads and past clients, replacing the separate tools that usually handle each of those tasks." }
              },
              {
                "@type": "Question",
                "name": "Can GoHighLevel replace my CRM and other coaching tools?",
                "acceptedAnswer": { "@type": "Answer", "text": "For most coaches, GoHighLevel can replace Calendly or Acuity (booking), Mailchimp/ConvertKit/ActiveCampaign (email and SMS), a standalone CRM (HubSpot/Pipedrive), and form tools like Typeform, and it can host courses in place of Kajabi. It does not replace video tools like Zoom. Kajabi still offers a more polished course-delivery experience if that's your primary product." }
              },
              {
                "@type": "Question",
                "name": "Can GoHighLevel automate coaching lead follow-up?",
                "acceptedAnswer": { "@type": "Answer", "text": "Yes. GoHighLevel can automatically respond to new coaching leads within seconds by SMS and email, deliver a booking link, send appointment reminders, run no-show recovery, and continue nurturing prospects who aren't ready to book yet, moving them through a sales pipeline without the coach sending each message manually." }
              },
              {
                "@type": "Question",
                "name": "How much does GoHighLevel cost for coaches?",
                "acceptedAnswer": { "@type": "Answer", "text": "GoHighLevel costs $97/month (Starter), $297/month (Unlimited), or $497/month (Agency/SaaS Pro), with usage costs for SMS, email, and AI billed separately. Most individual coaches only need the $97 Starter plan. Annual billing lowers the effective rate by roughly two months. Confirm current pricing on GoHighLevel's official pricing page." }
              },
              {
                "@type": "Question",
                "name": "Which GoHighLevel plan does a coach need?",
                "acceptedAnswer": { "@type": "Answer", "text": "Most coaches need only the $97 Starter plan, which includes the CRM, calendar booking, funnels, forms, email and SMS automation, and course hosting. The $297 and $497 plans are aimed at agencies and people reselling the platform, not at coaches running their own practice." }
              },
              {
                "@type": "Question",
                "name": "Can GoHighLevel host my coaching course or group program?",
                "acceptedAnswer": { "@type": "Answer", "text": "Yes. GoHighLevel includes a course and membership module and a client portal, which can host your program and deliver content. It handles course delivery adequately for most coaches, though dedicated platforms like Kajabi offer a more polished student and community experience if premium course delivery is your main product." }
              },
              {
                "@type": "Question",
                "name": "Is GoHighLevel worth it for a new coach just starting out?",
                "acceptedAnswer": { "@type": "Answer", "text": "It's worth it once you have a lead-and-sales process worth automating, actively generating leads and booking calls. If you're brand new with very few leads and mostly referral-based, a simpler tool may be enough until your lead flow grows. The value comes from the leads and calls you stop losing, so it pays off most when you have volume moving through your funnel." }
              }
            ]
          }).replace(/</g, '\\u003c')
        }}
      />
    </>
  );
}