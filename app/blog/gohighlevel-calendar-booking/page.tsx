import { Metadata } from 'next';
import Script from 'next/script';
import GoHighLevelCalendarBookingClient from './client';

const SLUG = 'gohighlevel-calendar-booking';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/gohighlevel-calendar-booking-og.jpg`;
const TITLE = 'GoHighLevel Calendar & Booking: Setup Guide (2026)';
const DESCRIPTION =
  'How GoHighLevel calendars and booking work in 2026: calendar types, setup walkthrough, sync fixes, no-show automation and a Calendly cost comparison.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    'gohighlevel calendar, gohighlevel booking system, gohighlevel vs calendly, gohighlevel round robin calendar, gohighlevel appointment reminders, gohighlevel calendar setup, replace calendly with gohighlevel, gohighlevel calendar sync outlook',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-07-30T00:00:00Z',
    modifiedTime: '2026-07-30T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'Calendar', 'Booking', 'Calendly', '2026'],
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  alternates: {
    canonical: CANONICAL,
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
  category: 'GoHighLevel Guides',
};

const FAQS = [
  {
    q: 'How many calendar types does GoHighLevel have?',
    a: 'Five distinct calendar types in practice: Personal or Standard, Round Robin, Collective, Service, and Class or Event. Some official documentation groups these into four categories by folding Collective into Service, but the platform itself presents five distinct configuration options when you create a new calendar.',
  },
  {
    q: "Does GoHighLevel's calendar cost extra on top of the plan price?",
    a: 'No. All calendar types are included on every GoHighLevel plan starting at $97/month, with no per-booking fee and no seat-based pricing. This differs meaningfully from Calendly, which charges per user starting at $10 to $12/seat/month for the Standard plan and $16 to $20/seat/month for the Teams plan that includes round-robin scheduling.',
  },
  {
    q: 'Does GoHighLevel calendar sync with Outlook?',
    a: 'Yes, but only on the Unlimited ($297/month) and Agency Pro ($497/month) plans. Outlook integration is not available on the Starter ($97/month) plan. Google Calendar integration does not carry this restriction and is available across all plans. Outlook integration supports Office 365, Outlook.com, live.com, and Hotmail, but does not support Outlook Desktop accounts that are not synced to the cloud, or on-premise Exchange servers.',
  },
  {
    q: 'Why are my GoHighLevel booking slots not showing up?',
    a: "The three most common causes are a minimum notice period set too long relative to your remaining working hours, an external calendar that is disconnected or syncing the wrong calendar (especially on Round Robin or Collective calendars), or, less commonly, a genuine platform sync error. Start with GoHighLevel's native Troubleshooting Tool, accessible from the calendar header, which is specifically built to diagnose this category of issue quickly.",
  },
  {
    q: 'How do I embed a GoHighLevel calendar on my website?',
    a: "For an external website, click the three-dot icon on the calendar, select Share, then the Embed Code tab, and paste the provided HTML into a custom code element on your site. If you are building your page directly inside GoHighLevel's own page builder, use the native Calendar element instead, which lets you select and insert the calendar without managing embed code manually.",
  },
  {
    q: 'Can GoHighLevel calendar take payments at the time of booking?',
    a: 'Yes. GoHighLevel calendars support Stripe integration, allowing you to collect payment as part of the booking flow itself, before the appointment is confirmed. This is commonly used by service businesses that require a deposit or full payment upfront specifically to reduce no-shows, since a client who has already paid is significantly more likely to attend.',
  },
  {
    q: 'What is the difference between Connected, Linked, and Conflict calendars in GoHighLevel?',
    a: 'Connected Calendars is the authorisation step, granting GoHighLevel permission to access an external account. Linked Calendars imports events from that connected account so your true availability displays accurately. Conflict Calendars marks specific connected calendars as blockers, automatically making any overlapping GoHighLevel slot show as unavailable, which is the setting that actually prevents double-booking.',
  },
  {
    q: 'What is a realistic no-show rate with GoHighLevel calendars?',
    a: 'Published research on unoptimised GoHighLevel calendar setups found a typical no-show rate of 20 to 35%. Properly configured calendars, with layered automated reminders and thoughtful availability settings, bring this down to approximately 5 to 8%. The gap between these two numbers is almost entirely attributable to reminder automation, not the underlying calendar technology itself.',
  },
  {
    q: 'Should I switch from Calendly to GoHighLevel if I already use GoHighLevel for CRM?',
    a: 'In most cases, yes. If you are already paying for GoHighLevel for CRM, funnels, or SaaS Mode, its calendar system is already included at no additional cost and keeps booking data inside the same CRM record automatically, without a separate integration. Continuing to pay separately for Calendly on top of an active GoHighLevel plan usually means paying twice for overlapping functionality every month.',
  },
];

export default function GoHighLevelCalendarBookingPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    description: DESCRIPTION,
    image: OG_IMAGE,
    datePublished: '2026-07-30',
    dateModified: '2026-07-30',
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
      { '@type': 'ListItem', position: 3, name: TITLE, item: CANONICAL },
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
      <Script
        id="article-schema"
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
      <GoHighLevelCalendarBookingClient />
    </>
  );
}