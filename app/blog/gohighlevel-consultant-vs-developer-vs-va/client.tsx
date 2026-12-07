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
  Rocket,
  Image as ImageIcon,
} from 'lucide-react';

const FAQS = [
  {
    q: 'What is a GHL VA?',
    a: 'A GHL VA is a virtual assistant trained to work inside GoHighLevel. They handle the daily running of an account, such as contact management, pipeline updates, campaigns, inbox follow-up, reporting and routine workflow edits. Skill levels vary widely, from admin-level support to VAs who can build standard workflows and onboard sub-accounts.',
  },
  {
    q: 'Can a GoHighLevel VA build workflows and automations?',
    a: 'Yes, a trained GoHighLevel VA can usually build and edit standard workflows from a clear specification. Designing complex, multi-branch automations or anything involving custom code or API integrations is better suited to an implementer or developer. Check the VA\u2019s past work rather than assuming either way.',
  },
  {
    q: 'Do I need a developer to customise GoHighLevel?',
    a: 'Usually not. Most customisation, including pipelines, custom fields, forms, workflows, webhooks and Zapier or Make connections, is native configuration that an implementer can handle. You need a developer for API v2.0 integrations, Custom Code workflow actions, custom apps or external database connections.',
  },
  {
    q: 'What is the difference between a GoHighLevel consultant and a GoHighLevel expert?',
    a: 'A consultant advises and decides: they plan the CRM, audit accounts and recommend what to build. \u201cGoHighLevel expert\u201d is an umbrella term that usually describes someone who builds and configures the system. Some people do both, so ask what they are responsible for rather than relying on the title.',
  },
  {
    q: 'Can one person be my consultant, developer and VA?',
    a: 'For a smaller account, yes, if they can show evidence of strategy, build and operational work. As the account grows or custom code appears, it often makes sense to split roles. Ask who owns strategy, building, custom code and daily operations.',
  },
  {
    q: 'Is HighLevel certification still worth checking?',
    a: 'Yes, as one signal among several. HighLevel\u2019s paid Certified Admin Program is scheduled to sunset on 4 January 2027 and is being replaced by the HighLevel Partner Network, with Builder, Advisor and AI Implementation assessments. A credential shows platform knowledge, not delivery quality, so combine it with portfolio evidence and a practical test.',
  },
  {
    q: 'How much does a GoHighLevel VA cost compared with a developer?',
    a: 'Published examples for Philippines-based GoHighLevel VAs include $6\u2013$8 per hour in one employer job post and $8.50\u2013$16 per hour from a VA staffing service. One developer-services vendor estimates experienced GoHighLevel developers at $15\u2013$40 per hour in South and Southeast Asia and $60\u2013$150 per hour in the US and Canada. These are vendor and job-post figures, not market averages. See the cost section above for sources and dates.',
  },
];

