// lib/caseStudiesData.ts
export interface CaseStudy {
  _id: string;
  title: string;
  slug: { current: string };
  category: string;
  excerpt: string;
  image?: {
    asset?: {
      url: string;
    };
  };
  challenge?: string;
  solution?: string;
  featured?: boolean;
  publishedAt?: string;
}

// All case studies data — single source of truth shared between
// the homepage and the /case-studies listing page.
export const caseStudiesData: CaseStudy[] = [
  {
    _id: 'gohighlevel-team-training',
    title:
      'From GoHighLevel Beginners to a Trained Agency Team: Major Marketing',
    slug: { current: 'gohighlevel-team-training' },
    category: 'Training',
    excerpt:
      'How GHL Scale Up trained the Major Marketing team across Canada, Pakistan and India with a structured 10-week GoHighLevel Agency Mastery programme covering CRM, workflows, AI, websites, compliance and SEO.',
    image: {
      asset: {
        url: '/case-study/major-marketing/gohighlevel-team-training.png',
      },
    },
    challenge:
      'Muhammad Shahid wanted to build a sustainable white-label marketing agency on GoHighLevel. He had about a month of independent learning from online videos, a team with different technical backgrounds across two countries, and no structured learning roadmap yet.',
    solution:
      'GHL Scale Up delivered a 10-week, 5-stage GoHighLevel Agency Mastery training programme with 20 planned live sessions, hands-on demonstrations inside GoHighLevel, doubt-clearing Q&A, session recordings, and a capstone build.',
    featured: true,
    publishedAt: '2026-12-16',
  },
  {
    _id: 'kajabi-to-gohighlevel-migration-nail-it',
    title:
      'Kajabi to GoHighLevel Migration Case Study: Rebuilding a Training Business for NAIL-IT',
    slug: { current: 'kajabi-to-gohighlevel-migration-nail-it' },
    category: 'Kajabi Migration',
    excerpt:
      "GHL Scale Up moved Dr Rana Al-Falaki's NAIL-IT off Kajabi into one GoHighLevel account: 18 products, 109 automations consolidated to 28 core workflows, 52 email templates in 7 folders, an onboarding quiz, event booking, and 46 website pages rebuilt across two sites.",
    image: {
      asset: {
        url: '/case-study/kajabi/kajabi-casestudy.png',
      },
    },
    challenge:
      'NAIL-IT ran its whole business on Kajabi across two sites, 18 products, around 140 email templates, and 109 overlapping automations, and needed to move before the Kajabi Pro subscription ended in January.',
    solution:
      'GHL Scale Up treated Kajabi as read-only, planned every automation and email sequence on paper first, built in Draft, tested in GoHighLevel before moving contacts, and delivered 28 core workflows, 52 templates, two websites, memberships, quiz, and event calendars in one NAIL-IT sub-account plus a separate Perio Courses sub-account.',
    featured: true,
    publishedAt: '2026-12-15',
  },
  {
    _id: 'gohighlevel-implementation-marketing-agency',
    title:
      'Marketing Agency: Full GoHighLevel Implementation, Voice AI & Reusable Snapshot',
    slug: { current: 'gohighlevel-implementation-marketing-agency' },
    category: 'Marketing Agency',
    excerpt:
      "A Canadian marketing agency's GoHighLevel account was built from the ground up — four sales workflows, a Voice AI inbound agent, A2P messaging approval on first submission, and a reusable snapshot for every new client.",
    image: {
      asset: {
        url: '/case-study/major-marketing/marketing-agency-gohighlevel-og.png',
      },
    },
    challenge:
      "Sales follow-up lived in spreadsheets, call notes were scattered across inboxes, inbound calls outside office hours went to voicemail, and every new client required a fresh GoHighLevel build from scratch — work that didn't scale.",
    solution:
      'GHL Scale Up built the account in layers: sales pipeline and lead capture, four automated workflows (new lead response, nurture, appointment booking, reactivation), a Voice AI agent for inbound calls, A2P 10DLC registration approved on first submission, and a reusable snapshot for one-day client deployments.',
    featured: true,
    publishedAt: '2026-12-11',
  },
  {
    _id: 'gohighlevel-account-migration-collective-travel-design',
    title: 'Collective Travel Design: Full GoHighLevel Account Migration',
    slug: { current: 'gohighlevel-account-migration-collective-travel-design' },
    category: 'Travel',
    excerpt:
      "A full GoHighLevel migration 501 contacts, 10 automated workflows, and every compliance registration rebuilt from a third-party-controlled account into Collective Travel Design's own agency account in 21 business days.",
    image: {
      asset: {
        url: '/case-study/collective-travel/c-a2p-registration.jpg',
      },
    },
    challenge:
      'CRM, calendars, forms, pipeline, workflows, email sending, and SMS compliance were all hosted inside a third-party GoHighLevel account (Ivorey) not one Collective Travel Design owned outright. No native account-to-account migration existed, and every one of 16 asset categories had to be individually audited, exported, and rebuilt.',
    solution:
      'GHL Scale Up executed a 5-phase, 21-business-day migration: full source-account audit, new agency provisioning, 501-contact CSV re-import with verified field mapping, 10 workflow rebuilds trigger-by-trigger, A2P and email sending-domain re-registration, Square/Google/Slack reconnection, and end-to-end QA before handover.',
    featured: true,
    publishedAt: '2026-09-15',
  },
  {
    _id: 'real-estate-agent-rebuild',
    title: 'Real Estate Agent: Complete GHL Rebuild & AI Voice System',
    slug: { current: 'real-estate-agent-rebuild' },
    category: 'Real Estate',
    excerpt:
      'From broken automations to an AI voice receptionist system handling thousands of calls a month. A full GoHighLevel rebuild for a U.S. real estate agent.',
    image: {
      asset: {
        url: '/case-study/Picture1.jpeg',
      },
    },
    challenge:
      "Outbound emails were failing, SMS couldn't legally send, the lead funnel wasn't converting, and a growing contact database had no system working it at all.",
    solution:
      'GHL Scale Up audited the account, rebuilt every broken system end-to-end, repositioned the business around a focused niche, and layered in a three-agent AI voice automation system.',
    featured: true,
    publishedAt: '2026-08-01',
  },
  {
    _id: 'gohighlevel-parent-saas-multi-crm-automation-energy-platform',
    title: 'Parent SaaS System for Multi-Brand CRM Automation',
    slug: {
      current:
        'gohighlevel-parent-saas-multi-crm-automation-energy-platform',
    },
    category: 'SaaS',
    excerpt:
      'Unified multiple business verticals under one GoHighLevel SaaS structure, with AI-driven automation cutting lead response time to under a minute.',
    image: {
      asset: {
        url: '/case-study/2.png',
      },
    },
    challenge:
      'Lead handling, follow-ups, payments, and reporting were fragmented across systems, making it difficult to maintain consistency, speed, and operational visibility.',
    solution:
      'GHL Scale Up architected and implemented a parent SaaS structure inside GoHighLevel, letting RiverEnergia manage multiple CRM brands under a single, branded ecosystem.',
    featured: true,
    publishedAt: '2026-08-05',
  },
  {
    _id: 'gohighlevel-website-setup-automation-fix',
    title: 'Website Setup & Automation Fix for Service-Based Business',
    slug: { current: 'gohighlevel-website-setup-automation-fix' },
    category: 'Service Business',
    excerpt:
      'A service-based business had broken surveys, unreliable email automation, and inconsistent campaign delivery — with no dedicated GoHighLevel website to support lead capture.',
    image: {
      asset: {
        url: '/case-study/6.png',
      },
    },
    challenge:
      'Surveys not functioning correctly, email automation workflows broken, campaign delivery inconsistent, no dedicated GoHighLevel-integrated website.',
    solution:
      'GHL Scale Up diagnosed the broken systems, built a custom GoHighLevel website, and rebuilt the automation from the ground up — establishing a reliable end-to-end communication system.',
    featured: false,
    publishedAt: '2026-08-10',
  },
  {
    _id: 'gohighlevel-ai-automation-customer-management-marketing-agency',
    title: 'AI Automation: 70% Less Manual Work for Marketing Agency',
    slug: {
      current:
        'gohighlevel-ai-automation-customer-management-marketing-agency',
    },
    category: 'Marketing Agency',
    excerpt:
      'A performance marketing agency was relying on disconnected tools and manual workflows — until GHL Scale Up built a complete GoHighLevel agency system with AI-powered workflows.',
    image: {
      asset: {
        url: '/case-study/Picture2.jpeg',
      },
    },
    challenge:
      'Delayed lead responses, inconsistent follow-ups, heavy operational workload with team members spending time on repetitive tasks that could have been automated.',
    solution:
      'GHL Scale Up designed and implemented a complete GoHighLevel setup with AI-powered workflows, centralizing customer management and automating lead response, scheduling, and follow-ups.',
    featured: false,
    publishedAt: '2026-08-12',
  },
  {
    _id: 'gohighlevel-multi-location-automation-property-website-real-estate',
    title:
      'Multi-Location Real Estate: Sub-Account System With Property Websites',
    slug: {
      current:
        'gohighlevel-multi-location-automation-property-website-real-estate',
    },
    category: 'Real Estate',
    excerpt:
      'A growing real estate brand needed a structured, location-aware system — not a patchwork of spreadsheets and inboxes per office.',
    image: {
      asset: {
        url: '/case-study/12.png',
      },
    },
    challenge:
      'Manual, fragmented multi-location operations with delayed responses, no centralized lead tracking, and operational complexity as the brand grew into new regions.',
    solution:
      'GHL Scale Up implemented a multi-subaccount GoHighLevel architecture with location-based property websites and automated buyer/seller workflows.',
    featured: false,
    publishedAt: '2026-08-14',
  },
  {
    _id: 'gohighlevel-affiliate-management-automation-media-company',
    title:
      'Affiliate Management System: Automated Tracking & Lead Nurturing',
    slug: {
      current:
        'gohighlevel-affiliate-management-automation-media-company',
    },
    category: 'Media',
    excerpt:
      'A media and performance-driven business was running multiple affiliate campaigns manually — creating bottlenecks in lead nurturing, affiliate tracking, and reporting.',
    image: {
      asset: {
        url: '/case-study/6.png',
      },
    },
    challenge:
      'Inconsistent lead follow-ups, unclear affiliate performance tracking, and reporting that required significant manual effort.',
    solution:
      'GHL Scale Up built a custom GoHighLevel affiliate management system with automated lead nurturing and real-time reporting dashboards.',
    featured: false,
    publishedAt: '2026-08-16',
  },
];

/** All case studies — sorted newest first. */
export function getCaseStudies(): CaseStudy[] {
  return [...caseStudiesData].sort(
    (a, b) =>
      new Date(b.publishedAt || '').getTime() -
      new Date(a.publishedAt || '').getTime()
  );
}

/** Featured case studies — sorted newest first. */
export function getFeaturedCaseStudies(): CaseStudy[] {
  return getCaseStudies().filter((study) => study.featured);
}

export function getCaseStudyBySlug(slug: string) {
  return caseStudiesData.find((study) => study.slug.current === slug);
}