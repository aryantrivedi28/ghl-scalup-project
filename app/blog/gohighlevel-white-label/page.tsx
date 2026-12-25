// app/blog/gohighlevel-white-label/page.tsx
import { Metadata } from 'next';
import GoHighLevelWhiteLabelClient from './client';

const SLUG = 'gohighlevel-white-label';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/ghl-white-label-og.jpg`;

export const metadata: Metadata = {
  title: 'GoHighLevel White Label: Setup, Pricing & How It Works',
  description:
    'Brand GoHighLevel as your own software. Full white label setup guide: custom domain, CNAME, SSL, logo, and which plan you need. Step-by-step for 2026.',
  keywords:
    'gohighlevel white label, white label ghl, gohighlevel white label setup, gohighlevel saas mode, white label gohighlevel crm, gohighlevel reseller, gohighlevel saas mode setup',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'GoHighLevel White Label: Setup, Pricing & How It Works',
    description:
      'Brand GoHighLevel as your own software. Full white label setup guide: custom domain, CNAME, SSL, logo, and which plan you need. Step-by-step for 2026.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-05-19T00:00:00Z',
    modifiedTime: '2026-05-19T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'White Label', 'SaaS Mode', 'GHL Setup', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'GoHighLevel White Label: Setup, Pricing & How It Works',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel White Label: Setup, Pricing & How It Works',
    description:
      'Brand GoHighLevel as your own software. Full white label setup guide: custom domain, CNAME, SSL, logo, and which plan you need. Step-by-step for 2026.',
    images: [OG_IMAGE],
  },
  alternates: {
    canonical: CANONICAL,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const FAQS = [
  {
    q: 'What is GoHighLevel white label?',
    a: "GoHighLevel white label means replacing all GoHighLevel branding in the platform with your own: your logo, your colour scheme, your custom domain, and your app name. To your clients, the software appears to be your proprietary product and GoHighLevel is invisible. Basic GoHighLevel white label (branded dashboard and custom domain) is available on the Unlimited plan at $297/month. Adding automated billing and client provisioning (SaaS Mode) requires the Agency Pro plan at $497/month.",
  },
  {
    q: 'Which GoHighLevel plan is required for white label?',
    a: "Basic GoHighLevel white label branding custom domain, logo, brand colours, and branded notifications starts on the Unlimited plan at $297/month. Full SaaS Mode, which adds automated Stripe billing, the SaaS Configurator for pricing tiers, self-service sign-up, and the white-label mobile app add-on, requires the Agency Pro plan at $497/month.",
  },
  {
    q: 'What is the CNAME target for GoHighLevel white label domain setup?',
    a: "As of 2026, GoHighLevel's official support documentation lists the white label domain CNAME target as whitelabel.ludicrous.cloud for the desktop web app. In your DNS provider, create a CNAME record with your chosen subdomain as the host (typically 'app') pointing to this target. If you use Cloudflare, set the record to DNS Only (grey cloud), not proxied. GoHighLevel auto-provisions an SSL certificate within roughly 15 to 30 minutes of correct DNS propagation. Since vendor infrastructure can change, verify the current target inside your own Agency Settings → White Label Domain screen, which always shows the correct value for your account.",
  },
  {
    q: 'How long does GoHighLevel white label setup take?',
    a: 'The technical configuration CNAME setup, logo upload, brand colours, and branded notifications takes 2 to 4 hours for someone following a clear process. DNS propagation for the custom domain can take 15 minutes to several hours depending on your registrar, and SSL is auto-provisioned within roughly 15 to 30 minutes after DNS propagates.',
  },
  {
    q: 'Can my clients tell they are using GoHighLevel under my white label?',
    a: 'On the web platform with GoHighLevel white label configured, clients see only your branding no GoHighLevel branding appears in the interface. However, clients who have previously used GoHighLevel may recognise the interface layout, since the feature set and navigation are identical. The white-label mobile app add-on can reduce this recognition risk, though you should verify the current state of mobile app branding with GoHighLevel, as sources conflict on how completely the mobile app is white-labelled in 2026.',
  },
  {
    q: 'Why is my GoHighLevel white label domain not working?',
    a: "The most common causes are DNS not yet propagated, an incorrect CNAME target, a conflicting A record on the same subdomain blocking SSL, or for Cloudflare users the record being proxied (orange cloud) instead of DNS Only (grey cloud). Confirm the CNAME points to GoHighLevel's target, remove any conflicting records, set Cloudflare to DNS Only, and allow time for propagation and SSL provisioning.",
  },
  {
    q: 'Do I need Agency Pro just to brand GoHighLevel as my own?',
    a: 'No. Basic GoHighLevel white label branding is available on the Unlimited plan at $297/month. You only need the Agency Pro plan at $497/month when you want to add SaaS Mode, automated client billing, pricing tiers, and self-service sign-up on top of the branding.',
  },
  {
    q: 'Can GHL Scale Up set up GoHighLevel white label for me?',
    a: 'Yes. GHL Scale Up configures complete GoHighLevel white label setups, including custom domain, DNS and SSL, logo and brand colours, branded notifications, onboarding snapshot, and offboarding workflows. Most builds go live in 5 to 7 business days. Book a free strategy call at ghlscaleup.com/book-a-call.',
  },
  {
    q: 'What is the difference between GoHighLevel white label and SaaS Mode?',
    a: 'GoHighLevel white label makes your dashboard look like your product. GoHighLevel SaaS Mode makes your billing, onboarding, and provisioning automated. You can run GoHighLevel white label without SaaS Mode, but you will be creating sub-accounts and invoicing clients manually. Most agencies start on the Unlimited plan ($297) for branding, then upgrade to Agency Pro ($497) once they have 8 to 10 clients and want the billing and onboarding automated.',
  },
];

export default function GoHighLevelWhiteLabelPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'GoHighLevel White Label: Setup, Pricing & How It Works',
    description:
      'Brand GoHighLevel as your own software. Full white label setup guide: custom domain, CNAME, SSL, logo, and which plan you need. Step-by-step for 2026.',
    image: [OG_IMAGE],
    datePublished: '2026-05-19',
    dateModified: '2026-05-19',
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
      {
        '@type': 'ListItem',
        position: 3,
        name: 'GoHighLevel White Label: Setup, Pricing & How It Works',
        item: CANONICAL,
      },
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
      <script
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
      <GoHighLevelWhiteLabelClient />
    </>
  );
}