// app/blog/salesforce-to-gohighlevel-migration/page.tsx
import { Metadata } from 'next';
import SalesforceToGoHighLevelMigrationClient from './client';

const SLUG = 'salesforce-to-gohighlevel-migration';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/salesforce-to-gohighlevel-migration-og.jpg`;

export const metadata: Metadata = {
  title: 'Salesforce to GoHighLevel Migration: Mapping & Rebuild',
  description:
    'Learn how to migrate Salesforce to GoHighLevel, including object mapping, custom fields, dependency-ordered imports, workflow rebuilds, and Sandbox testing.',
  keywords:
    'salesforce to gohighlevel migration, migrate salesforce to gohighlevel, salesforce data migration to gohighlevel, salesforce custom objects gohighlevel, salesforce workflows to ghl, salesforce to ghl migration, salesforce vs gohighlevel, salesforce alternative gohighlevel',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: 'Salesforce to GoHighLevel Migration: Mapping & Rebuild',
    description:
      'Learn how to migrate Salesforce to GoHighLevel, including object mapping, custom fields, dependency-ordered imports, workflow rebuilds, and Sandbox testing.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-05-14T00:00:00Z',
    modifiedTime: '2026-05-14T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['Salesforce to GoHighLevel', 'Salesforce GHL Migration', 'CRM Migration', '2026'],
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Salesforce to GoHighLevel Migration: Mapping & Rebuild' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'Salesforce to GoHighLevel Migration: Mapping & Rebuild',
    description:
      'Salesforce relational data model mapped to GoHighLevel: Accounts, Custom Objects, Flows, and dependency-ordered migration.',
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
    q: 'Can I automatically migrate from Salesforce to GoHighLevel?',
    a: "Partially. HighLevel does publish an official Salesforce migration guide covering the general process — exporting contacts, accounts, and opportunities as CSV, then importing and rebuilding pipelines and automations in GHL. What's not automatic: Salesforce Flows, Process Builder, and relational Custom Object structures have no automated import path and must be manually rebuilt.",
  },
  {
    q: 'How do Salesforce Accounts map to GoHighLevel?',
    a: 'Three options, depending on how your business uses Accounts. Map to GHL Companies for the simplest approach, suited to most SMB use cases. Map to a Custom Object to preserve parent-child hierarchy at the cost of one Custom Object slot. Map to a Custom Field on the Contact for the lightest touch, if you never need Account-level rollups.',
  },
  {
    q: 'What happens to Salesforce Custom Objects in GoHighLevel?',
    a: 'GoHighLevel supports Custom Objects on every plan, including Starter, as of an October 2025 update, with a cap of 10 Custom Objects per location. Businesses with more than 10 Custom Objects need to prioritize which ones migrate as full Custom Objects versus collapsing into Contact fields or archiving.',
  },
  {
    q: 'Do Salesforce Flows and Process Builder transfer to GoHighLevel?',
    a: "No. They must be documented — business intent, trigger conditions, actions in order, exit conditions — and manually rebuilt in GHL's Workflow Builder. This is typically the most time-consuming phase of a Salesforce migration.",
  },
  {
    q: 'How long does a Salesforce to GoHighLevel migration take?',
    a: 'Typically 4–8 weeks, depending on data volume, Custom Object count, and automation complexity. A simple migration (under 10,000 contacts, minimal Custom Objects, under 15 automations) can complete in 3–4 weeks. A complex migration (100,000+ contacts, 10+ Custom Objects, 30+ automations) can take 8–12 weeks.',
  },
  {
    q: 'Should I use Salesforce Sandbox for migration testing?',
    a: 'Yes, whenever available. Sandbox gives you a safe environment to test export methods and field mapping without touching production data — refresh from Production, test exports there, import into a fresh GHL test sub-account, document issues, then apply fixes to the real migration.',
  },
];

export default function SalesforceToGoHighLevelMigrationPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'Salesforce to GoHighLevel Migration: Complete 2026 Guide',
    description:
      "Migrating from Salesforce to GoHighLevel is the highest-complexity CRM migration in the GHL ecosystem, primarily because Salesforce's relational object model — Leads, Contacts, Accounts, Opportunities, Activities, and Custom Objects with defined parent-child relationships — does not map directly onto GoHighLevel's contact-centric structure. This is a data-architecture problem, not a drag-and-drop setup. Businesses migrate anyway because Salesforce's cost, complexity, and per-user licensing become disproportionate once a team no longer needs enterprise-grade customization. HighLevel does publish an official Salesforce migration guide covering the general process; this guide adds the Salesforce-specific technical depth — object mapping strategy, Custom Object treatment, and dependency-ordered import — that the official guide doesn't cover at this level of detail.",
    image: OG_IMAGE,
    datePublished: '2026-05-14',
    dateModified: '2026-05-14',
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

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Migrate from Salesforce to GoHighLevel',
    description:
      'Step-by-step guide to migrating from Salesforce to GoHighLevel including object mapping, dependency-ordered export, custom objects handling, and workflow rebuild.',
    step: [
      { '@type': 'HowToStep', position: 1, name: 'Audit your Salesforce instance', text: 'Review all objects, custom fields, active workflows, and integrations in your Salesforce org.' },
      { '@type': 'HowToStep', position: 2, name: 'Design the object mapping strategy', text: 'Map Salesforce Accounts, Contacts, Opportunities, and Custom Objects to GoHighLevel equivalents.' },
      { '@type': 'HowToStep', position: 3, name: 'Export data from Salesforce', text: 'Use Data Export tool, Reports, or Data Loader. Export in dependency order: Accounts first, then Contacts, then Opportunities.' },
      { '@type': 'HowToStep', position: 4, name: 'Recreate custom fields in GHL', text: 'In GoHighLevel, recreate all Salesforce custom fields, pipelines, and Custom Objects before importing.' },
      { '@type': 'HowToStep', position: 5, name: 'Test import', text: 'Import 50-200 records as a test batch. Verify field mapping, relationships, and data integrity.' },
      { '@type': 'HowToStep', position: 6, name: 'Full staged import', text: 'Run the full import in batches of 10,000-25,000 records to avoid rate limits.' },
      { '@type': 'HowToStep', position: 7, name: 'Rebuild workflows in GHL', text: "Document Salesforce Flows and Process Builder automations and rebuild them in GHL's Workflow Builder." },
      { '@type': 'HowToStep', position: 8, name: 'Run parallel and cutover', text: 'Run Salesforce and GHL in parallel for 3-4 weeks, validate, then cut over.' },
    ],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ghlscaleup.com/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.ghlscaleup.com/blog' },
      { '@type': 'ListItem', position: 3, name: 'Salesforce to GoHighLevel Migration: Object Mapping & Workflow Rebuild', item: CANONICAL },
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />
      <SalesforceToGoHighLevelMigrationClient />
    </>
  );
}