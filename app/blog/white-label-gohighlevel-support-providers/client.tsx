'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Copy,
  Linkedin,
  Twitter,
  BookOpen,
  Zap,
  MessageCircle,
  Phone,
  Image as ImageIcon,
  Rocket,
} from 'lucide-react';

const FAQS = [
  {
    q: 'Does GoHighLevel offer white-label support?',
    a: "No. As of December 2026, HighLevel's pricing page and help centre do not list a white-label support service. Its Premium Support add-on ($500 a month, available after 90 days) gives your agency priority tickets, a Technical Account Manager and a Slack channel, but it is support for the agency, not for your clients under your brand.",
  },
  {
    q: 'Can my sub-account clients contact HighLevel support directly?',
    a: "No. HighLevel states that only agency admins and agency users can access its support, and that location admins and location users cannot. Clients in sub-accounts do not see HighLevel's support button, so their questions come to your agency or to the white-label provider you choose.",
  },
  {
    q: 'Will my clients know support is outsourced?',
    a: 'Not if the provider works under your brand and you set it up carefully. Extendly, for example, states that its agents sign responses as your team. Check the reply signatures, the email domain replies send from, and where the knowledge base is hosted before you go live.',
  },
  {
    q: 'What is the difference between white-label support and a GoHighLevel VA?',
    a: "A white-label support desk covers your clients across set hours and channels, often 24/7, and usually handles many agencies' clients with a shared team. A dedicated GoHighLevel VA works a fixed number of hours inside your account and can handle support, builds or admin, but coverage is limited to the hours you buy.",
  },
  {
    q: 'What access does a white-label support provider need?',
    a: 'Only what the role requires. Create an individual user for each provider agent, use an Account-type user limited to the sub-accounts they support where practical, and never share your owner login or forward login codes. Remove access as soon as the engagement ends.',
  },
  {
    q: 'Can a white-label provider fix HighLevel bugs?',
    a: 'No. A provider can diagnose a problem, find workarounds and document it, but only HighLevel can fix platform bugs. Only validated agency admins or agency users can raise HighLevel support tickets, so agree in advance who files them and how your client is kept informed.',
  },
  {
    q: 'Is white-label support worth it for a small agency?',
    a: 'It depends on your client count, after-hours demand and in-house skills. With a handful of clients, an AI-first plan, a part-time VA or answering support yourself may be enough. As client numbers grow or clients expect evening and weekend answers, a dedicated support desk becomes easier to justify.',
  },
];