export default function GHLRolesComparisonClient() {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = [
      'short-answer-roles',
      'titles',
      'certification',
      'consultant',
      'consultant-hire',
      'consultant-questions',
      'implementer',
      'developer',
      'native-capabilities',
      'when-need-developer',
      'maintenance',
      'va',
      'va-tasks',
      'va-supervision',
      'va-vs-ai',
      'key-differences',
      'cost',
      'situations',
      'one-person',
      'freelancer-agency',
      'role-questions',
      'access-safety',
      'common-mistakes',
      'specialist-partner',
      'faq',
    ];
    const handleScroll = () => {
      let currentSection = sections[0];
      for (const id of sections) {
        const element = document.getElementById(id);
        if (!element) continue;
        const rect = element.getBoundingClientRect();
        if (rect.top <= 180) currentSection = id;
        else break;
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
    { id: 'short-answer-roles', title: 'Which GoHighLevel professional do you need?' },
    { id: 'titles', title: 'Why GoHighLevel job titles do not mean the same thing' },
    { id: 'certification', title: 'What HighLevel certification does and does not prove' },
    { id: 'consultant', title: 'What does a GoHighLevel consultant do?' },
    { id: 'consultant-hire', title: 'When is a consultant the right first hire?' },
    { id: 'consultant-questions', title: 'Questions a good GoHighLevel consultant should ask' },
    { id: 'implementer', title: 'Where the implementer or GHL expert fits' },
    { id: 'developer', title: 'What does a GoHighLevel developer do?' },
    { id: 'native-capabilities', title: 'What GoHighLevel can do without a developer' },
    { id: 'when-need-developer', title: 'When do you genuinely need a developer?' },
    { id: 'maintenance', title: 'Who maintains custom code and API tokens?' },
    { id: 'va', title: 'What does a GoHighLevel VA do?' },
    { id: 'va-tasks', title: 'Tasks a trained GHL VA can handle independently' },
    { id: 'va-supervision', title: 'Tasks that need supervision or a specialist' },
    { id: 'va-vs-ai', title: 'GHL VA vs general VA vs HighLevel AI Employee' },
    { id: 'key-differences', title: 'Consultant vs developer vs VA: key differences' },
    { id: 'cost', title: 'How much does each type cost?' },
    { id: 'situations', title: 'Which professional should you hire? Seven common situations' },
    { id: 'one-person', title: 'Can one person be your consultant, developer and VA?' },
    { id: 'freelancer-agency', title: 'Freelancer, full-time hire or specialist agency?' },
    { id: 'role-questions', title: 'Questions to ask each type before hiring' },
    { id: 'access-safety', title: 'How to give a GoHighLevel professional access safely' },
    { id: 'common-mistakes', title: 'Common mistakes when hiring GoHighLevel professionals' },
    { id: 'specialist-partner', title: 'When to work with a specialist implementation partner' },
    { id: 'faq', title: 'Frequently asked questions' },
  ];

  const fourRolesTable = [
    { role: 'Consultant (decide)', responsibility: 'Advising, auditing and planning what should be built and why', when: 'You are unsure how to structure the CRM, or an existing account is underperforming and you need a diagnosis', engagement: 'Hourly, a defined audit or planning engagement, or an advisory retainer' },
    { role: 'Implementer (build)', responsibility: 'Building and configuring the working system using GoHighLevel\u2019s native features', when: 'You know what you need and want pipelines, forms, calendars, workflows and funnels set up properly', engagement: 'Fixed-scope project, often with an optional support retainer' },
    { role: 'Developer (extend)', responsibility: 'Extending GoHighLevel with APIs, custom code and external integrations', when: 'A requirement cannot be met with native features, Zapier or Make, such as a two-way sync with your own database', engagement: 'Fixed project for the build, plus a maintenance arrangement' },
    { role: 'Virtual assistant (operate)', responsibility: 'Running and maintaining a system that already exists', when: 'Your account is set up and you need daily CRM work, campaign scheduling, updates and reporting done reliably', engagement: 'Hourly or monthly hour blocks, part-time or full-time' },
  ];

  const consultantQuestions = [
    'Business process: How does a lead become a customer today, step by step? Who is involved at each step?',
    'Lead sources: Where do leads come from (forms, ads, calls, referrals, chat), and do they need different handling?',
    'Pipelines: How many distinct sales or service processes do you run? What does each stage mean, and what moves a deal forward?',
    'Follow-up: How fast should a new lead get a response, on which channels, and what happens if they do not reply?',
    'Data: What do you need to know about each contact to sell, serve and report? Which data must be filled in consistently?',
    'Integrations: Which other tools must stay connected, such as payments, accounting, calendars or ad platforms? What is the source of truth for each type of data?',
    'Reporting: Which numbers will you check every week, and who needs to see them?',
    'Team and access: Who will use the system, what should each person see, and who will maintain it after launch?',
    'Compliance: Will you send SMS in the US, which brings A2P 10DLC registration into scope, and do you have consent records for your contacts?',
  ];

  const nativeTable = [
    'Workflows and automation actions: triggers, conditions, waits, messaging, tagging, pipeline updates, task creation and internal notifications.',
    'Native webhooks: the outbound Webhook action sends contact and trigger data from a workflow to an external URL in real time. The Inbound Webhook trigger starts a workflow from data sent by another app (HighLevel Help). Inbound webhooks are a premium workflow feature, which HighLevel bills per execution after a free allowance (HighLevel premium workflow features).',
    'Custom fields and custom objects: you can store business-specific data and use custom objects in supported workflows and modules.',
    'Snapshots: agencies can package a tested build and load it into new sub-accounts.',
    'Native integrations: calendars, payment providers, ad platforms and more connect through built-in settings.',
    'Zapier and Make: connector platforms link GoHighLevel to many other apps without writing code.',
  ];

  const vaComparisonTable = [
    { role: 'GoHighLevel VA', what: 'A person trained to operate GoHighLevel', strength: 'Works inside your account: pipelines, workflows, campaigns, sub-accounts', limit: 'Skill varies; needs clear processes for complex work' },
    { role: 'General marketing VA', what: 'A person who supports marketing and admin across many tools', strength: 'Broad support: social media, email, research, scheduling', limit: 'Usually needs GoHighLevel training before working in the account' },
    { role: 'HighLevel AI Employee', what: 'A set of AI features inside HighLevel, such as Voice AI and Conversation AI', strength: 'Answers calls, chats and messages automatically, at scale', limit: 'Software, not a person; needs to be configured, monitored and maintained' },
  ];

  const keyDifferencesTable = [
    { aspect: 'Main responsibility', consultant: 'Decide what to build and why', implementer: 'Build with native features', developer: 'Extend with code and APIs', va: 'Operate and maintain' },
    { aspect: 'Typical tasks', consultant: 'Discovery, CRM architecture, audits, workflow strategy, roadmaps, adoption plans', implementer: 'Pipelines, fields, forms, calendars, workflows, funnels, snapshots, A2P setup, testing', developer: 'API v2 integrations, custom apps, Custom Code actions, migration scripts, external databases', va: 'Data clean-up, pipeline updates, campaigns, inbox follow-up, reporting, standard workflow edits' },
    { aspect: 'Technical depth', consultant: 'Broad platform knowledge; may not build', implementer: 'Deep native GoHighLevel knowledge', developer: 'Programming, APIs and authentication', va: 'Operational GoHighLevel knowledge; varies widely' },
    { aspect: 'Works independently on', consultant: 'Strategy and documentation', implementer: 'Standard builds with a clear scope', developer: 'Defined technical specifications', va: 'Documented, repeatable tasks' },
    { aspect: 'Should not be expected to', consultant: 'Build everything (unless they also implement)', implementer: 'Write custom code (unless they have development skills)', developer: 'Design your sales process', va: 'Design the whole system or build custom integrations' },
    { aspect: 'Typical engagement', consultant: 'Hourly, audit or advisory retainer', implementer: 'Fixed project, plus optional support', developer: 'Fixed project, plus maintenance', va: 'Hourly or monthly hour blocks' },
    { aspect: 'Risk of hiring the wrong person', consultant: 'A plan with no execution', implementer: 'An under-documented or over-built system', developer: 'Paying for code native tools could do, then maintaining it', va: 'Fragile automations and too much account access' },
  ];

  const costTable = [
    { role: 'GoHighLevel VA', model: 'Hourly, full-time job post', market: 'Philippines', figure: '$6\u2013$8 per hour, 40 hours per week', source: 'OnlineJobs.ph employer listing, updated 5 Nov 2026' },
    { role: 'GoHighLevel VA', model: 'Hourly, VA staffing service', market: 'Philippines', figure: '$8.50\u2013$16 per hour; about $1,360\u2013$2,560 per month full-time (160 hours)', source: 'VA Masters, read 7 Dec 2026' },
    { role: 'GoHighLevel VA', model: 'Monthly plans', market: 'Not market-specific', figure: '$800/month (20 hours), $1,500/month (40 hours), $2,500/month (160 hours)', source: 'GHL Scale Up, read 7 Dec 2026' },
    { role: 'GoHighLevel developer', model: 'Hourly, experienced developers', market: 'US and Canada', figure: '$60\u2013$150 per hour', source: 'hire-ghl-developer.com, updated 24 Nov 2026' },
    { role: 'GoHighLevel developer', model: 'Hourly, experienced developers', market: 'UK, Western Europe and Australia', figure: '$50\u2013$120 per hour', source: 'Same source' },
    { role: 'GoHighLevel developer', model: 'Hourly, experienced developers', market: 'Eastern Europe and Latin America', figure: '$30\u2013$70 per hour', source: 'Same source' },
    { role: 'GoHighLevel developer', model: 'Hourly, experienced developers', market: 'India, Pakistan and Southeast Asia', figure: '$15\u2013$40 per hour', source: 'Same source' },
    { role: 'GoHighLevel consultant', model: 'Not available', market: '\u2013', figure: 'No reliable GoHighLevel-specific consultant rate was found', source: '\u2013' },
  ];

  const situationsTable = [
    { situation: '1. Planning a CRM setup', best: 'Consultant, or an implementer who runs a structured discovery', combined: 'Implementer for the build' },
    { situation: '2. Complex automations for an agency', best: 'Experienced implementer; developer only for code or external systems', combined: 'Consultant if requirements are unclear' },
    { situation: '3. Routine CRM administration', best: 'Trained GoHighLevel VA', combined: 'Implementer on call for fixes' },
    { situation: '4. Ongoing support across many sub-accounts', best: 'VA or VA team with a technical lead', combined: 'Implementer for snapshots and new builds' },
    { situation: '5. Unfinished or poorly configured account', best: 'Consultant or experienced implementer to audit first', combined: 'Implementer to fix, then a VA to run it' },
    { situation: '6. API integrations or custom functionality', best: 'Developer', combined: 'Consultant to confirm native options first' },
    { situation: '7. Daily operations after implementation', best: 'GoHighLevel VA', combined: 'Implementer retainer for changes' },
  ];

  const roleQuestions = [
    {
      role: 'Consultant',
      items: [
        'Can you show an example of a CRM plan or audit report you have produced (with client details removed)?',
        'What do you need to know about our business before recommending a structure?',
        'Will you implement the recommendations, or hand them to someone else? If so, in what format?',
        'How do you decide between fixing an existing build and rebuilding it?',
      ],
    },
    {
      role: 'Implementer',
      items: [
        'Which GoHighLevel builds similar to ours have you completed, and can you walk us through one?',
        'How do you test workflows before they go live?',
        'What documentation will we receive at handover?',
        'Which parts of this project would you not do natively, and why?',
      ],
    },
    {
      role: 'Developer',
      items: [
        'Which HighLevel API version and authentication method will you use, and why?',
        'Could any part of this be done with native features, webhooks or Zapier/Make instead of code?',
        'Where will the code live, who owns it, and how will it be documented?',
        'Who will rotate tokens and fix the integration if an API changes?',
      ],
    },
    {
      role: 'VA',
      items: [
        'Which GoHighLevel tasks have you done independently, and which with supervision?',
        'Can you show a workflow you built or edited, and explain how it works?',
        'How do you document recurring tasks?',
        'How do you report what you have done each week, and how do you flag problems?',
      ],
    },
  ];

  const accessRules = [
    'Use the Account user type for people who should access only selected sub-accounts. HighLevel notes that an Account user \u201ccan access only the sub-accounts assigned to them.\u201d Reserve Agency-level access for people who genuinely need it.',
    'Follow least privilege. HighLevel advises using \u201cthe least amount of access required for each user\u2019s responsibilities.\u201d',
    'Review sensitive permissions separately, including Login As, sub-account settings, user management, dashboard exports and sub-account transfers. HighLevel notes that the Login As permission is enabled by default.',
    'Use scoped Private Integration tokens for developers, with only the scopes the integration needs, rather than broad access.',
    'Agree who owns credentials and integrations. Connected accounts, tokens and code should belong to your business, not to the person you hired.',
  ];

  const mistakes = [
    'Hiring a VA to design an entire CRM architecture without checking whether they have done it before.',
    'Hiring a developer for work native GoHighLevel features can already handle, then carrying the maintenance cost of unnecessary code.',
    'Assuming every GHL expert is a developer. Most \u201cexperts\u201d are implementers, which is often exactly what you need, but not if you require API work.',
    'Assuming certification guarantees delivery quality. It shows platform knowledge, not how someone works on a real project.',
    'Failing to document workflows and technical decisions, so the next person has to reverse-engineer the account.',
    'Not clarifying who owns API tokens and custom code before the work starts.',
    'Giving excessive account access, such as agency-level rights for someone who works in one sub-account.',
    'Skipping a practical test. A relevant paid task or a walkthrough of past work reveals more than a profile.',
  ];

  const partnerReasons = [
    'You need many connected workflows and systems to work together.',
    'You manage several client sub-accounts and need consistent builds across them.',
    'You are migrating from another CRM or running a complex setup.',
    'Technical integrations are part of the scope.',
    'You need implementation and ongoing operational support from the same provider.',
    'You want a documented handover and one clearly accountable party.',
  ];

  const sources = [
    'HighLevel Help: Certified Admin Program to HighLevel Partner Network transition FAQs (modified 23 November 2026)',
    'HighLevel Help: Workflow Action \u2013 Custom Code (modified 4 December 2026)',
    'HighLevel Marketplace docs: Private Integrations (read 7 December 2026)',
    'HighLevel Help: Manage agency user roles and permissions (modified 10 November 2026)',
    'HighLevel Help: Workflow Action \u2013 Webhook (Outbound) and Workflow Trigger \u2013 Inbound Webhook',
    'HighLevel Help: How to enable and rebill workflow premium features (modified 28 September 2026)',
    'Pricing examples: OnlineJobs.ph, VA Masters, hire-ghl-developer.com and GHL Scale Up, as linked in the cost table.',
  ];

  const ProjectHelpCard = () => (
    <div className="bg-[#0B1628] rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#2A3F5F]">
      <div className="text-xl font-bold text-white mb-2 flex justify-center">Project Help</div>
      <p className="text-[15px] text-white/60 leading-relaxed mb-4">Get quick guidance on who to hire.</p>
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
          <span className="text-[#1A2236] font-medium">Consultant vs Developer vs VA</span>
        </div>
      </nav>

      <section className="bg-[#0B1628] py-12 md:py-[72px] px-4 md:px-6 relative overflow-hidden">
        <div className="absolute -top-[120px] -right-[120px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(14,155,240,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute -bottom-[80px] -left-[80px] w-[360px] h-[360px] bg-[radial-gradient(circle,rgba(37,201,125,0.08)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">Hire Guide</span>
            <span className="bg-[rgba(37,201,125,0.15)] text-[#25C97D] text-[11px] font-semibold px-2.5 py-1 rounded-full">GoHighLevel</span>
            <span className="bg-[rgba(248,208,0,0.15)] text-[#F8D000] text-[11px] font-semibold px-2.5 py-1 rounded-full">Roles</span>
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">2026</span>
          </div>

          <h1 className="text-[clamp(28px,6vw,46px)] font-extrabold leading-[1.2] md:leading-[1.15] text-white mb-4 md:mb-5 tracking-[-0.02em]">
            GoHighLevel Consultant, Developer or VA: Who Should You Hire?
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
              <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-sm font-medium text-white">Radhika Agrawal</div>
              <div className="text-xs text-white/50">VP Growth and Marketing, GHL Scale Up &middot; <span className="italic">Last updated: 7 December 2026</span></div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 md:p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-[#F8D000]" />
              <span className="text-xs font-bold uppercase tracking-wider text-white/60">Short Answer</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Hire for the job, not the title. Hire a consultant when you need decisions about what to build, an implementer when you need someone to build it with GoHighLevel\u2019s native features, a developer only when native tools cannot meet the requirement, and a VA when the system already works and needs someone to run it day to day. Most businesses need one or two of these, in sequence, not all four at once.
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
              href="#short-answer-roles"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20"
            >
              Jump to the Roles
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
                        {activeId === item.id && <span className="w-1.5 h-1.5 bg-white rounded-full flex-shrink-0 mt-1.5" />}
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
                  <div className="text-sm font-bold text-white">Radhika Agrawal</div>
                  <div className="text-xs text-white/50">VP Growth, GHL Scale Up</div>
                </div>
              </div>
              <p className="text-xs text-white/60 leading-relaxed mb-3">
                GoHighLevel implementation partner &middot; 200+ systems built globally.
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

            <div className="my-8 md:my-10 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <div className="relative w-full bg-[#F8F9FB]">
                <Image
                  src="/blog/gohighlevel-consultant-vs-developer-vs-va.png"
                  alt="Four GoHighLevel roles compared: a consultant decides, an implementer builds, a developer extends with code and a VA operates the system."
                  width={1600}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
              </div>
              <div className="bg-[#F8F9FB] px-4 py-2.5 text-xs text-[#5C6880] border-t border-[#DDE1E9] flex items-center gap-2">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Four GoHighLevel roles compared: a consultant decides, an implementer builds, a developer extends with code and a VA operates the system.</span>
              </div>
            </div>

            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Search for GoHighLevel help and you will find people calling themselves consultants, experts, specialists, builders, developers and VAs. Two profiles with the same title can offer completely different work, and two profiles with different titles can offer the same thing. That is why &ldquo;who should I hire?&rdquo; is harder to answer than it looks.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              The short answer is to hire for the job, not the title:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Hire a consultant</strong> when you need decisions: what to build, how your CRM should be structured, or what is wrong with an existing account.</li>
              <li><strong className="text-[#1A2236]">Hire an implementer</strong> (often sold as a &ldquo;GoHighLevel expert&rdquo;) when you need someone to build and configure the system with GoHighLevel&rsquo;s native features.</li>
              <li><strong className="text-[#1A2236]">Hire a developer</strong> only when native tools cannot meet the requirement and you need API integrations or custom code.</li>
              <li><strong className="text-[#1A2236]">Hire a VA</strong> when the system already works and needs someone to run it day to day.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Most businesses do not need all four at once. Many need one or two, in sequence, and one capable person or team can often cover more than one function. This guide explains what each role does, where the boundaries sit, what each typically costs, and how to choose for your situation.
            </p>

            <h2 id="short-answer-roles" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              The short answer: which GoHighLevel professional do you need?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Think of the four functions as four verbs: decide, build, extend, operate.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Role</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What they are responsible for</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Hire them when</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Typical engagement</th>
                  </tr>
                </thead>
                <tbody>
                  {fourRolesTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.role}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.responsibility}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.when}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.engagement}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If you remember one thing from this article: a developer is not the default hire for GoHighLevel work. Most GoHighLevel projects need a good implementer, and many need a consultant&rsquo;s thinking before anything is built.
            </p>

            <h2 id="titles" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Why GoHighLevel job titles do not mean the same thing everywhere
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              There is no industry standard for what a &ldquo;GoHighLevel consultant&rdquo;, &ldquo;GoHighLevel developer&rdquo; or &ldquo;GHL VA&rdquo; does. In practice:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Some VA services describe their assistants as building webhooks, integrations and CRM migrations.</li>
              <li>Some &ldquo;developer&rdquo; services mostly deliver native configuration: pipelines, workflows and funnels, with no code involved.</li>
              <li>Some &ldquo;consultants&rdquo; give advice only; others use the word for hands-on automation building.</li>
              <li>&ldquo;GoHighLevel expert&rdquo; and &ldquo;GoHighLevel specialist&rdquo; are umbrella terms that usually mean someone who builds, but can mean almost anything.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              So a title on a profile tells you how someone markets themselves, not what they can deliver. You find that out by looking at their past work, the questions they ask and how they describe their responsibilities.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              HighLevel&rsquo;s own terminology is the closest thing to an official split. Its new HighLevel Partner Network uses three assessments: Builder, Advisor and AI Implementation. It also lists three partner types: Expert (an individual providing HighLevel services), Solutions Provider (a team or agency delivering services) and SaaSPRENEUR (a business offering HighLevel as a managed SaaS service). HighLevel states plainly that &ldquo;these are not levels of seniority.&rdquo; The Builder and Advisor split maps closely to the implementer and consultant roles described in this guide (HighLevel Help, updated 23 November 2026).
            </p>

            <h2 id="certification" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What HighLevel certification does and does not prove
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              HighLevel is changing how it certifies people. According to its transition FAQ, the paid Certified Admin Program will officially sunset on 4 January 2027, and the Certified Admin Directory and matching services end with it. It is being replaced by the HighLevel Partner Network. Participating in the Partner Program requires an active Founder Plan subscription and an application. Separately, a new free certificate requires passing the Builder Exam (previously Part A of the old certification), without the former live-proctored Part B or a HighLevel agency subscription.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">What this means when you hire:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>A certificate or partner badge shows that someone passed HighLevel&rsquo;s assessments. It is a useful signal of platform knowledge.</li>
              <li>It does not prove delivery quality, communication, documentation habits or experience with a project like yours.</li>
              <li>Because the program is changing, older &ldquo;certified&rdquo; claims may refer to the retiring program. Ask which credential someone holds and when they earned it.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Treat certification as one input, alongside portfolio evidence and a practical test. Our guide on{' '}
              <Link href="/blog/where-to-hire-gohighlevel-experts" className="text-[#0E9BF0] hover:underline">where to find and vet GoHighLevel experts</Link>{' '}
              covers the hiring channels and vetting process in more detail.
            </p>

            <h2 id="consultant" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What does a GoHighLevel consultant do?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A GoHighLevel consultant is responsible for decisions. Their job is to understand how your business wins and handles customers, then decide how GoHighLevel should be structured to support that. A good consultant can explain why a pipeline has five stages and not eight, why a field is a dropdown and not free text, and which automations are worth building first.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">Typical consultant work includes:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>CRM strategy and architecture: how contacts, opportunities, pipelines and sub-accounts should be organised.</li>
              <li>Pipeline and sales process planning: stages that match how deals really move, and what should trigger a move.</li>
              <li>Data structure: custom fields, tags and naming conventions, so reporting and automation stay reliable as the account grows.</li>
              <li>Workflow strategy: which follow-up, nurture and internal-notification workflows to build, in what order, and how they interact.</li>
              <li>SaaS Mode and agency model guidance: for agencies deciding how to package GoHighLevel for clients.</li>
              <li>Account audits: reviewing an existing account to find what is broken, duplicated, risky or missing.</li>
              <li>Team adoption and training plans: who needs access to what, and how the team will actually use the system.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A proper planning engagement usually starts with discovery: how leads arrive, who responds, what happens after a booking, what a &ldquo;won&rdquo; deal means, and which reports leadership needs. The output should be written down: a pipeline map, a field and tag list, a workflow plan and the integrations required. That document is what an implementer then builds from.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              An audit of an existing account looks at the same things from the other direction. It checks whether workflows fire as intended, whether tags and fields are used consistently, whether email and SMS sending is set up correctly, whether integrations are connected to the right accounts, and who has access. A useful audit ends with a prioritised list: what to fix, what to rebuild and what to leave alone. People searching for a &ldquo;GoHighLevel audit expert&rdquo; usually need exactly this before anyone touches the build.
            </p>

            <h2 id="consultant-hire" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              When is a consultant the right first hire?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              A consultant is the right first hire when the main risk is building the wrong thing. For example:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>You are moving to GoHighLevel and are not sure how your sales process should translate into pipelines and automations.</li>
              <li>Your account has grown messily, with dozens of workflows nobody fully understands.</li>
              <li>You are an agency deciding how to structure snapshots, sub-accounts or SaaS Mode for clients.</li>
              <li>Your leads are coming in but conversions are poor, and you do not know whether the problem is the system, the process or the follow-up.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A consultant alone is not enough when you also need the work done. A plan does not configure anything. If the consultant does not implement, you will need an implementer to build from their recommendations, so check that before you start. Many professionals offer both, which removes the hand-off, but you should still ask who is accountable for the plan and who is accountable for the build.
            </p>

            <h2 id="consultant-questions" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Questions a good GoHighLevel consultant should ask before building your CRM
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              One way to judge a consultant is by the questions they ask before proposing anything. Expect questions like these:
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              {consultantQuestions.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If someone proposes a build without asking about most of these, they are guessing.
            </p>

            <h2 id="implementer" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Where the GoHighLevel implementer or GHL expert fits
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The implementer is the role most comparisons leave out, and it is the one most businesses actually need. An implementer builds the working system using GoHighLevel&rsquo;s existing features. In the market they are usually called a &ldquo;GoHighLevel expert&rdquo;, &ldquo;GHL specialist&rdquo; or &ldquo;builder&rdquo;. HighLevel&rsquo;s own Partner Network calls the matching assessment &ldquo;Builder&rdquo;.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">Typical implementer work includes:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Pipelines and opportunity stages.</li>
              <li>Custom fields, forms and surveys.</li>
              <li>Calendars, booking rules, confirmations and reminders.</li>
              <li>Native workflow automations for follow-up, nurture, tagging and internal notifications.</li>
              <li>Funnels and websites.</li>
              <li>Snapshots and sub-account setup for agencies.</li>
              <li>A2P 10DLC registration and messaging setup.</li>
              <li>Native integrations, such as connecting calendars, payment providers and ad accounts.</li>
              <li>CRM configuration, testing with realistic data, and handover documentation.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              None of this requires a developer. A competent implementer does not just click settings into place. They test every path a lead can take, document what they built and make sure the system can be maintained after they leave. That is the difference between a setup that works in a demo and one that works with real leads.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Many agency owners hire a developer when what they need is an experienced implementer, and pay for code that native features could have handled. Others hire a VA to build a system from scratch and end up with fragile automations. The implementer sits between those two, and for an ordinary GoHighLevel setup they are usually the right hire. For more on assessing builders, see{' '}
              <Link href="/blog/hiring-custom-gohighlevel-crm-builder" className="text-[#0E9BF0] hover:underline">what to look for when hiring a custom GoHighLevel CRM builder</Link>{' '}
              and{' '}
              <Link href="/blog/where-to-hire-gohighlevel-experts" className="text-[#0E9BF0] hover:underline">how to find and vet a GoHighLevel expert</Link>.
            </p>

            <h2 id="developer" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What does a GoHighLevel developer do?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A GoHighLevel developer extends the platform beyond what its native features can do. Their work involves APIs, code and connections to external systems. A genuine GHL developer should be comfortable with HighLevel&rsquo;s API v2.0, authentication, webhooks and at least one programming language.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The important word is &ldquo;beyond&rdquo;. When someone asks &ldquo;should I hire a GoHighLevel developer or a consultant to customise my CRM?&rdquo;, the honest answer is that most customisation in GoHighLevel is configuration, not development.
            </p>

            <h2 id="native-capabilities" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What GoHighLevel can do without a developer
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              GoHighLevel covers a large share of business requirements natively:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {nativeTable.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A skilled implementer can use all of these. If your requirement can be met with them, you probably do not need a developer.
            </p>

            <h2 id="when-need-developer" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              When do you genuinely need a GoHighLevel developer?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              You need a developer, or an implementer with real development skills, when:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>You need an API integration that no native connector or Zapier/Make scenario handles reliably, such as a two-way sync between GoHighLevel and your own platform. HighLevel&rsquo;s current API is v2.0, accessed through Private Integrations or Marketplace apps.</li>
              <li>You are building a custom application, such as a Marketplace app, an internal tool or a client portal feature.</li>
              <li>You need to connect to an external database or data warehouse and keep records in sync.</li>
              <li>You are running a complex data migration that requires scripts to clean, transform and import large or relational datasets.</li>
              <li>You need Custom Code workflow actions. HighLevel&rsquo;s Custom Code action supports JavaScript and Python (Python is marked beta). HighLevel notes that &ldquo;Custom Code is a Premium Action&rdquo; and that testing the code is a mandatory step (HighLevel Help, modified 4 December 2026).</li>
              <li>A requirement simply exceeds native functionality, and a consultant or implementer has confirmed there is no native or no-code route.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Before you hire a developer, ask a consultant or experienced implementer to confirm that native features, webhooks or Zapier/Make cannot do the job. That step often saves the cost of a custom build and, more importantly, its long-term maintenance. If custom work is needed, GHL Scale Up&rsquo;s{' '}
              <Link href="/services/integrations" className="text-[#0E9BF0] hover:underline">GoHighLevel integrations and API development</Link>{' '}
              page explains how that kind of project is scoped.
            </p>

            <h2 id="maintenance" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Who maintains custom code and API tokens after launch?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Custom development does not end at launch. Every custom integration creates ongoing responsibilities:
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Tokens and access:</strong> HighLevel&rsquo;s Private Integrations are static OAuth2 access tokens for API v2.0, available at both agency and sub-account level. HighLevel advises selecting only the scopes you need and recommends rotating Private Integration tokens every 90 days (HighLevel Marketplace docs). Someone has to own that rotation.</li>
              <li><strong className="text-[#1A2236]">API changes:</strong> HighLevel describes API keys as belonging to API v1.0, which &ldquo;has reached end-of-life and is no longer maintained.&rdquo; Integrations built on v1 need migrating. Our guide to{' '}
                <Link href="/blog/highlevel-api-v1-deprecation" className="text-[#0E9BF0] hover:underline">HighLevel API v1 deprecation</Link>{' '}
                explains what to check.
              </li>
              <li><strong className="text-[#1A2236]">Code ownership:</strong> who holds the code, where it is stored, and who fixes it if an external app changes its API?</li>
              <li><strong className="text-[#1A2236]">Cost:</strong> premium actions and triggers can add usage costs that grow with volume.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Agree on all of this in writing before custom work starts. If the developer disappears, you should still have the code, the documentation and control of every token.
            </p>

            <h2 id="va" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What does a GoHighLevel VA do?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A GoHighLevel virtual assistant (often shortened to &ldquo;GHL VA&rdquo;) is a VA trained to work inside GoHighLevel on the daily running of an account. Their core job is to operate and maintain a system that already exists.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Skill levels vary widely. At one end are general admin assistants who have learned the basics of GoHighLevel. At the other are experienced GHL VAs who can build standard workflows, set up sub-accounts and handle funnel updates with little supervision. Some job posts ask for at least 12 months of hands-on HighLevel experience and the ability to build automations. You need to check where a particular VA sits on that range.
            </p>

            <h2 id="va-tasks" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Tasks a trained GoHighLevel VA can handle independently
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              With clear processes and appropriate access, a trained GoHighLevel VA can typically handle:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Contact imports, deduplication and data clean-up.</li>
              <li>Pipeline updates and opportunity hygiene.</li>
              <li>Calendar and appointment management.</li>
              <li>Scheduling email and SMS campaigns.</li>
              <li>Following up from the unified inbox.</li>
              <li>Building and sending regular reports.</li>
              <li>Funnel, landing page and content updates.</li>
              <li>Routine CRM administration, such as users, tags and custom field values.</li>
              <li>Basic workflow edits and building standard workflows from a clear specification.</li>
              <li>Onboarding new sub-accounts using a tested snapshot and a documented process.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Documentation is what makes this work. A VA who has written SOPs for recurring tasks can be productive quickly. A VA asked to &ldquo;manage the account&rdquo; with no process will spend time guessing.
            </p>

            <h2 id="va-supervision" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Tasks that need supervision or a specialist
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              So is a GoHighLevel virtual assistant enough to manage your account, or do you need a specialist? It depends on the task. A VA, even an experienced one, should not normally be expected to work alone on:
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li>Designing CRM architecture from scratch, such as pipelines, data models and sub-account structure.</li>
              <li>Planning complex multi-branch automations where a mistake affects every lead.</li>
              <li>Resolving difficult technical problems, such as email deliverability failures or A2P 10DLC registration rejections.</li>
              <li>Building custom API integrations or writing Custom Code actions.</li>
              <li>Running large CRM migrations without a tested mapping and rollback plan.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              These are not limits on a VA&rsquo;s worth. They are where accountability belongs with someone whose job is design or technical delivery. The best setups pair a VA with an implementer or technical lead who handles design and difficult fixes, while the VA handles the steady volume of operational work.
            </p>

            <h2 id="va-vs-ai" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              GoHighLevel VA vs general VA vs HighLevel AI Employee
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Three different things get confused here:
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]"></th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">GoHighLevel VA</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">General marketing VA</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">HighLevel AI Employee</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#DDE1E9]">
                    <td className="p-3 text-[#1A2236] font-medium align-top">What it is</td>
                    {vaComparisonTable.map((row) => (
                      <td key={row.role} className="p-3 text-[#5C6880] align-top">{row.what}</td>
                    ))}
                  </tr>
                  <tr className="border-b border-[#DDE1E9]">
                    <td className="p-3 text-[#1A2236] font-medium align-top">Strength</td>
                    {vaComparisonTable.map((row) => (
                      <td key={row.role} className="p-3 text-[#5C6880] align-top">{row.strength}</td>
                    ))}
                  </tr>
                  <tr className="last:border-b-0">
                    <td className="p-3 text-[#1A2236] font-medium align-top">Limitation</td>
                    {vaComparisonTable.map((row) => (
                      <td key={row.role} className="p-3 text-[#5C6880] align-top">{row.limit}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A GoHighLevel VA is usually the better fit for an agency whose daily work happens inside GoHighLevel, because they already understand how sub-accounts, workflows and pipelines behave. A general marketing VA can work if your GoHighLevel needs are light and you are willing to train them.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              HighLevel&rsquo;s AI Employee is a product, not a hire. It can take on conversations, but someone still has to set it up and look after it. Our guide to{' '}
              <Link href="/blog/gohighlevel-ai-employee" className="text-[#0E9BF0] hover:underline">HighLevel&rsquo;s AI Employee</Link>{' '}
              explains what it does. If you want a person working inside your account, GHL Scale Up offers a{' '}
              <Link href="/services/virtual-assistant" className="text-[#0E9BF0] hover:underline">dedicated GoHighLevel virtual assistant</Link>{' '}
              service.
            </p>

            <h2 id="key-differences" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              GoHighLevel consultant vs developer vs VA: key differences
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              This table brings the four functions together. The implementer is listed separately because it is the role most often confused with the developer.
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]"></th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Consultant</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Implementer</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Developer</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">VA</th>
                  </tr>
                </thead>
                <tbody>
                  {keyDifferencesTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.aspect}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.consultant}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.implementer}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.developer}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.va}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              On the common question of a GoHighLevel developer vs a virtual assistant for building and maintaining workflows: for standard workflows, neither is the obvious answer. An implementer should design and build them, a VA can maintain them from documentation, and a developer is needed only when a workflow depends on code or an external API.
            </p>

            <h2 id="cost" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How much does each type of GoHighLevel professional cost?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Costs depend heavily on market, experience, scope and engagement model, and most published figures come from vendors who sell these services. The examples below are published figures with their sources and dates. They are not market averages and should not be combined into one range.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Role</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Pricing model</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Market</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Published figure</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Source and date</th>
                  </tr>
                </thead>
                <tbody>
                  {costTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.role}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.model}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.market}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.figure}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3"><strong className="text-[#1A2236]">A few points to read alongside this table:</strong></p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>The developer figures are one vendor&rsquo;s published estimates, not an independent market survey.</li>
              <li>The GHL Scale Up figures are our own published VA plans. At full use they work out at roughly $40, $37.50 and $15.63 per hour. A managed plan bundles things an individual hire may not, so compare scope, not just the hourly rate.</li>
              <li>Consultant pricing is usually hourly, per audit or as a retainer, but we found no reliable GoHighLevel-specific rate to publish. Be wary of anyone presenting a generic marketing consultant rate as a GHL consultant rate.</li>
              <li>Implementers usually quote per project after discovery, because the price depends on how many pipelines, workflows, sub-accounts and integrations are in scope.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              What drives the difference between roles is who owns the outcome and how technical the work is. A VA executes tasks. An implementer owns the delivery of a working system. A consultant owns the recommendation. A developer owns custom code that someone must maintain. For a wider breakdown of pricing models, see our{' '}
              <Link href="/blog/how-much-does-it-cost-to-hire-a-gohighlevel-expert" className="text-[#0E9BF0] hover:underline">full breakdown of GoHighLevel expert costs</Link>.
            </p>

            <h2 id="situations" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Which GoHighLevel professional should you hire? Seven common situations
            </h2>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Situation</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Best fit</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Often combined with</th>
                  </tr>
                </thead>
                <tbody>
                  {situationsTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.situation}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.best}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.combined}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ol className="space-y-3 mb-6 text-sm text-[#5C6880] list-decimal list-inside">
              <li><strong className="text-[#1A2236]">A business needs help planning its CRM setup.</strong> The risk here is building the wrong structure, so decisions about pipelines, fields, follow-up and reporting come first. Hire a consultant, or an implementer who runs a proper discovery phase, then have the build done from a written plan.</li>
              <li><strong className="text-[#1A2236]">An agency needs complex automations built.</strong> GoHighLevel&rsquo;s native workflows cover most automation needs, including multi-step nurture, branching logic and webhooks. An experienced implementer is usually the right hire. Bring in a developer only if the automation depends on an external system, custom code or an API the native tools cannot reach.</li>
              <li><strong className="text-[#1A2236]">A business needs routine CRM administration.</strong> If the system works and the tasks repeat, a trained GoHighLevel VA is the most cost-effective choice. Keep an implementer available for fixes the VA should not attempt.</li>
              <li><strong className="text-[#1A2236]">An agency needs ongoing support across multiple sub-accounts.</strong> Volume and consistency matter most here. A VA or VA team working from documented processes, with a technical lead for difficult issues, usually fits. Give each person access only to the sub-accounts they work on. Agencies that also need client-facing support should look at{' '}
                <Link href="/blog/white-label-gohighlevel-support-providers" className="text-[#0E9BF0] hover:underline">white-label GoHighLevel support providers</Link>.
              </li>
              <li><strong className="text-[#1A2236]">A company has an unfinished or poorly configured account.</strong> Do not start by adding more automations. Start with an audit by a consultant or experienced implementer, decide what to fix and what to rebuild, then implement. A VA can take over once the system is stable. Our guide on{' '}
                <Link href="/blog/take-over-unfinished-gohighlevel-setup" className="text-[#0E9BF0] hover:underline">taking over an unfinished GoHighLevel setup</Link>{' '}
                walks through this process.
              </li>
              <li><strong className="text-[#1A2236]">A business needs API integrations or custom functionality.</strong> This is developer work. Before committing, ask a consultant or implementer to confirm there is no native or Zapier/Make route, and agree who will maintain the code and tokens.</li>
              <li><strong className="text-[#1A2236]">A team needs someone to manage daily operations after implementation.</strong> Hire a GoHighLevel VA, and ask the implementer to hand over documentation the VA can follow. Keep a small implementer retainer, or a clear route back to them, for changes.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3"><strong className="text-[#1A2236]">Three other situations come up often:</strong></p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Launching new client accounts quickly.</strong> Speed comes from a tested template, not a job title. An implementer builds and tests a snapshot once, then a VA can roll it out to new sub-accounts from a checklist. See{' '}
                <Link href="/blog/test-gohighlevel-snapshot-before-client-launch" className="text-[#0E9BF0] hover:underline">how to test a GoHighLevel snapshot before client launch</Link>.
              </li>
              <li><strong className="text-[#1A2236]">Migrating from another CRM.</strong> An implementer or migration specialist handles field mapping, imports and testing. A developer is needed only for API-based moves or very large, relational datasets. A consultant can help decide which data is worth bringing across. GHL Scale Up&rsquo;s{' '}
                <Link href="/services/migration" className="text-[#0E9BF0] hover:underline">GoHighLevel migration service</Link>{' '}
                covers this type of project.
              </li>
              <li><strong className="text-[#1A2236]">Building and maintaining automations across multiple client accounts.</strong> Have an implementer design and build once, store the pattern in a snapshot, and let a VA maintain it with clear change rules. This combination usually beats asking one role to do everything.</li>
            </ul>

            <h2 id="one-person" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Can one person be your consultant, developer and VA?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Yes, sometimes. For a smaller account, one experienced professional or a small team can plan the setup, build it, handle a light integration and then run it. That works when:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>The account is relatively simple, with a handful of pipelines and workflows.</li>
              <li>Integrations are native or handled with Zapier or Make.</li>
              <li>The person has evidence of work at each level, not just a title that covers them.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              It stops working when technical depth becomes a limit. Someone who is excellent at daily account management may not design a scalable architecture. A strong developer may not think about your sales process. As the account grows, gaps appear in strategy, documentation or code maintenance.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">Whoever you hire, ask four direct questions:</p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li>Who is responsible for strategy and system design?</li>
              <li>Who builds and tests the configuration?</li>
              <li>Who writes and maintains any custom code and holds the tokens?</li>
              <li>Who manages the system day to day after launch?</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If one person or provider answers all four with evidence, you can hire one. If not, plan for a hand-off. Roles also change over time. A common lifecycle is plan &rarr; build &rarr; extend if necessary &rarr; operate: consultant thinking at the start, an implementer for the build, a developer only if a custom requirement appears, and a VA once the system is stable. Not every business needs a separate person at each stage. What matters is that each stage has an owner.
            </p>

            <h2 id="freelancer-agency" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Freelancer, full-time hire or specialist agency?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Once you know which role you need, you still have to decide how to engage it:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Freelancer:</strong> suits defined, specialist tasks, such as a single integration, an audit or a bounded build. Quality depends on the individual, and cover for holidays or departures is limited.</li>
              <li><strong className="text-[#1A2236]">Full-time hire:</strong> makes sense when the internal workload is sustained enough to fill a role, and you are prepared to manage and train them. We found no credible GoHighLevel-specific salary data to publish.</li>
              <li><strong className="text-[#1A2236]">Specialist agency:</strong> suits broader needs that span implementation, technical work and ongoing operations, with more continuity than one person can offer.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              For a fuller comparison of these models, see{' '}
              <Link href="/blog/gohighlevel-agency-vs-freelancer" className="text-[#0E9BF0] hover:underline">GoHighLevel agency vs freelancer</Link>.
            </p>

            <h2 id="role-questions" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Questions to ask each type of professional before hiring
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Titles overlap, so test the skill directly. A short paid task that matches your real work is often the most reliable check.
            </p>
            <div className="space-y-5 mb-6">
              {roleQuestions.map((section, idx) => (
                <div key={idx}>
                  <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mb-2">{section.role}</h3>
                  <ul className="space-y-1.5 text-sm text-[#5C6880] list-disc list-inside">
                    {section.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <h2 id="access-safety" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to give a GoHighLevel professional access safely
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Access is part of hiring. HighLevel&rsquo;s guidance on user roles gives a clear starting point (HighLevel Help, modified 10 November 2026):
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {accessRules.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Never share the agency owner login. Give each professional their own user, and remove or reduce access when the work ends.
            </p>

            <h2 id="common-mistakes" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Common mistakes when hiring GoHighLevel professionals
            </h2>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              {mistakes.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <h2 id="specialist-partner" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              When should you work with a specialist GoHighLevel implementation partner?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              An individual hire is often enough. A specialist implementation partner, meaning a team rather than one person, becomes more useful when:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {partnerReasons.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              GHL Scale Up is one such option, and we are not neutral, so here is exactly what we offer. Our{' '}
              <Link href="/services/hire-gohighlevel-experts" className="text-[#0E9BF0] hover:underline">GoHighLevel implementation team</Link>{' '}
              handles setup projects, priced as a fixed quote after a discovery call and including a documented handover. Our{' '}
              <Link href="/services/integrations" className="text-[#0E9BF0] hover:underline">integrations and API development</Link>{' '}
              service covers custom webhooks, API connections and Zapier or Make builds. Our{' '}
              <Link href="/services/virtual-assistant" className="text-[#0E9BF0] hover:underline">GoHighLevel virtual assistant plans</Link>{' '}
              cover ongoing account operations. We do not sell consulting as a separate product. Instead, new projects start with a free review of your existing setup and requirements, which is the planning step described earlier in this guide.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Whoever you choose, use the framework in this article: decide what you need, build it with native tools where possible, extend only when necessary, and make sure someone owns the daily operation.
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
                {sources.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-[#0B1628] to-[#1C2E4A] rounded-xl p-6 text-center my-6">
              <p className="text-white/80 text-sm mb-4 max-w-lg mx-auto">
                <strong className="text-white">Not sure who to hire for your GoHighLevel project?</strong>
              </p>
              <p className="text-white/60 text-sm mb-4 max-w-lg mx-auto">
                Talk to our GHL experts directly. We&rsquo;ll help you decide.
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
                <Link href="/blog/where-to-hire-gohighlevel-experts" className="text-sm text-[#0E9BF0] hover:underline">Where to Hire GoHighLevel Experts &rarr;</Link>
                <Link href="/blog/gohighlevel-agency-vs-freelancer" className="text-sm text-[#0E9BF0] hover:underline">Agency vs Freelancer &rarr;</Link>
                <Link href="/blog/hiring-custom-gohighlevel-crm-builder" className="text-sm text-[#0E9BF0] hover:underline">Hiring a Custom GoHighLevel CRM Builder &rarr;</Link>
                <Link href="/blog/how-much-does-it-cost-to-hire-a-gohighlevel-expert" className="text-sm text-[#0E9BF0] hover:underline">Cost to Hire a GoHighLevel Expert &rarr;</Link>
                <Link href="/blog/gohighlevel-ai-employee" className="text-sm text-[#0E9BF0] hover:underline">HighLevel AI Employee &rarr;</Link>
                <Link href="/blog/highlevel-api-v1-deprecation" className="text-sm text-[#0E9BF0] hover:underline">HighLevel API v1 Deprecation &rarr;</Link>
                <Link href="/blog/white-label-gohighlevel-support-providers" className="text-sm text-[#0E9BF0] hover:underline">White-Label GoHighLevel Support Providers &rarr;</Link>
                <Link href="/blog/take-over-unfinished-gohighlevel-setup" className="text-sm text-[#0E9BF0] hover:underline">Take Over an Unfinished Setup &rarr;</Link>
                <Link href="/blog/test-gohighlevel-snapshot-before-client-launch" className="text-sm text-[#0E9BF0] hover:underline">Test a GoHighLevel Snapshot &rarr;</Link>
              </div>
            </div>

            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-5 my-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
                  <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#1A2236]">Radhika Agrawal</div>
                  <div className="text-xs text-[#5C6880]">VP Growth and Marketing, GHL Scale Up</div>
                </div>
              </div>
              <p className="text-xs text-[#5C6880] leading-relaxed">
                HighLevel product details in this article were checked against HighLevel&rsquo;s help centre on 7 December 2026. HighLevel updates its features and documentation often, so check the linked articles for the latest details. This article is general information, not legal advice.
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