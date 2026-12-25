// app/sitemap.ts
import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.ghlscaleup.com'
  const currentDate = new Date()

  // Main Pages
  const mainPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/book-a-call`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/case-studies`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/marketing`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/how-we-work`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/testimonials`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },

    {
      url: `${baseUrl}/hubspot-to-gohighlevel`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/clickfunnels-to-gohighlevel`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/ghl-agency-setup-service`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/kajabi-to-gohighlevel`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/mailchimp-to-gohighlevel`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/missed-call-text-back-setup`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/work-with-us`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ]

  const ghlCasestudy: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/case-studies/kajabi-to-gohighlevel-migration-nail-it`,
      lastModified: new Date('2026-12-15'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/case-studies/real-estate-agent-rebuild`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/case-studies/gohighlevel-account-migration-collective-travel-design`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/case-studies/gohighlevel-parent-saas-multi-crm-automation-energy-platform`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/case-studies/gohighlevel-website-setup-automation-fix`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/case-studies/gohighlevel-ai-automation-customer-management-marketing-agency`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/case-studies/gohighlevel-implementation-marketing-agency`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/case-studies/gohighlevel-multi-location-automation-property-website-real-estate`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/case-studies/gohighlevel-affiliate-management-automation-media-company`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  // GHL Services
  const ghlServices: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/services/gohighlevel-saas-mode`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/services/crm-setup`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/workflow-automation`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/website-development`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/funnel-development`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/campaign-automation`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/ai-chatbot`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/ai-voice-agent`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/calendar-booking`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/services/reputation-management`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    // {
    //   url: `${baseUrl}/services/gohighlevel-saas-mode`,
    //   lastModified: currentDate,
    //   changeFrequency: 'monthly',
    //   priority: 0.8,
    // },
    {
      url: `${baseUrl}/services/integrations`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/services/reporting`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/services/migration`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    // {
    //   url: `${baseUrl}/services/membership-sites`,
    //   lastModified: currentDate,
    //   changeFrequency: 'monthly',
    //   priority: 0.7,
    // },
    {
      url: `${baseUrl}/services/training`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/services/virtual-assistant`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/services/gohighlevel-for-coaches`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/services/gohighlevel-for-real-estate`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/services/hire-gohighlevel-experts`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ]

  // Marketing Services
  const marketingServices: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/marketing/seo`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/marketing/google-ads`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/marketing/meta-ads`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/marketing/tiktok-ads`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/marketing/social-media`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/marketing/content-creation`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/marketing/video-editing`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/marketing/graphic-design`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/marketing/brand-building`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/marketing/ai-marketing`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/marketing/lead-generation`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/marketing/email-marketing`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ]


  // Blog Posts
  const blogPosts: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/blog/hiring-custom-gohighlevel-crm-builder`,
      lastModified: new Date('2026-12-01'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/missed-call-recovery-system`,
      lastModified: new Date('2026-11-28'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/how-much-does-it-cost-to-hire-a-gohighlevel-expert`,
      lastModified: new Date('2026-11-26'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-voice-ai`,
      lastModified: new Date('2026-11-24'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/reduce-churn-gohighlevel-saas`,
      lastModified: new Date('2026-11-20'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/done-for-you-gohighlevel-saas-mode-setup`,
      lastModified: new Date('2026-11-18'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-features-that-save-money`,
      lastModified: new Date('2026-11-16'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/sync-gohighlevel-google-sheets`,
      lastModified: new Date('2026-11-12'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-ai-appointment-booking`,
      lastModified: new Date('2026-11-11'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/create-clickup-task-from-template-gohighlevel`,
      lastModified: new Date('2026-11-04'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-email-campaign-performance`,
      lastModified: new Date('2026-11-03'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-email-deliverability`,
      lastModified: new Date('2026-11-02'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-spf-dkim-dmarc`,
      lastModified: new Date('2026-10-30'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-email-domain-verification-failed`,
      lastModified: new Date('2026-10-29'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/connect-sending-domain-gohighlevel`,
      lastModified: new Date('2026-10-28'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/how-to-set-up-email-in-gohighlevel`,
      lastModified: new Date('2026-10-27'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-email-marketing`,
      lastModified: new Date('2026-10-26'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/law-firm-reviews-referrals-gohighlevel`,
      lastModified: new Date('2026-10-24'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/law-firm-lead-follow-up-gohighlevel`,
      lastModified: new Date('2026-10-23'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/law-firm-client-intake-gohighlevel`,
      lastModified: new Date('2026-10-22'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-vs-clio-grow`,
      lastModified: new Date('2026-10-21'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/notify-human-gohighlevel-conversation-ai`,
      lastModified: new Date('2026-10-20'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/shopify-to-gohighlevel-migration`,
      lastModified: new Date('2026-10-17'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/ecommerce-vip-program`,
      lastModified: new Date('2026-10-16'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-order-automation`,
      lastModified: new Date('2026-10-15'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/honeybook-vs-gohighlevel`,
      lastModified: new Date('2026-10-14'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-vs-dubsado`,
      lastModified: new Date('2026-10-12'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-ecommerce-upsell-cross-sell-automation`,
      lastModified: new Date('2026-10-07'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/highlevel-api-v1-deprecation`,
      lastModified: new Date('2026-10-06'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-ecommerce-customer-segmentation`,
      lastModified: new Date('2026-10-04'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-ecommerce-review-automation`,
      lastModified: new Date('2026-10-03'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-ecommerce-post-purchase-automation`,
      lastModified: new Date('2026-10-02'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-ecommerce-customer-retention`,
      lastModified: new Date('2026-10-01'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-shopify-integration`,
      lastModified: new Date('2026-09-30'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-abandoned-checkout`,
      lastModified: new Date('2026-09-29'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-ecommerce-store`,
      lastModified: new Date('2026-09-28'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-crm-for-ecommerce`,
      lastModified: new Date('2026-09-25'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-opportunity-workflow-not-triggering`,
      lastModified: new Date('2026-09-24'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-appointment-workflow-not-triggering`,
      lastModified: new Date('2026-09-23'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-form-submitted-workflow-not-triggering`,
      lastModified: new Date('2026-09-22'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-workflow-triggered-not-working`,
      lastModified: new Date('2026-09-21'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-imessage-mac-iphone`,
      lastModified: new Date('2026-09-18'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-workflow-reentry`,
      lastModified: new Date('2026-09-17'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-enrollment-history-execution-logs`,
      lastModified: new Date('2026-09-16'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-workflow-not-triggering`,
      lastModified: new Date('2026-09-15'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-for-small-business`,
      lastModified: new Date('2026-09-14'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/claude-code-vs-highlevel-ai-studio`,
      lastModified: new Date('2026-09-12'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/connect-clickup-to-gohighlevel`,
      lastModified: new Date('2026-09-10'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/kajabi-vs-gohighlevel`,
      lastModified: new Date('2026-09-09'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/what-a-gohighlevel-migration-service-migrates`,
      lastModified: new Date('2026-09-08'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/connect-zapier-to-gohighlevel`,
      lastModified: new Date('2026-09-02'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-automation`,
      lastModified: new Date('2026-09-30'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/is-gohighlevel-worth-it`,
      lastModified: new Date('2026-08-30'),
      changeFrequency: 'monthly',
      priority: 0.9, // High priority for review/decision content
    },
    {
      url: `${baseUrl}/blog/gohighlevel-agency-vs-freelancer`,
      lastModified: new Date('2026-08-22'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/nonprofit-crm-features`,
      lastModified: new Date('2026-08-22'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/best-crm-for-nonprofits`,
      lastModified: new Date('2026-08-20'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/best-crm-for-coaches`,
      lastModified: new Date('2026-08-19'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/is-gohighlevel-saas-business-legit`,
      lastModified: new Date('2026-08-16'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/how-to-choose-gohighlevel-saas-niche`,
      lastModified: new Date('2026-08-11'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-website-builder`,
      lastModified: new Date('2026-07-31'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-calendar-booking`,
      lastModified: new Date('2026-07-30'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/get-first-10-gohighlevel-saas-clients`,
      lastModified: new Date('2026-07-29'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-vs-keap-2026-comparison`,
      lastModified: new Date('2026-07-28'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/mailchimp-to-gohighlevel-migration`,
      lastModified: new Date('2026-07-22'),
      changeFrequency: 'monthly',
      priority: 0.7,  // P2 blog
    },
    {
      url: `${baseUrl}/blog/keap-to-gohighlevel-migration`,
      lastModified: new Date('2026-07-21'),
      changeFrequency: 'monthly',
      priority: 0.7,  // P2 blog
    },
    {
      url: `${baseUrl}/blog/salesforce-to-gohighlevel-migration`,
      lastModified: new Date('2026-07-20'),
      changeFrequency: 'monthly',
      priority: 0.8,  // P1 blog
    },
    {
      url: `${baseUrl}/blog/zoho-to-gohighlevel-migration`,
      lastModified: new Date('2026-07-18'),
      changeFrequency: 'monthly',
      priority: 0.8,  // P1 blog
    },
    {
      url: `${baseUrl}/blog/gohighlevel-india-agency`,
      lastModified: new Date('2026-07-17'),
      changeFrequency: 'monthly',
      priority: 0.9,  // P0 blog - high priority
    },
    {
      url: `${baseUrl}/blog/how-to-transfer-ghl-sub-account`,
      lastModified: new Date('2026-07-16'),
      changeFrequency: 'monthly',
      priority: 0.9,  // P0 blog - high priority
    },
    {
      url: `${baseUrl}/blog/a2p-10dlc-canadian-numbers`,
      lastModified: new Date('2026-07-15'),
      changeFrequency: 'monthly',
      priority: 0.6,  // P3 blog
    },
    {
      url: `${baseUrl}/blog/toll-free-vs-a2p-10dlc-gohighlevel`,
      lastModified: new Date('2026-07-14'),
      changeFrequency: 'monthly',
      priority: 0.7,  // P2 blog
    },
    {
      url: `${baseUrl}/blog/a2p-trust-score-mps`,
      lastModified: new Date('2026-07-13'),
      changeFrequency: 'monthly',
      priority: 0.7,  // P2 blog
    },
    {
      url: `${baseUrl}/blog/a2p-error-codes-explained`,
      lastModified: new Date('2026-07-11'),
      changeFrequency: 'monthly',
      priority: 0.7,  // P2 blog
    },
    {
      url: `${baseUrl}/blog/a2p-10dlc-fees-explained`,
      lastModified: new Date('2026-07-10'),
      changeFrequency: 'monthly',
      priority: 0.8,  // P1 blog
    },
    {
      url: `${baseUrl}/blog/a2p-registration-for-agencies`,
      lastModified: new Date('2026-07-07'),
      changeFrequency: 'monthly',
      priority: 0.8,  // P1 blog
    },
    {
      url: `${baseUrl}/blog/a2p-opt-in-language-templates`,
      lastModified: new Date('2026-07-04'),
      changeFrequency: 'monthly',
      priority: 0.8,  // P1 blog
    },
    {
      url: `${baseUrl}/blog/a2p-brand-rejected-fix`,
      lastModified: new Date('2026-07-03'),
      changeFrequency: 'monthly',
      priority: 0.8,  // P1 blog
    },
    {
      url: `${baseUrl}/blog/gohighlevel-for-nonprofits`,
      lastModified: new Date('2026-07-02'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/a2p-campaign-registration-guide`,
      lastModified: new Date('2026-07-01'),
      changeFrequency: 'monthly',
      priority: 0.9,  // P0 blog - high priority
    },
    {
      url: `${baseUrl}/blog/a2p-brand-registration-guide`,
      lastModified: new Date('2026-06-29'),
      changeFrequency: 'monthly',
      priority: 0.9,  // P0 blog - high priority
    },
    {
      url: `${baseUrl}/blog/what-is-a2p-10dlc`,
      lastModified: new Date('2026-06-27'),
      changeFrequency: 'monthly',
      priority: 0.9,  // P0 blog - high priority
    },
    {
      url: `${baseUrl}/blog/gohighlevel-funnel-builder`,
      lastModified: new Date('2026-06-24'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/how-to-use-gohighlevel`,
      lastModified: new Date('2026-06-22'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/a2p-campaign-rejected-fix`,
      lastModified: new Date('2026-06-21'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-ai-employee`,
      lastModified: new Date('2026-06-19'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-for-home-services`,
      lastModified: new Date('2026-06-18'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/saas-consolidation-gohighlevel-agency-playbook`,
      lastModified: new Date('2026-06-17'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/best-crm-to-migrate-to-gohighlevel`,
      lastModified: new Date('2026-06-16'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-vs-kartra`,
      lastModified: new Date('2026-06-15'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-migration-checklist`,
      lastModified: new Date('2026-06-12'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-saas-mode-setup`,
      lastModified: new Date('2026-06-11'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/consolidate-marketing-tools-gohighlevel`,
      lastModified: new Date('2026-06-10'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/what-is-ghl-migration`,
      lastModified: new Date('2026-06-09'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/why-agencies-switching-to-gohighlevel`,
      lastModified: new Date('2026-06-08'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-for-dentists`,
      lastModified: new Date('2026-06-06'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-vs-activecampaign`,
      lastModified: new Date('2026-06-05'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-alternatives`,
      lastModified: new Date('2026-06-04'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-for-coaches`,
      lastModified: new Date('2026-06-03'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/ghl-migration-mistakes`,
      lastModified: new Date('2026-06-01'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-vs-clickfunnels`,
      lastModified: new Date('2026-05-30'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    // May 2026 Blogs (Newest)
    {
      url: `${baseUrl}/blog/ghl-migration-timeline`,
      lastModified: new Date('2026-05-29'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/what-happens-ghl-sub-account-agency-closes`,
      lastModified: new Date('2026-05-28'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/ghl-sub-account-to-own-agency-account`,
      lastModified: new Date('2026-05-27'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/kajabi-to-gohighlevel-migration`,
      lastModified: new Date('2026-05-26'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-for-real-estate`,
      lastModified: new Date('2026-05-25'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/activecampaign-to-gohighlevel-migration`,
      lastModified: new Date('2026-05-24'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/clickfunnels-to-gohighlevel-migration`,
      lastModified: new Date('2026-05-23'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/hubspot-to-gohighlevel-migration`,
      lastModified: new Date('2026-05-22'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/ghl-white-label-saas-guide`,
      lastModified: new Date('2026-05-21'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-for-agencies`,
      lastModified: new Date('2026-05-20'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-white-label`,
      lastModified: new Date('2026-05-19'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-review`,
      lastModified: new Date('2026-05-18'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-vs-hubspot`,
      lastModified: new Date('2026-05-14'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-pricing`,
      lastModified: new Date('2026-05-13'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-conversational-ai-data-storage`,
      lastModified: new Date('2026-05-12'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/where-to-hire-gohighlevel-experts`,
      lastModified: new Date('2026-05-11'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/best-ghl-expert-agency`,
      lastModified: new Date('2026-05-09'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/how-to-create-gohighlevel-snapshot`,
      lastModified: new Date('2026-05-08'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-missed-call-text-back`,
      lastModified: new Date('2026-05-07'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/how-to-set-up-gohighlevel-workflow-automation`,
      lastModified: new Date('2026-05-06'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/what-is-gohighlevel`,
      lastModified: new Date('2026-05-02'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    // April 2026 Blogs
    {
      url: `${baseUrl}/blog/gohighlevel-funnel-builder-features`,
      lastModified: new Date('2026-04-07'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog/ghl-ai-workflows-lead-response`,
      lastModified: new Date('2026-04-01'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    // March 2026 Blogs
    {
      url: `${baseUrl}/blog/freelancer-to-ghl-saas-founder`,
      lastModified: new Date('2026-03-25'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog/ghl-lead-generation-strategies`,
      lastModified: new Date('2026-03-20'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog/ghl-pipeline-management`,
      lastModified: new Date('2026-03-15'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },

        // Issue #21 — 15 live blog posts missing from sitemap
    {
      url: `${baseUrl}/blog/buy-vs-custom-gohighlevel-snapshot`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/facebook-lead-ads-not-showing-in-gohighlevel`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-account-audit`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-client-onboarding-va-vs-white-label`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-consultant-vs-developer-vs-va`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-migration-cost`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-plan-for-saas-mode`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-voice-ai-pricing`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/gohighlevel-voice-ai-vs-vapi-vs-retell`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/sell-gohighlevel-to-local-businesses`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/take-over-unfinished-gohighlevel-setup`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/test-gohighlevel-appointment-reminders`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/test-gohighlevel-snapshot-before-client-launch`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/verify-migrated-deals-gohighlevel-pipeline-stages`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/white-label-gohighlevel-support-providers`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];




  // Legal Pages
  const legalPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: currentDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms-of-service`,
      lastModified: currentDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/refund-policy`,
      lastModified: currentDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]



  return [
    ...mainPages,
    ...ghlCasestudy,
    ...ghlServices,
    ...marketingServices,
    ...blogPosts,
    ...legalPages,
  ]
}