export default function WhiteLabelGHLSupportProvidersClient() {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = [
      'what-is',
      'why-agencies-need-it',
      'does-highlevel-offer',
      'four-types',
      'support-desks',
      'fulfilment-partners',
      'vas',
      'freelancers',
      'providers-compared',
      'ghl-scale-up',
      'extendly',
      'growthable',
      'hl-pro-tools',
      'white-label-agency-support',
      'e2m',
      'fusemate',
      'seahawk',
      'my-virtual-talent',
      'marketplaces',
      'which-service',
      'how-to-choose',
      'questions-to-ask',
      'cost',
      'red-flags',
      'diy',
      'faq',
    ];

    const handleScroll = () => {
      let currentSection = sections[0];
      for (const id of sections) {
        const element = document.getElementById(id);
        if (!element) continue;
        const rect = element.getBoundingClientRect();
        if (rect.top <= 180) {
          currentSection = id;
        } else {
          break;
        }
      }
      setActiveId(currentSection);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const tocItems = [
    { id: 'what-is', title: 'What is white-label GoHighLevel support?' },
    { id: 'why-agencies-need-it', title: 'Why agencies need it: HighLevel only supports agency admins and users' },
    { id: 'does-highlevel-offer', title: 'Does HighLevel offer white-label support itself?' },
    { id: 'four-types', title: 'The four types of white-label GoHighLevel providers' },
    { id: 'support-desks', title: 'White-label support desks' },
    { id: 'fulfilment-partners', title: 'Implementation and fulfilment partners' },
    { id: 'vas', title: 'Dedicated GoHighLevel virtual assistants' },
    { id: 'freelancers', title: 'Freelancers and marketplace agencies' },
    { id: 'providers-compared', title: 'White-label GoHighLevel support providers compared (checked December 2026)' },
    { id: 'ghl-scale-up', title: 'GHL Scale Up (publisher)' },
    { id: 'extendly', title: 'Extendly' },
    { id: 'growthable', title: 'Growthable' },
    { id: 'hl-pro-tools', title: 'HL Pro Tools' },
    { id: 'white-label-agency-support', title: 'White Label Agency Support' },
    { id: 'e2m', title: 'E2M Solutions' },
    { id: 'fusemate', title: 'Fusemate' },
    { id: 'seahawk', title: 'Seahawk Media' },
    { id: 'my-virtual-talent', title: 'MyVirtualTalent (Hire GoHighLevel VA)' },
    { id: 'marketplaces', title: 'Marketplaces (Upwork and Fiverr)' },
    { id: 'which-service', title: 'Which service offers scalable GoHighLevel agency support without losing brand control?' },
    { id: 'how-to-choose', title: 'How to choose a white-label GoHighLevel support partner' },
    { id: 'questions-to-ask', title: 'Questions to ask before you sign' },
    { id: 'cost', title: 'How much does white-label GoHighLevel support cost?' },
    { id: 'red-flags', title: 'Red flags when choosing a white-label provider' },
    { id: 'diy', title: 'Should you build your own support desk in GoHighLevel instead?' },
    { id: 'faq', title: 'Frequently asked questions' },
  ];

  const brandingVsSupport = [
    {
      heading: 'White-label branding',
      what: 'Putting your brand on HighLevel itself: custom domain, logo, branded desktop and mobile apps',
      who: 'You, using HighLevel\u2019s own settings',
      client: 'Nobody new',
      learn: 'Our guide on how to white-label GoHighLevel',
      learnHref: '/blog/gohighlevel-white-label',
    },
    {
      heading: 'White-label client support',
      what: 'A third party answers your clients\u2019 questions as your team',
      who: 'A support-desk provider or a VA',
      client: 'The provider, signing as you',
      learn: 'This article',
      learnHref: null,
    },
    {
      heading: 'White-label fulfilment',
      what: 'A third party builds and maintains funnels, workflows, snapshots and integrations behind your brand',
      who: 'An implementation or fulfilment partner',
      client: 'Usually you; the partner works behind the scenes',
      learn: 'This article and our guide to what a done-for-you SaaS mode setup includes',
      learnHref: '/blog/done-for-you-gohighlevel-saas-mode-setup',
    },
  ];

  const fourTypes = [
    {
      type: 'White-label support desk',
      what: 'Answer your clients\u2019 HighLevel questions as your team',
      who: 'Your clients',
      pricing: 'Monthly plan, by sub-account bracket or flat',
      best: 'Agencies with many clients who need fast, broad coverage',
      examples: 'Extendly, Growthable, HL Pro Tools, White Label Agency Support',
    },
    {
      type: 'Implementation and fulfilment partner',
      what: 'Build, fix and maintain accounts, funnels, workflows and snapshots',
      who: 'Mostly you',
      pricing: 'Hour blocks, flat monthly pod or fixed quote',
      best: 'Agencies that need delivery capacity or accounts built properly',
      examples: 'GHL Scale Up, E2M, Fusemate, Seahawk Media',
    },
    {
      type: 'Dedicated GoHighLevel virtual assistant',
      what: 'One person working inside your account for a set number of hours',
      who: 'You, and your clients if you assign it',
      pricing: 'Monthly hours plan',
      best: 'Agencies that want a named person on their team',
      examples: 'GHL Scale Up VA plans, MyVirtualTalent',
    },
    {
      type: 'Freelancers and marketplace agencies',
      what: 'Task or project work found on Upwork or Fiverr',
      who: 'You',
      pricing: 'Hourly or per project',
      best: 'One-off fixes and small budgets',
      examples: 'Individual sellers (not profiled)',
    },
  ];

  const providersTable = [
    {
      provider: 'GHL Scale Up (publisher)',
      type: 'Implementation partner + dedicated VA plans',
      channels: 'No client-facing support desk advertised',
      hours: 'VA: requests acknowledged \u201cwithin a few hours\u201d; standard tasks completed \u201cwithin the same business day\u201d',
      pricing: 'VA: $800 (20 h), $1,500 (40 h), $2,500 (160 h, full-time) per month; builds quoted per project',
      contract: 'VA: monthly, \u201cno long-term contracts\u201d, cancel anytime',
    },
    {
      provider: 'Extendly',
      type: 'Support desk + done-for-you onboarding',
      channels: 'Live chat, email, Zoom, ticketing, knowledge base, in-app tooltips',
      hours: '24/7; \u201c56s average first response\u201d',
      pricing: 'Not published on extendly.com',
      contract: 'Month-to-month; no annual contracts on individual services',
    },
    {
      provider: 'Growthable',
      type: 'Support desk (AI + human)',
      channels: 'Chat widget in each sub-account, tickets, Zoom, knowledge base, guided tours',
      hours: '\u201cTrue 24/7/365\u201d; setup in 1 to 2 business days; no response-time figure',
      pricing: 'Human support from $549/month (unlimited sub-accounts); AI from $197/month (up to 35 sub-accounts)',
      contract: '\u201cNo contracts\u201d',
    },
    {
      provider: 'HL Pro Tools',
      type: 'Support desk + support library',
      channels: '24/7 live chat; Slack access; daily calls; 1:1 help',
      hours: '24/7; no response-time figure found',
      pricing: 'Not readable on its site (demo booking only)',
      contract: 'Not published',
    },
    {
      provider: 'White Label Agency Support',
      type: 'VA-based support desk',
      channels: 'Email, chat, tickets; limited-period phone support',
      hours: '\u201c24/7 ticket-based support\u201d; no response-time figure',
      pricing: 'Not published (\u201ccontact us\u201d)',
      contract: 'Not published',
    },
    {
      provider: 'E2M Solutions',
      type: 'Implementation and maintenance partner',
      channels: 'Agency-facing: India-based team; email, Slack, Teams, Google Chat',
      hours: 'responses within 12 hours in the workweek',
      pricing: '$799 to $3,999/month in hour blocks',
      contract: 'No minimums or long-term contracts',
    },
    {
      provider: 'Fusemate',
      type: 'Flat-rate build, fix and support team',
      channels: 'Chat and project dashboard (agency-facing)',
      hours: 'US Central Time team; most standard requests completed in 24 to 48 hours',
      pricing: 'From $1,299/month',
      contract: 'Month-to-month after the first cycle; pause with 10 days\u2019 notice',
    },
    {
      provider: 'Seahawk Media',
      type: 'White-label development + maintenance',
      channels: 'Not published',
      hours: 'Not published',
      pricing: 'Not published for HighLevel',
      contract: 'Not published',
    },
    {
      provider: 'MyVirtualTalent',
      type: 'VA staffing with white-label support option',
      channels: 'Live chat, email, tickets, under your agency\u2019s name',
      hours: '\u201c24/7 availability\u201d; \u201c5-minute average response time\u201d',
      pricing: '$399/month (20 h); $799/month (40 h)',
      contract: 'Not published',
    },
  ];

  const situationTable = [
    {
      situation: 'Clients need 24/7 chat and tickets under your brand',
      type: 'White-label support desk',
      providers: 'Extendly, Growthable, HL Pro Tools, White Label Agency Support (all state 24/7 coverage)',
    },
    {
      situation: 'You need builds and fixes, not a help desk',
      type: 'Implementation and fulfilment partner',
      providers: 'GHL Scale Up, E2M, Fusemate, Seahawk Media',
    },
    {
      situation: 'SaaS-mode agency onboarding many small clients',
      type: 'Support desk with unlimited or high sub-account limits, after the SaaS setup is right',
      providers: 'Growthable (unlimited sub-accounts on its human plan), Extendly (done-for-you onboarding)',
    },
    {
      situation: 'Small budget or fewer than about 10 sub-accounts',
      type: 'AI-first desk, part-time VA, or marketplace help',
      providers: 'Growthable AI plan (from $197/month), MyVirtualTalent Starter ($399/month), marketplace freelancers',
    },
    {
      situation: 'No in-house technical team',
      type: 'A fulfilment partner plus a support desk, or a flat-rate pod',
      providers: 'Fusemate (unlimited tasks), E2M (hour blocks), combined with a support desk',
    },
    {
      situation: 'You want a named person inside your account',
      type: 'Dedicated GoHighLevel VA',
      providers: 'GHL Scale Up VA plans, MyVirtualTalent',
    },
  ];

  const tenCriteria = [
    {
      heading: 'Who actually answers your clients (and how they sign replies)',
      body: 'Ask whether the first responder is an AI agent or a person, at what point a human takes over, and whether agents reply under your agency\u2019s name. Ask which languages are covered if your clients are outside English-speaking markets.',
    },
    {
      heading: 'Channels and real hours of coverage',
      body: '\u201c24/7\u201d should come with named channels. Ask which channels are covered overnight and at weekends: live chat, tickets, email, phone or Zoom. Check time zones too. A team in India (such as E2M) and a team in US Central Time (such as Fusemate) will cover different parts of your clients\u2019 day.',
    },
    {
      heading: 'Response time vs resolution time',
      body: 'These measure different things. Extendly publishes a 56-second average first response, which measures how quickly someone replies. Fusemate publishes 24 to 48 hours to complete most standard requests, which measures how long it takes to finish the work. A fast first reply that leads to a three-day fix may frustrate clients more than a slower, complete answer. Ask for both figures, how they are measured, and whether they are averages or guarantees.',
    },
    {
      heading: 'Scope: what is included and what costs extra',
      body: 'Common support tasks include onboarding calls, \u201chow do I\u201d questions, phone number and email setup, and A2P registration for agencies. Builds, snapshot customisation, workflow repairs and integrations are often extra. Get a written list of what is included, what is billed separately, and what is out of scope.',
    },
    {
      heading: 'Escalation to HighLevel and bug handling',
      body: 'No third party can fix a HighLevel platform bug. Only validated agency admins and agency users can contact HighLevel support, and HighLevel states its agents cannot make changes to an agency account without the consent of a validated agency admin or agency user. Agree who files HighLevel tickets (a provider user on your agency account, or you), how the provider documents the issue, and how your client is kept informed. If HighLevel needs to look inside your account, an agency admin can grant time-bound access under Agency View \u2192 Settings \u2192 Company \u2192 Advanced Settings \u2192 Support Access, and revoke it immediately.',
    },
    {
      heading: 'Account access and security',
      body: 'HighLevel\u2019s guidance is to \u201cuse the least amount of access required for each user\u2019s responsibilities\u201d. An Agency-type user \u201ccan access all client accounts under the agency,\u201d while an Account-type user \u201ccan access only selected client accounts\u201d. Give each provider agent their own login, with an Account-type user limited to the sub-accounts they support wherever that is practical. Never share your agency owner login, and do not set up email forwarding that sends your security or login codes to a provider. Remove access the day the relationship ends.',
    },
    {
      heading: 'Pricing model and sub-account limits',
      body: 'Providers price in five ways: by sub-account bracket, flat with unlimited sub-accounts, by hour block, by flat monthly pod, or hourly. Work out what each would cost you at your current client count and at the count you expect in a year. A per-bracket plan that is cheap at 10 sub-accounts can become expensive at 50, while an hour block may run out in a busy onboarding month.',
    },
    {
      heading: 'Contracts, exit and data ownership',
      body: 'Month-to-month terms are common among the providers above, but check notice periods, minimum terms after any trial, and what happens to your knowledge base articles, macros and ticket history when you leave. Ask for an export in a usable format and confirm who owns content written for your brand.',
    },
    {
      heading: 'Check certification claims',
      body: 'Several providers describe themselves or their staff as HighLevel certified (E2M, Fusemate and Extendly, among those above). If certification matters to you, ask which certification, who holds it, and verify it in HighLevel\u2019s own directory of certified admins where possible. Certification shows platform knowledge. It does not prove support quality, response times or security practice, so use it as one signal among several.',
    },
    {
      heading: 'Onboarding, reporting and quality checks',
      body: 'Ask how long setup takes (Growthable states 1 to 2 business days), what the provider needs from you (snapshots, FAQs, account notes), and what you will see each month: ticket volumes, response and resolution times, satisfaction scores and recurring issues. Recurring issues are useful because they often point to build problems you can fix once.',
    },
  ];

  const signQuestions = [
    'Who answers my clients first, a person or AI, and when does a human take over?',
    'How do your replies sign off, and from which email domain do they send?',
    'Which channels are covered at 2 am on a Sunday?',
    'Where is your team based, and in which time zones do you work?',
    'What is your average first response time and average resolution time, and how are they measured?',
    'What is included in the monthly price, and what is billed separately?',
    'Do you help with A2P registrations, phone numbers and email deliverability?',
    'Who files HighLevel support tickets for platform bugs, and how is my client kept updated?',
    'What access do you need, as which user type, and for which sub-accounts?',
    'Will each agent have their own login?',
    'How does pricing change as I add sub-accounts?',
    'What is the minimum term and notice period?',
    'Who owns the knowledge base, macros and ticket history, and how do I export them?',
    'Which certifications do your staff hold, and can I verify them?',
    'What will your monthly report show me?',
  ];

  const costTable = [
    { provider: 'Growthable', price: 'From $197/month (AI); from $549/month (human)', buys: 'AI support up to 35 sub-accounts; human support with unlimited sub-accounts', model: 'Flat monthly' },
    { provider: 'MyVirtualTalent', price: '$399/month; $799/month', buys: '20 or 40 VA hours', model: 'Hours plan' },
    { provider: 'HighLevel Premium Support', price: '$500/month', buys: 'Priority support for your agency (not white-label, not for clients)', model: 'Add-on' },
    { provider: 'E2M Solutions', price: '$799 to $3,999/month', buys: '15 to 120 hours of white-label work', model: 'Hour blocks' },
    { provider: 'GHL Scale Up VA plans', price: '$800 to $2,500/month', buys: '20 to 160 hours with a dedicated GHL VA', model: 'Hours plan' },
    { provider: 'Fusemate', price: 'From $1,299/month', buys: 'Unlimited tasks with a dedicated PM', model: 'Flat pod' },
    { provider: 'Extendly, HL Pro Tools, White Label Agency Support, Seahawk Media', price: 'Not published', buys: 'Ask for a quote', model: 'Varies' },
  ];

  const redFlags = [
    'They ask for your agency owner login or forwarded 2FA codes. Individual user accounts with limited access are the safe alternative.',
    '\u201c24/7\u201d without named channels or staffing. Ask which channels are staffed overnight and by whom.',
    'No written scope. If it is unclear what is included, you will find out during a client emergency.',
    'No exit or data terms. You should be able to leave with your knowledge base and ticket history.',
    'Certification you cannot verify. Ask for names and check them.',
    '\u201cBest provider\u201d lists without disclosure. Some ranking articles are sponsored, affiliate-funded or written by a provider. Check who wrote the list and whether it says so.',
  ];

  const ProjectHelpCard = () => (
    <div className="bg-[#0B1628] rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#2A3F5F]">
      <div className="text-xl font-bold text-white mb-2 flex justify-center">Project Help</div>
      <p className="text-[15px] text-white/60 leading-relaxed mb-4">Get quick guidance for your agency build.</p>
      <Link
        href="/book-a-call"
        className="flex items-center justify-center gap-2 w-full bg-[#F8D000] text-[#0B1421] font-bold py-2.5 rounded-lg text-sm hover:bg-[#FFE44D] hover:shadow-lg transition-all duration-200"
      >
        Book a 30 min Free Call
        <ArrowRight className="w-3 h-3" />
      </Link>
    </div>
  );

  return (
    <>
      <div className="fixed top-0 left-0 h-1 bg-[#0E9BF0] z-50 transition-all duration-100" id="progress-bar" />

      <nav className="bg-[#F8F9FB] border-b border-[#DDE1E9] py-3 px-4 md:px-6">
        <div className="max-w-[1080px] mx-auto flex items-center gap-2 text-xs md:text-sm text-[#5C6880] overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-[#0E9BF0] transition-colors">Home</Link>
          <ArrowRight className="w-3 h-3 text-[#96A0B5]" />
          <Link href="/blog" className="hover:text-[#0E9BF0] transition-colors">Blog</Link>
          <ArrowRight className="w-3 h-3 text-[#96A0B5]" />
          <span className="text-[#1A2236] font-medium">White-Label GoHighLevel Support Providers</span>
        </div>
      </nav>

      <section className="bg-[#0B1628] py-12 md:py-[72px] px-4 md:px-6 relative overflow-hidden">
        <div className="absolute -top-[120px] -right-[120px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(14,155,240,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute -bottom-[80px] -left-[80px] w-[360px] h-[360px] bg-[radial-gradient(circle,rgba(37,201,125,0.08)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">Hire Guide</span>
            <span className="bg-[rgba(37,201,125,0.15)] text-[#25C97D] text-[11px] font-semibold px-2.5 py-1 rounded-full">White Label</span>
            <span className="bg-[rgba(248,208,0,0.15)] text-[#F8D000] text-[11px] font-semibold px-2.5 py-1 rounded-full">Agency</span>
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">2026</span>
          </div>

          <h1 className="text-[clamp(28px,6vw,46px)] font-extrabold leading-[1.2] md:leading-[1.15] text-white mb-4 md:mb-5 tracking-[-0.02em]">
            Best White-Label GoHighLevel Support Providers for Agencies (2026 Comparison)
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
              <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-sm font-medium text-white">GHL Scale Up Team</div>
              <div className="text-xs text-white/50">Provider details last checked: 2 December 2026</div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 md:p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-[#F8D000]" />
              <span className="text-xs font-bold uppercase tracking-wider text-white/60">Short Answer</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              White-label GoHighLevel support is a service where a third party answers your agency&rsquo;s clients about HighLevel under your brand, by chat, ticket, email or video call. Agencies need it because HighLevel only supports agency admins and agency users, not the clients inside sub-accounts. Providers fall into four types: support desks, implementation and fulfilment partners, dedicated virtual assistants, and freelancers. Every provider fact below comes from the provider&rsquo;s own website, checked on 2 December 2026.
            </p>
          </div>

          <div className="bg-[rgba(248,208,0,0.12)] border border-[rgba(248,208,0,0.3)] rounded-xl p-5 md:p-6 mb-6">
            <p className="text-sm text-white/85 leading-relaxed">
              <strong className="text-[#F8D000]">Publisher disclosure.</strong> GHL Scale Up publishes this guide. We list ourselves first so you know who we are, not because we rank ourselves above others. We are an implementation partner, not a 24/7 support desk, and we say so in our own entry. This article contains no affiliate links, and no provider paid to be included.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/book-a-call"
              className="group inline-flex items-center gap-2 bg-[#F8D000] text-[#0B1421] font-bold px-6 py-3 rounded-lg hover:bg-[#FFE44D] transition-all hover:shadow-lg hover:scale-105"
            >
              <Rocket className="w-4 h-4" />
              Book a Free Call
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#providers-compared"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20"
            >
              See the Comparison
              <ChevronDown className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-10 md:py-10">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8 md:gap-12 items-start">

          <aside className="hidden lg:block lg:sticky lg:top-20 h-fit transition-all duration-300 ease-out order-1">
            <div className="mb-6"><ProjectHelpCard /></div>

            <nav className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="text-xs font-bold tracking-wider uppercase text-[#5C6880] mb-4 flex items-center gap-2">
                <BookOpen className="w-3 h-3" />
                In This Guide
              </div>
              <ul className="space-y-0.5 max-h-[calc(100vh-200px)] overflow-y-auto pr-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-[#DDE1E9] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent hover:[&::-webkit-scrollbar-thumb]:bg-[#96A0B5]">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollToHeading(item.id)}
                      className={`block w-full text-left text-xs md:text-sm py-2 px-3 rounded transition-all duration-200 ${activeId === item.id
                        ? 'bg-[#0E9BF0] text-white font-medium shadow-sm'
                        : 'text-[#5C6880] hover:text-[#0E9BF0] hover:bg-white'
                        }`}
                    >
                      <span className="flex items-start gap-2">
                        {activeId === item.id && (
                          <span className="w-1.5 h-1.5 bg-white rounded-full flex-shrink-0 mt-1.5" />
                        )}
                        <span className="flex-1">{item.title}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="bg-[#0B1628] rounded-xl p-5 shadow-sm mt-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
                  <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">GHL Scale Up Team</div>
                  <div className="text-xs text-white/50">GoHighLevel Expert Agency</div>
                </div>
              </div>
              <p className="text-xs text-white/60 leading-relaxed mb-3">
                5+ years GHL experience &middot; 200+ systems built globally. We implement GoHighLevel for agencies and service businesses.
              </p>
              <Link href="https://www.ghlscaleup.com" className="text-[#0E9BF0] text-xs hover:underline">ghlscaleup.com</Link>
            </div>

            <div className="bg-white border border-[#DDE1E9] rounded-xl p-4 shadow-sm mt-4">
              <div className="text-xs font-semibold text-[#5C6880] mb-3 uppercase tracking-wide">Share this guide</div>
              <div className="flex gap-2 flex-wrap">
                <a href="https://www.linkedin.com/company/ghl-scale-up" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-semibold bg-[#0A66C2] text-white px-3 py-1.5 rounded-md hover:opacity-85 transition-all">
                  <Linkedin className="w-3 h-3" /> LinkedIn
                </a>
                <a href="https://x.com/GHLScaleUp" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-semibold bg-black text-white px-3 py-1.5 rounded-md hover:opacity-85 transition-all">
                  <Twitter className="w-3 h-3" /> X
                </a>
                <button
                  onClick={() => navigator.clipboard.writeText(window.location.href)}
                  className="flex items-center gap-1.5 text-xs font-semibold bg-[#F0F2F5] text-[#1A2236] px-3 py-1.5 rounded-md hover:bg-[#DDE1E9] transition-colors"
                >
                  <Copy className="w-3 h-3" /> Copy link
                </button>
              </div>
            </div>
          </aside>

          <main className="min-w-0 order-2">

            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-5 md:p-6 mb-8 lg:hidden">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-4 h-4 text-[#0E9BF0]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#5C6880]">What&rsquo;s in this guide</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                {tocItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToHeading(item.id)}
                    className="text-left text-sm text-[#5C6880] hover:text-[#0E9BF0] transition-colors py-1"
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:hidden mb-8"><ProjectHelpCard /></div>

            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              If you run an agency or a SaaS-mode business on HighLevel, your clients will eventually message you at 9 pm on a Sunday asking why their calendar stopped syncing or why their A2P registration was rejected. You can answer those messages yourself, hire for it, or hand it to a partner who answers as your team.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              This guide explains what each option really covers, compares the providers that rank for white-label GHL support, and gives you the questions, security rules and contract terms to check before you sign.
            </p>

            <h2 id="what-is" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What is white-label GoHighLevel support?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              White-label GoHighLevel support means someone outside your agency handles your clients&rsquo; HighLevel questions while appearing to be part of your team. Replies are signed with your agency&rsquo;s name, help articles sit on your domain or inside your branded app, and clients never need to know another company is involved.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The phrase &ldquo;white label&rdquo; is used for three different services in the GoHighLevel world, and providers often blur them. Knowing which one you need will narrow your shortlist quickly.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]"></th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">White-label branding</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">White-label client support</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">White-label fulfilment</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#DDE1E9]">
                    <td className="p-3 text-[#1A2236] font-medium align-top">What it is</td>
                    {brandingVsSupport.map((b) => (
                      <td key={b.heading} className="p-3 text-[#5C6880] align-top">{b.what}</td>
                    ))}
                  </tr>
                  <tr className="border-b border-[#DDE1E9]">
                    <td className="p-3 text-[#1A2236] font-medium align-top">Who does it</td>
                    {brandingVsSupport.map((b) => (
                      <td key={b.heading} className="p-3 text-[#5C6880] align-top">{b.who}</td>
                    ))}
                  </tr>
                  <tr className="border-b border-[#DDE1E9]">
                    <td className="p-3 text-[#1A2236] font-medium align-top">Who talks to your client</td>
                    {brandingVsSupport.map((b) => (
                      <td key={b.heading} className="p-3 text-[#5C6880] align-top">{b.client}</td>
                    ))}
                  </tr>
                  <tr className="last:border-b-0">
                    <td className="p-3 text-[#1A2236] font-medium align-top">Where to learn more</td>
                    {brandingVsSupport.map((b) => (
                      <td key={b.heading} className="p-3 text-[#5C6880] align-top">
                        {b.learnHref ? (
                          <Link href={b.learnHref} className="text-[#0E9BF0] hover:underline">{b.learn}</Link>
                        ) : (
                          b.learn
                        )}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              White-label branding and SaaS mode are what make a client see your platform instead of HighLevel. If you are still deciding how to package HighLevel as your own product, start with our primer on{' '}
              <Link href="/blog/ghl-white-label-saas-guide" className="text-[#0E9BF0] hover:underline">white-label SaaS on GoHighLevel</Link>{' '}
              and our guide to{' '}
              <Link href="/blog/how-to-create-gohighlevel-snapshot" className="text-[#0E9BF0] hover:underline">how to white-label GoHighLevel</Link>. Support and fulfilment are the people behind that platform.
            </p>

            <h2 id="why-agencies-need-it" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Why agencies need it: HighLevel only supports agency admins and users
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              HighLevel&rsquo;s help centre is explicit: &ldquo;Only Agency Admins/Users Can Access HighLevel Support,&rdquo; and &ldquo;location admins and location users will NOT be able to access HighLevel support&rdquo; (HighLevel, 24/7 Customer Support Options, updated 3 August 2026). Location users do not even see the support button. HighLevel&rsquo;s phone line validates every caller as an agency admin and will not serve anyone else.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              In practice, this means every question from every client in every sub-account lands on your agency. With five clients, that is manageable. With fifty clients on a SaaS plan, it becomes a second business: answering chats, running onboarding calls, troubleshooting phone numbers and A2P registrations, and deciding which problems are HighLevel bugs that need a ticket. That workload is what white-label support providers exist to absorb.
            </p>
            <div className="my-8 rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/blog/white-label-gohighlevel-support-providers.png"
                alt="How white-label GoHighLevel support sits between HighLevel, the agency and its clients"
                width={1200}
                height={675}
                className="w-full h-auto object-cover"
                sizes="(max-width: 768px) 100vw, 800px"
              />
            </div>

            <h2 id="does-highlevel-offer" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Does HighLevel offer white-label support itself?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              No. As of 2 December 2026, HighLevel&rsquo;s pricing page and help centre do not list a white-label support service.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              What HighLevel does sell is Premium Support: $500 a month (or annual billing), available once you have completed 90 days with HighLevel. It includes priority ticket handling, a dedicated Technical Account Manager, a dedicated Slack channel for urgent needs and quarterly business reviews (HighLevel, Upgrade to Premium Customer Support, updated 24 August 2026). It is support for your agency. The help article does not mention white-labelling or answering sub-account clients.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Agencies have asked for it. A &ldquo;White Label Support&rdquo; request on HighLevel&rsquo;s ideas board, first posted on 9 March 2023, had 324 votes on 2 December 2026 and showed no status or official response (HighLevel ideas board). Until that changes, client-facing support under your brand comes from you or a partner.
            </p>

            <h2 id="four-types" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              The four types of white-label GoHighLevel providers
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Most &ldquo;best provider&rdquo; lists rank build agencies, support desks and virtual assistants against each other as if they sell the same thing. They don&rsquo;t. Decide which type you need first, then compare providers within that type.
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Type</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What they do</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Who they talk to</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Typical pricing model</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Best for</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Examples in this guide</th>
                  </tr>
                </thead>
                <tbody>
                  {fourTypes.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.type}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.what}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.who}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.pricing}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.best}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.examples}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="support-desks" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">White-label support desks</h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A support desk answers your clients directly. The providers in this group describe live chat inside sub-accounts, ticketing, email, scheduled Zoom calls and a branded knowledge base, and most state 24/7 coverage. They are built for volume: lots of &ldquo;how do I&hellip;&rdquo; questions, onboarding help and first-line troubleshooting. They usually do not take on large builds, and none of them can fix a HighLevel platform bug. They can only diagnose it and help you escalate it.
            </p>

            <h2 id="fulfilment-partners" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">Implementation and fulfilment partners</h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If you need someone to{' '}
              <Link href="/services/hire-gohighlevel-experts" className="text-[#0E9BF0] hover:underline">hire as a white-label GoHighLevel expert</Link>{' '}
              to build client accounts, snapshots, workflows and integrations, you need a fulfilment partner rather than a help desk. These partners typically work through you (by email, Slack or a project dashboard) rather than talking to your clients. Some also offer ongoing maintenance, which overlaps with support but is not the same as answering client chats around the clock. A{' '}
              <Link href="/services/hire-gohighlevel-experts" className="text-[#0E9BF0] hover:underline">GoHighLevel setup service for agencies</Link>{' '}
              is the right first step when accounts are messy, because a support desk cannot compensate for a broken build.
            </p>

            <h2 id="vas" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">Dedicated GoHighLevel virtual assistants</h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A dedicated GoHighLevel virtual assistant is a person assigned to your account for a fixed number of hours a month. You can point a VA at a support inbox, at builds, or at admin work. The trade-off is coverage: a 20-hour or 40-hour plan cannot answer clients around the clock, so ask exactly how any &ldquo;24/7&rdquo; promise is staffed. If you want a named person who learns your accounts, see our{' '}
              <Link href="/services/virtual-assistant" className="text-[#0E9BF0] hover:underline">dedicated GoHighLevel virtual assistant</Link>{' '}
              plans.
            </p>

            <h2 id="freelancers" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">Freelancers and marketplace agencies</h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Upwork and Fiverr list many HighLevel freelancers and small agencies, some offering &ldquo;white-label&rdquo; onboarding or support. They can be flexible and inexpensive for defined tasks, but published response times, coverage hours and security practices are rare, and quality varies widely. If you are weighing a freelancer against an agency, our comparison of{' '}
              <Link href="/blog/gohighlevel-agency-vs-freelancer" className="text-[#0E9BF0] hover:underline">GoHighLevel agency vs freelancer</Link>{' '}
              covers the trade-offs.
            </p>

            <h2 id="providers-compared" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              White-label GoHighLevel support providers compared (checked December 2026)
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The table below summarises what each provider publishes about itself. Every figure is provider-stated and was read on the provider&rsquo;s own website on 2 December 2026. &ldquo;Not published&rdquo; means we could not find it on the provider&rsquo;s pages, not that the provider does not offer it. The order is not a ranking.
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Provider</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Type</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">White-label client channels</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Hours and response (provider-stated)</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Published pricing</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Contract terms</th>
                  </tr>
                </thead>
                <tbody>
                  {providersTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.provider}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.type}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.channels}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.hours}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.pricing}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.contract}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="ghl-scale-up" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">GHL Scale Up (publisher)</h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What we sell:</strong> GoHighLevel implementation for agencies. Agencies come to us for GHL infrastructure, client delivery systems, and SaaS or white-label builds. We also offer dedicated GoHighLevel virtual assistant plans: $800 a month for 20 hours, $1,500 for 40 hours and $2,500 for a full-time VA (160 hours), all monthly with no long-term contracts. Our VA page states that task requests are acknowledged within a few hours and standard tasks are completed within the same business day. Monthly support plans are available for ongoing optimisation after a build.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What we don&rsquo;t currently offer:</strong> a 24/7 desk that answers your clients by chat, ticket or phone under your brand. If that is the gap you need to fill, compare the support desks below.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">Best fit:</strong> agencies whose accounts need to be built or rebuilt properly before adding a support layer, or who want a dedicated person working inside the agency account. See{' '}
              <Link href="/services/hire-gohighlevel-experts" className="text-[#0E9BF0] hover:underline">GoHighLevel implementation for agencies</Link>.
            </p>

            <h2 id="extendly" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">Extendly</h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What they sell:</strong> a white-label support desk plus done-for-you onboarding and snapshots. Extendly states that support runs &ldquo;24 hours a day, 7 days a week&rdquo; by in-app live chat, email, Zoom, ticketing, a knowledge base and in-app tooltips, and that &ldquo;our agents sign responses as your team.&rdquo; It publishes a &ldquo;56s average first response&rdquo; (a monthly average) and says &ldquo;every agent is HighLevel Certified.&rdquo;
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">Pricing and contract:</strong> extendly.com does not publish current prices. An older landing page shows plan prices beside an expired seasonal sale banner, so we have not quoted them. Extendly states there are &ldquo;no annual contracts required on individual services.&rdquo;
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">Ask them:</strong> your current price for your sub-account count, and average resolution time (not just first response). Source: extendly.com.
            </p>

            <h2 id="growthable" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">Growthable</h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What they sell:</strong> white-label support combining AI and human agents, plus onboarding, A2P help, VAs and software. Growthable describes a white-label chat widget in each sub-account, tickets, Zoom, a knowledge base and guided tours, with &ldquo;true 24/7/365&rdquo; coverage and setup in 1 to 2 business days.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">Pricing and contract:</strong> human support &ldquo;from $549/month&rdquo; with unlimited sub-accounts; an AI plan from $197/month for up to 35 sub-accounts; a 7-day trial; &ldquo;no contracts.&rdquo;
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">Ask them:</strong> which questions the AI answers and when a human takes over, and response and resolution times, which it does not publish. Source: growthable.io.
            </p>

            <h2 id="hl-pro-tools" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">HL Pro Tools</h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What they sell:</strong> white-label support and a support library. Its pages describe &ldquo;24/7 Live Chat,&rdquo; &ldquo;Direct access in Slack,&rdquo; &ldquo;Daily Mastery Calls&rdquo; and &ldquo;On-Demand 1:1 Help,&rdquo; and its site also refers to done-for-you support and backend management.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">Pricing and contract:</strong> we could not read pricing or contract terms on its site on 2 December 2026; the pages we reached offered only demo booking. No response-time figure was found.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">Ask them:</strong> price by sub-account count, contract length, whether chat agents reply under your brand, and who staffs the 24/7 coverage. Source: hlprotools.com.
            </p>

            <h2 id="white-label-agency-support" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">White Label Agency Support</h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What they sell:</strong> a VA-based white-label support desk operated by ISUREMEDIA PVT. LTD., covering email, chat and tickets, with &ldquo;limited-period phone call support&rdquo; and &ldquo;24/7 ticket-based support.&rdquo; The site states it is not affiliated with HighLevel, Inc.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">Pricing and contract:</strong> not published; the site asks you to contact them. No response time or contract terms were found.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">Ask them:</strong> what &ldquo;24/7 ticket-based&rdquo; means for live chat, response times, pricing and notice period. Source: whitelabelagencysupport.com.
            </p>

            <h2 id="e2m" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">E2M Solutions</h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What they sell:</strong> white-label GoHighLevel implementation and maintenance in monthly hour blocks. E2M works with your agency through email, Slack, Teams or Google Chat rather than talking to your clients. Its team is based in India, with project managers available until 11 am to 12 pm US Eastern, and it states &ldquo;responses within 12 hours during the workweek.&rdquo; It states that &ldquo;E2M is a Certified GoHighLevel Admin.&rdquo;
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">Pricing and contract:</strong> Starter $799 (15 to 20 hours), Standard $1,299 (30 to 35 hours), Pro $2,099 (50 to 60 hours) and Advanced $3,999 (100 to 120 hours) per month, with &ldquo;no minimums, no long-term contracts.&rdquo;
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">Ask them:</strong> whether unused hours roll over and how urgent fixes outside Indian working hours are handled. Source: e2msolutions.com.
            </p>

            <h2 id="fusemate" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">Fusemate</h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What they sell:</strong> a flat-rate white-label team (a &ldquo;POD&rdquo;) that builds, fixes and supports HighLevel accounts, with unlimited tasks and a dedicated project manager. Its team works in US Central Time, and it states that &ldquo;most standard requests are completed within 24 to 48 hours.&rdquo; It describes itself as a &ldquo;Certified Go High Level Consultant.&rdquo;
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">Pricing and contract:</strong> &ldquo;starting from just $1299/month,&rdquo; with a 14-day money-back guarantee; month-to-month, cancellable after the first cycle, with the option to pause on 10 days&rsquo; notice.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">Ask them:</strong> how many tasks run at once, what counts as &ldquo;standard,&rdquo; and whether anyone talks to your clients directly. Source: fusemate.io.
            </p>

            <h2 id="seahawk" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">Seahawk Media</h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What they sell:</strong> white-label GoHighLevel development for agencies, including &ldquo;Ongoing Technical Support &amp; Maintenance.&rdquo;
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">Pricing and contract:</strong> the HighLevel service page does not publish pricing, hours, channels or contract terms. (Its published hourly rate applies to its WordPress service, not HighLevel.)
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">Ask them:</strong> for all of the above in writing before comparing. Source: seahawkmedia.com.
            </p>

            <h2 id="my-virtual-talent" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">MyVirtualTalent (Hire GoHighLevel VA)</h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What they sell:</strong> GoHighLevel virtual assistants with a white-label support option. It states that &ldquo;support goes out under your agency&rsquo;s name&rdquo; by live chat, email and ticket system, and publishes &ldquo;24/7 availability&rdquo; and a &ldquo;5-minute average response time.&rdquo;
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">Pricing and contract:</strong> Starter $399/month (20 hours) and Growth $799/month (40 hours); a higher plan&rsquo;s price is not shown. Contract terms were not found.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">Ask them:</strong> how 24/7 coverage works on a 20- or 40-hour plan, and whether the response-time figure applies to your plan. Source: hiregohighlevelva.com.
            </p>

            <h2 id="marketplaces" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">Marketplaces (Upwork and Fiverr)</h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Marketplaces are useful for defined, one-off work such as cleaning up a messy CRM setup or building a single funnel. We have not profiled individual sellers because their offers change frequently and rarely publish coverage hours, response times or security practices. If you hire this way, use the vetting questions below and our guide on{' '}
              <Link href="/blog/where-to-hire-gohighlevel-experts" className="text-[#0E9BF0] hover:underline">how to vet a GoHighLevel expert</Link>.
            </p>

            <h2 id="which-service" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Which service offers scalable GoHighLevel agency support without losing brand control?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The right choice depends on what you are short of: answers for clients, build capacity, or a person on your team. Use the situation that best describes your agency.
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Your situation</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Provider type to look at first</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Providers whose published offer fits</th>
                  </tr>
                </thead>
                <tbody>
                  {situationTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.situation}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.type}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.providers}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              <strong className="text-[#1A2236]">What &ldquo;brand control&rdquo; means in practice.</strong> Scaling support without losing control of your brand comes down to four checks:
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Who signs replies.</strong> Replies should carry your agency&rsquo;s name and your agents&rsquo; display names, not the provider&rsquo;s.</li>
              <li><strong className="text-[#1A2236]">Whose domain emails come from.</strong> Ticket and email replies should send from your domain.</li>
              <li><strong className="text-[#1A2236]">Whose knowledge base it is.</strong> Help articles should sit on your domain or inside your branded app, and you should be able to keep them if you leave.</li>
              <li><strong className="text-[#1A2236]">Who owns the history.</strong> Ticket history, macros and saved replies are your client records. Agree in writing that you can export them.</li>
            </ul>

            <h2 id="how-to-choose" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to choose a white-label GoHighLevel support partner
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              These ten criteria cover what agencies most often regret not checking. For each one, ask for the answer in writing.
            </p>
            <div className="space-y-4 mb-6">
              {tenCriteria.map((c, idx) => (
                <div key={idx}>
                  <h3 className="text-base md:text-lg font-bold text-[#1C2E4A] mb-2">{c.heading}</h3>
                  <p className="text-sm md:text-base text-[#5C6880] leading-relaxed">{c.body}</p>
                </div>
              ))}
            </div>

            <h2 id="questions-to-ask" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Questions to ask before you sign
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Use this checklist on every shortlisted provider.
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9] w-12">#</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Question</th>
                  </tr>
                </thead>
                <tbody>
                  {signQuestions.map((q, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{idx + 1}</td>
                      <td className="p-3 text-[#5C6880] align-top">{q}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="cost" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How much does white-label GoHighLevel support cost?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Published prices range from under $200 a month for an AI-first plan to several thousand dollars a month for large hour blocks. The table lists only prices the providers publish, as of 2 December 2026.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Provider</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Published price</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What it buys</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Pricing model</th>
                  </tr>
                </thead>
                <tbody>
                  {costTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.provider}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.price}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.buys}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.model}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The main cost drivers are the number of sub-accounts, whether humans or AI answer first, the hours of coverage, whether builds and fixes are included, and contract length. Compare total cost against what the same coverage would cost to staff in-house. For build and consulting rates, see our breakdown of{' '}
              <Link href="/blog/how-much-does-it-cost-to-hire-a-gohighlevel-expert" className="text-[#0E9BF0] hover:underline">the cost of hiring a GoHighLevel expert</Link>.
            </p>

            <h2 id="red-flags" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Red flags when choosing a white-label provider
            </h2>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              {redFlags.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <h2 id="diy" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Should you build your own support desk in GoHighLevel instead?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Building support in-house makes sense when you have a small number of clients, someone on your team who knows HighLevel well, and clients who mostly need help during business hours. HighLevel gives you the building blocks: the Conversations inbox, a chat widget, forms for ticket intake, workflows to route and acknowledge requests, and a knowledge base or course area for help articles.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The trade-offs are coverage and focus. One skilled person cannot cover nights and weekends, and every hour spent answering &ldquo;how do I&rdquo; questions is an hour not spent on client delivery. Many agencies start in-house, then add a support desk when client numbers or after-hours demand grow. If your real problem is a messy CRM setup that generates support requests, fix the build first: troubleshooting help for a broken account is a project, not ongoing support.
            </p>

            <h2 id="faq" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-6">
              Frequently asked questions
            </h2>
            <div className="space-y-3">
              {FAQS.map((faq, index) => (
                <details key={index} className="group border-b border-[rgba(28,35,33,0.08)]">
                  <summary className="flex justify-between items-center cursor-pointer list-none py-4 text-[0.92rem] font-semibold text-[#1A2236] hover:text-[#0E9BF0] transition-colors">
                    {faq.q}
                    <ChevronDown className="w-4 h-4 text-[#8A9BB0] transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="text-sm text-[#5C6880] leading-relaxed pb-4">{faq.a}</p>
                </details>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#DDE1E9]">
              <h3 className="text-base font-bold text-[#1A2236] mb-4">Sources</h3>
              <ul className="space-y-2 text-sm text-[#5C6880] list-disc list-inside">
                <li>HighLevel: 24/7 Customer Support Options (modified 3 Aug 2026)</li>
                <li>HighLevel: Upgrade to Premium Customer Support (modified 24 Aug 2026)</li>
                <li>HighLevel: How to Enable Support Access (modified 1 Jun 2026)</li>
                <li>HighLevel: Manage Agency User Roles and Permissions (modified 10 Nov 2026)</li>
                <li>HighLevel: User Access (modified 23 Nov 2026)</li>
                <li>HighLevel ideas board: White Label Support request (posted 9 Mar 2023)</li>
                <li>Provider pages: extendly.com, growthable.io, hlprotools.com, whitelabelagencysupport.com, e2msolutions.com, fusemate.io, seahawkmedia.com, hiregohighlevelva.com</li>
              </ul>
              <p className="text-xs text-[#5C6880] leading-relaxed mt-4">
                Provider details last checked: 2 December 2026. Providers change their offers often; check each provider&rsquo;s website before you buy. The article is general information, not legal advice.
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#0B1628] to-[#1C2E4A] rounded-xl p-6 text-center my-6">
              <p className="text-white/80 text-sm mb-4 max-w-lg mx-auto">
                <strong className="text-white">Still have questions about white-label GoHighLevel support?</strong>
              </p>
              <p className="text-white/60 text-sm mb-4 max-w-lg mx-auto">
                Talk to our GHL experts directly. We&rsquo;re here to help.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/book-a-call" className="inline-flex items-center gap-2 bg-[#F8D000] text-[#0B1421] font-bold px-6 py-3 rounded-lg hover:bg-[#FFE44D] transition-all">
                  <MessageCircle className="w-4 h-4" />
                  Book a Call
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20">
                  <Phone className="w-4 h-4" />
                  Get in Touch
                </Link>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DDE1E9]">
              <h3 className="text-base font-bold text-[#1A2236] mb-4">Related Articles in This Series</h3>
              <div className="flex flex-wrap gap-3">
                <Link href="/blog/gohighlevel-white-label" className="text-sm text-[#0E9BF0] hover:underline">How to White-Label GoHighLevel &rarr;</Link>
                <Link href="/blog/ghl-white-label-saas-guide" className="text-sm text-[#0E9BF0] hover:underline">White-Label SaaS on GoHighLevel &rarr;</Link>
                <Link href="/blog/done-for-you-gohighlevel-saas-mode-setup" className="text-sm text-[#0E9BF0] hover:underline">Done-For-You SaaS Mode Setup &rarr;</Link>
                <Link href="/blog/gohighlevel-agency-vs-freelancer" className="text-sm text-[#0E9BF0] hover:underline">Agency vs Freelancer &rarr;</Link>
                <Link href="/blog/where-to-hire-gohighlevel-experts" className="text-sm text-[#0E9BF0] hover:underline">Where to Hire GoHighLevel Experts &rarr;</Link>
                <Link href="/blog/how-much-does-it-cost-to-hire-a-gohighlevel-expert" className="text-sm text-[#0E9BF0] hover:underline">Cost to Hire a GoHighLevel Expert &rarr;</Link>
                <Link href="/blog/a2p-registration-for-agencies" className="text-sm text-[#0E9BF0] hover:underline">A2P Registration for Agencies &rarr;</Link>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#0B1628] to-[#1C2E4A] rounded-2xl p-8 text-center relative overflow-hidden my-12">
              <div className="relative z-10">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3">Need your GoHighLevel accounts built properly first?</h3>
                <p className="text-white/60 text-sm mb-6 max-w-md mx-auto">
                  A support desk works best on top of accounts that were built well. If you need SaaS or white-label builds, client delivery systems or a dedicated person working inside your agency account, talk to GHL Scale Up.
                </p>
                <Link href="/services/hire-gohighlevel-experts" className="inline-flex items-center gap-2 bg-[#F8D000] text-[#0B1421] font-bold px-6 py-3 rounded-lg hover:bg-[#FFE44D] transition-all hover:shadow-lg hover:scale-105">
                  GoHighLevel Implementation for Agencies
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-5 my-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
                  <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#1A2236]">GHL Scale Up Team</div>
                  <div className="text-xs text-[#5C6880]">GoHighLevel expert agency &middot; 5+ years GHL experience &middot; 200+ systems built globally</div>
                </div>
              </div>
              <p className="text-xs text-[#5C6880] leading-relaxed">
                Provider details last checked: 2 December 2026. Providers change their offers often; check each provider&rsquo;s website before you buy. This article is general information, not legal advice.
              </p>
              <Link href="/" className="text-[#0E9BF0] text-xs hover:underline mt-2 inline-block">ghlscaleup.com</Link>
            </div>
          </main>
        </div>
      </div>

      <script dangerouslySetInnerHTML={{
        __html: `
          const progressBar = document.getElementById('progress-bar');
          if (progressBar) {
            window.addEventListener('scroll', () => {
              const scrollTop = window.scrollY;
              const docHeight = document.documentElement.scrollHeight - window.innerHeight;
              const progress = (scrollTop / docHeight) * 100;
              progressBar.style.width = Math.min(progress, 100) + '%';
            });
          }
        `
      }} />
    </>
  );
}