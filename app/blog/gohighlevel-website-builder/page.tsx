// app/blog/gohighlevel-website-builder/page.tsx
import { Metadata } from 'next';
import GoHighLevelWebsiteBuilderClient from './client';

const SLUG = 'gohighlevel-website-builder';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/gohighlevel-website-builder-og.jpg`;

export const metadata: Metadata = {
  title: 'GoHighLevel Website Builder Guide + WordPress Comparison',
  description:
    'The GoHighLevel website builder in 2026: templates, SEO settings, ecommerce, blogging, setup steps, limitations and a real WordPress cost comparison.',
  keywords:
    'gohighlevel website builder, gohighlevel website templates, gohighlevel vs wordpress, gohighlevel ecommerce store, gohighlevel blog feature, migrate wordpress to gohighlevel, gohighlevel website builder tutorial',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'GoHighLevel Website Builder Guide + WordPress Comparison',
    description:
      'The GoHighLevel website builder in 2026: templates, SEO settings, ecommerce, blogging, setup steps, limitations and a real WordPress cost comparison.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-07-31T00:00:00Z',
    modifiedTime: '2026-07-31T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'Website Builder', 'WordPress', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'GoHighLevel Website Builder Guide + WordPress Comparison',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel Website Builder Guide + WordPress Comparison',
    description:
      'The GoHighLevel website builder in 2026: templates, SEO settings, ecommerce, blogging, setup steps, limitations and a real WordPress cost comparison.',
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
    q: 'Is the GoHighLevel website builder free?',
    a: 'The GoHighLevel website builder is included on every GoHighLevel plan starting at $97/month for the Starter plan. There is no separate charge for the website builder itself, no per-page fee, and no separate hosting or SSL certificate cost, since GoHighLevel provisions a free SSL certificate automatically for every connected domain.',
  },
  {
    q: 'Can I use my own domain with the GoHighLevel website builder?',
    a: "Yes. You can connect any domain you own by updating its DNS records at your domain registrar to point to GoHighLevel's hosting, typically through a CNAME or A record change. GoHighLevel automatically issues and renews a free SSL certificate for every connected domain, so your site displays as secure without any separate certificate purchase.",
  },
  {
    q: 'Does the GoHighLevel website builder support custom code?',
    a: "Yes. The GoHighLevel website builder supports custom CSS, JavaScript, and HTML code blocks for advanced customisation or third-party embeds. However, this does not provide the same full source-code access that self-hosted WordPress offers, since you remain within GoHighLevel's platform structure rather than having complete backend code control.",
  },
  {
    q: 'How many templates does the GoHighLevel website builder have?',
    a: 'Estimates range from just over 100 to more than 200 templates depending on the source and how variations within an industry category are counted. This number should be verified directly inside your GoHighLevel account, since the template library is updated periodically.',
  },
  {
    q: 'Can the GoHighLevel website builder replace WordPress completely?',
    a: "For a service business or agency whose website's main job is lead generation, booking, and conversion, yes — the GoHighLevel website builder can fully replace WordPress and eliminate the separate CRM, email, SMS, and booking tools typically connected to a WordPress site. For a content-heavy blog publishing at high volume, a large ecommerce catalogue, or a highly custom development project, WordPress remains the stronger and more capable choice.",
  },
  {
    q: 'Can the GoHighLevel website builder sell products online?',
    a: 'Yes, through its dedicated ecommerce store builder, which includes customisable templates, secure payment processing, inventory management, order tracking, automatic tax calculation, and multi-currency support for international sales. It suits a small to moderate product catalogue well but is not built to compete with a dedicated ecommerce platform for large-scale catalogues with complex variant management.',
  },
  {
    q: 'Is there an automated way to import my existing WordPress site into the GoHighLevel website builder?',
    a: "No. There is no automated WordPress-to-GoHighLevel import tool. Every page must be manually rebuilt inside the GoHighLevel website builder's drag-and-drop editor. This is the single most important expectation to set correctly before starting a migration, since underestimating this manual rebuild time is the most common migration mistake.",
  },
  {
    q: 'Is the GoHighLevel website builder good for SEO?',
    a: 'It covers foundational, page-level SEO well, including title tags, meta descriptions, Open Graph images, canonical URLs, mobile responsiveness, and fast load times from its managed content delivery network. It does not match the depth of a dedicated WordPress SEO plugin like Yoast or RankMath for large-scale content operations, advanced schema markup, or granular sitemap control. For a handful of core service pages, this is sufficient. For high-volume content publishing, WordPress remains stronger.',
  },
];

export default function GoHighLevelWebsiteBuilderPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'GoHighLevel Website Builder Guide + WordPress Comparison',
    description:
      'The GoHighLevel website builder in 2026: templates, SEO settings, ecommerce, blogging, setup steps, limitations and a real WordPress cost comparison.',
    image: [OG_IMAGE],
    datePublished: '2026-07-31',
    dateModified: '2026-07-31',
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
        name: 'GoHighLevel Website Builder Guide + WordPress Comparison',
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
      <GoHighLevelWebsiteBuilderClient />
    </>
  );
}