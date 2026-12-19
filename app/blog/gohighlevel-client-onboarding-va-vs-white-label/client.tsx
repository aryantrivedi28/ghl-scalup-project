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
    q: 'How much does it cost to hire a GoHighLevel VA?',
    a: 'As of December 2026, VA Masters publishes offshore GoHighLevel VA rates of $8.50–$16 an hour, or about $1,360–$2,560 a month full time. Managed plans differ: GHL Scale Up (the publisher of this article) offers plans from $800 a month for 20 hours to $2,500 a month for 160 hours. Add the time you will spend training, supervising and checking the VA\u2019s work.',
  },
  {
    q: 'Is paying per client onboarding cheaper than hiring a VA?',
    a: 'Usually, at low volume, because you pay nothing in months without new clients. As volume grows, a VA\u2019s fixed cost is spread across more clients. In our illustration, a full-time VA beats a $648 full-build fee at about four onboardings a month, but the break-even point ranges from about 2 to 8 depending on the fee and whether the VA is part-time or full-time.',
  },
  {
    q: 'How much does white-label GoHighLevel onboarding cost?',
    a: 'Published examples checked in December 2026 range from $99–$149 per client for white-labelled, call-based onboarding (Extendly) to $799–$3,999 a month for blocks of 15–120 hours (E2M Solutions). Support plans that include a few onboarding hours start at $649 a month (Growthable). Scopes differ, so compare the cost of a finished, tested onboarding rather than the headline price.',
  },
  {
    q: 'Are there agencies that provide both GoHighLevel onboarding and daily support?',
    a: 'Yes. Some providers sell support plans that include monthly onboarding hours, and some white-label teams cover both. Treat onboarding and support as separate scopes in the agreement, with their own hours, response times and prices.',
  },
  {
    q: 'Can a VA onboard clients from a GoHighLevel snapshot?',
    a: 'Yes, a trained VA can create sub-accounts from a snapshot and customise them with a documented SOP. But HighLevel snapshots do not copy contacts, integrations, Stripe connections or phone numbers assigned to Voice AI agents, and snapshot funnels stay as drafts until a domain is connected. Domains, email authentication, A2P registration and integrations often need more experience or a review.',
  },
  {
    q: 'How can I give an outsourced team access to client sub-accounts securely?',
    a: 'Create a separate Account-type user for each person, limited to the sub-accounts they are working on, and give only the permissions they need. Do not share logins, keep Enhanced Security enabled, review permissions regularly and remove access when the work is complete.',
  },
  {
    q: 'Does a HighLevel certification guarantee that a provider is good?',
    a: 'No. Certification shows platform knowledge, not delivery quality. HighLevel\u2019s paid Certified Admin Program ends on 4 January 2027 and is being replaced by the HighLevel Partner Network, and HighLevel states that partners remain responsible for the services they deliver. Ask for work samples, references and details of the provider\u2019s QA process.',
  },
];

export default function GHLClientOnboardingClient() {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = [
      'short-answer',
      'what-involves',
      'task-groups',
      'standardisable',
      'option-va',
      'va-cost',
      'va-needs',
      'option-pp',
      'pp-cost',
      'pp-stop',
      'option-wl',
      'wl-cost',
      'wl-control',
      'side-by-side',
      'calc-cost',
      'cost-scenarios',
      'cheaper',
      'call-based',
      'hidden-costs',
      'five-week',
      'stage-models',
      'first-va',
      'hybrid',
      'quality-security',
      'partner-check',
      'common-mistakes',
      'decision-framework',
      'faq',
      'final-decision',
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
    { id: 'short-answer', title: 'The short answer: which onboarding model fits?' },
    { id: 'what-involves', title: 'What GoHighLevel client onboarding actually involves' },
    { id: 'task-groups', title: 'Task groups' },
    { id: 'standardisable', title: 'Which tasks can be standardised, and which cannot?' },
    { id: 'option-va', title: 'Option 1: hire a dedicated GoHighLevel VA' },
    { id: 'va-cost', title: 'How much does a GoHighLevel VA cost?' },
    { id: 'va-needs', title: 'What a VA needs from you before they can onboard' },
    { id: 'option-pp', title: 'Option 2: pay per client onboarding' },
    { id: 'pp-cost', title: 'How much does pay-per-onboarding cost?' },
    { id: 'pp-stop', title: 'When paying per onboarding stops being cheap' },
    { id: 'option-wl', title: 'Option 3: use a white-label fulfilment team' },
    { id: 'wl-cost', title: 'How much does white-label onboarding cost?' },
    { id: 'wl-control', title: 'How do you scale without losing control of your brand?' },
    { id: 'side-by-side', title: 'VA vs pay per onboarding vs white-label team' },
    { id: 'calc-cost', title: 'How to calculate the real cost of one onboarding' },
    { id: 'cost-scenarios', title: 'What each model costs at 2, 5, 10 and 20 onboardings' },
    { id: 'cheaper', title: 'Is paying per client onboarding cheaper than hiring a VA?' },
    { id: 'call-based', title: 'What if you only need call-based onboarding?' },
    { id: 'hidden-costs', title: 'The hidden costs most agencies leave out' },
    { id: 'five-week', title: 'What happens when five clients sign in the same week?' },
    { id: 'stage-models', title: 'Which model fits each stage of agency growth?' },
    { id: 'first-va', title: 'When should a GoHighLevel agency hire its first VA?' },
    { id: 'hybrid', title: 'When does a hybrid fulfilment model make sense?' },
    { id: 'quality-security', title: 'Keeping quality, security and accountability under control' },
    { id: 'partner-check', title: 'What to check before choosing a partner' },
    { id: 'common-mistakes', title: 'Common mistakes when choosing an onboarding model' },
    { id: 'decision-framework', title: 'Decision framework: five questions' },
    { id: 'faq', title: 'Frequently asked questions' },
    { id: 'final-decision', title: 'Final decision' },
  ];

  const shortAnswerTable = [
    { model: 'Dedicated GoHighLevel VA', best: 'Steady, repeatable onboarding volume built on a good snapshot', cost: 'Fixed monthly cost; cost per client falls as volume rises', risk: 'Owner time spent hiring, training, supervising and checking work; one person is a single point of failure' },
    { model: 'Pay per onboarding', best: 'New agencies, irregular sales, or testing demand', cost: 'Flat fee per client; no cost in quiet months', risk: 'Scope gaps become extra charges; capacity is not reserved when several clients sign at once' },
    { model: 'White-label fulfilment team', best: 'Growing volume, mixed complexity, owners who want out of delivery', cost: 'Monthly hour blocks or hourly; steps up by plan tier', risk: 'Monthly fee whether clients sign or not; dependence on one vendor; shared teams on lower plans' },
  ];

  const taskGroupTable = [
    { group: 'Sub-account setup', activities: 'Create from snapshot, business details, time zone', snapshot: 'Partly', client: 'Business information, users and roles' },
    { group: 'User access', activities: 'Client and staff users, contractor access', snapshot: 'No', client: 'Who can see and change what' },
    { group: 'Domain and website', activities: 'Connect domain, publish snapshot funnels and pages', snapshot: 'Pages yes, domain no', client: 'DNS records, publishing, branding edits' },
    { group: 'Phone and SMS', activities: 'LC Phone number, A2P 10DLC brand and campaign, opt-in wording', snapshot: 'No', client: 'Registration details, use case, compliance' },
    { group: 'Email sending', activities: 'Dedicated sending domain, SPF, DKIM and DMARC records', snapshot: 'No', client: 'DNS records for each client' },
    { group: 'CRM structure', activities: 'Pipelines, stages, custom fields, tags', snapshot: 'Yes', client: 'Client-specific stages and fields' },
    { group: 'Calendars', activities: 'Calendar settings, availability, reminders', snapshot: 'Templates yes', client: 'Staff availability and booking rules' },
    { group: 'Automation', activities: 'Lead response, missed-call text-back, reminders, nurture', snapshot: 'Templates yes', client: 'Edits, branching and testing' },
    { group: 'Integrations', activities: 'Stripe, Google, Meta, Zapier, webhooks', snapshot: 'No', client: 'Credentials, field mapping, testing' },
    { group: 'Data import', activities: 'Contacts and opportunities from CSV', snapshot: 'No', client: 'Cleaning and mapping' },
    { group: 'Testing and QA', activities: 'Submit forms, trigger workflows, book test appointments, send test SMS', snapshot: 'The checklist can be standard', client: 'Every build needs its own test' },
    { group: 'Handover', activities: 'Walkthrough, documentation, training', snapshot: 'Templates yes', client: 'Client-specific explanation' },
  ];

  const vaCostTable = [
    { source: 'VA Masters (offshore GHL VA, page updated October 2026)', price: '$8.50–$16 per hour; about $1,360–$2,560 a month full time (160 hours)', notes: 'Part-time or full-time; no recruitment fee; free replacement (provider claims)' },
    { source: 'Same hourly rate at about 80 hours a month (our calculation)', price: 'About $680–$1,280 a month', notes: 'VA Masters offers part-time but does not publish a part-time monthly price' },
    { source: 'GHL Scale Up dedicated VA plans (publisher)', price: 'Starter $800/month (20 hours); Growth $1,500/month (40 hours); Full-Time $2,500/month (160 hours)', notes: 'Growth lists \u201csub-account & client onboarding\u201d; Full-Time includes all Growth features plus an assigned project manager' },
  ];

  const ppCostTable = [
    { provider: 'Extendly Starter Pack', price: '$149 per onboarding (3-pack)', type: 'Call-based configuration and training' },
    { provider: 'Extendly Growth Pack', price: '$125 per onboarding (10-pack)', type: 'Call-based configuration and training' },
    { provider: 'Extendly Agency Pack', price: '$99 per onboarding (25-pack)', type: 'Call-based configuration and training' },
    { provider: 'HighLevel Marketplace, Basic Account Setup', price: '$299', type: 'Done-for-you; contents not described on the listing' },
    { provider: 'HighLevel Marketplace, Advanced Account Setup', price: '$1,000', type: 'Done-with-you sessions; your involvement required' },
    { provider: 'ECOSIRE Setup & Onboarding', price: '$997 one-time', type: 'One sub-account build; extra workflow $297, custom integration $997' },
  ];

  const wlCostTable = [
    { provider: 'E2M Solutions Starter', price: '$799/month', arrangement: '15–20 hours, shared team' },
    { provider: 'E2M Solutions Standard', price: '$1,299/month', arrangement: '30–35 hours, shared team' },
    { provider: 'E2M Solutions Pro', price: '$2,099/month', arrangement: '50–60 hours, shared team' },
    { provider: 'E2M Solutions Advanced', price: '$3,999/month', arrangement: '100–120 hours, dedicated team' },
    { provider: 'Growthable Ultimate', price: '$649/month + $99 setup', arrangement: 'Support plan including 5 onboarding hours a month, then $100/hour' },
    { provider: 'Growthable Pro', price: '$899/month + $99 setup', arrangement: 'Support plan including 8 onboarding hours a month, then $80/hour' },
    { provider: 'Growthable Agency Enterprise', price: '$2,000/month', arrangement: 'Dedicated VA 20 hours/week plus 10 onboarding hours a month, then $50/hour' },
    { provider: 'Seahawk Media', price: '$79 per development hour', arrangement: 'Hourly, booked in advance' },
  ];

  const sideBySideTable = [
    { factor: 'Payment structure', va: 'Hourly or monthly', pp: 'Per project or pack', wl: 'Monthly hour blocks, hourly or project' },
    { factor: 'Fixed commitment', va: 'Usually yes', pp: 'Usually no', wl: 'Depends on plan; some are month-to-month' },
    { factor: 'Upfront effort', va: 'Recruitment, training, about a month of ramp-up', pp: 'Brief and access per client', wl: 'Kick-off and standards' },
    { factor: 'Cost per client as volume grows', va: 'Falls, because the fixed cost is spread', pp: 'Flat, apart from pack discounts', wl: 'Roughly flat per hour; steps up by tier' },
    { factor: 'Expertise', va: 'One person\u2019s skills', pp: 'Provider\u2019s skills, limited to the package', wl: 'Several skills under one contract' },
    { factor: 'Owner management time', va: 'Highest', pp: 'Medium, per project', wl: 'Lowest, if the project manager layer works' },
    { factor: 'Quality control', va: 'Your process', pp: 'Provider\u2019s process plus your acceptance', wl: 'Provider\u2019s QA plus your acceptance' },
    { factor: 'Capacity in a busy week', va: 'Fixed hours', pp: 'Provider\u2019s queue; not reserved', wl: 'Team cover, within plan limits' },
    { factor: 'Scaling down', va: 'Hard (notice, salary)', pp: 'Easy', wl: 'Moderate; check minimums' },
    { factor: 'Dependency', va: 'A single person', pp: 'Per-project providers', wl: 'A single vendor' },
    { factor: 'Best fit', va: 'Steady, snapshot-based volume and time to manage', pp: 'Low or irregular volume', wl: 'Growing volume, mixed complexity, owner wants out of delivery' },
  ];

  const scenarioTable = [
    { volume: '2', va: '$1,680 ($840): 1 part-time VA', pp: '$1,521 ($761)', wl: '$1,062 ($531)' },
    { volume: '5', va: '$2,885 ($577): 1 full-time VA', pp: '$3,803 ($761)', wl: '$2,530 ($506)' },
    { volume: '10', va: '$4,790 ($479): 1 full-time + 1 part-time VA', pp: '$7,605 ($761)', wl: '$4,712 ($471)' },
    { volume: '20', va: '$8,050 ($403): 2 full-time + 1 part-time VA', pp: '$15,210 ($761)', wl: '$9,273 ($464)' },
  ];

  const breakEvenTable = [
    { fee: '$299', partTime: 'About 4–5 a month', fullTime: 'About 7–8 a month' },
    { fee: '$648', partTime: 'About 2–3 a month', fullTime: 'About 4 a month' },
    { fee: '$997', partTime: 'About 1–2 a month', fullTime: 'About 2–3 a month' },
  ];

  const hiddenCostTable = [
    { cost: 'Recruitment and interviews', va: 'High', pp: 'None', wl: 'Low (choosing a vendor)' },
    { cost: 'Training and SOP writing', va: 'High', pp: 'Medium (brief templates)', wl: 'Medium (kick-off)' },
    { cost: 'Supervision and QA', va: 'High', pp: 'Medium', wl: 'Low to medium' },
    { cost: 'Rework and troubleshooting', va: 'Your cost', pp: 'Change orders', wl: 'Inside plan hours, if available' },
    { cost: 'Idle capacity', va: 'Yes, at low volume', pp: 'None', wl: 'Unused plan hours, if they do not roll over' },
    { cost: 'Replacing people and knowledge', va: 'High when a VA leaves', pp: 'Low', wl: 'Medium if you change vendor' },
    { cost: 'Founder opportunity cost', va: 'Highest', pp: 'Medium', wl: 'Lowest' },
  ];

  const stageTable = [
    { stage: '1. New or early', signals: 'Irregular sales; founder does delivery; cash flow is tight', model: 'Pay per onboarding, or the founder working from a snapshot', watch: 'Fixed costs before demand is proven; use early projects to write your SOP' },
    { stage: '2. Growing', signals: 'Regular monthly sales; founder spends more time building than selling', model: 'Part-time or full-time VA for snapshot work, plus a specialist for integrations; or a small white-label block', watch: 'The break-even point with per-onboarding fees' },
    { stage: '3. Established', signals: 'Predictable volume; more complex builds; clients expect set turnaround', model: 'Dedicated VAs with a lead, or a white-label team with a project manager; often a hybrid', watch: 'Written turnaround, QA checklist and access policy' },
    { stage: '4. Scaling', signals: 'High volume; several builds at once; account management team', model: 'In-house delivery lead with a VA team, and/or a white-label team for overflow and advanced work', watch: 'Reserving capacity ahead of sales campaigns' },
  ];

  const hybridTable = [
    { hybrid: 'Internal VA for snapshot onboarding + specialist or white-label team for integrations and custom builds', when: 'Mixed complexity, common at stages 2–3', extra: 'Clear hand-off rules and two sets of access' },
    { hybrid: 'VA for routine volume + per-onboarding provider for overflow', when: 'Seasonal spikes or sales campaigns', extra: 'Two quality standards unless both use your SOP' },
    { hybrid: 'Internal project manager + outsourced technical execution', when: 'Agency wants to own the client relationship', extra: 'Brief quality becomes critical' },
    { hybrid: 'White-label team for onboarding + internal team for day-to-day support', when: 'Agency wants to own client communication', extra: 'Handover documentation from team to support' },
  ];

  const qualityWhoTable = [
    { question: 'Who fixes build errors?', va: 'Your VA, managed by you', pp: 'The provider, within revision terms', wl: 'The provider via its PM, within agreed terms' },
    { question: 'Who talks to the client?', va: 'Usually you', pp: 'You, or the provider under your brand', wl: 'Usually you; some teams join calls under your brand' },
    { question: 'What if the person is unavailable?', va: 'No cover unless you arrange it', pp: 'The provider\u2019s problem, but your client waits', wl: 'Team cover, if the plan includes it' },
    { question: 'What about issues after launch?', va: 'Same VA, if hours allow', pp: 'Often out of scope (ECOSIRE includes 30 days of email support)', wl: 'Depends on the plan' },
  ];

  const partnerQuestions = [
    'Can you show two or three GoHighLevel builds similar to our clients, such as a demo sub-account or screenshots?',
    'Who builds, who checks the work, who is our contact, and who covers when they are away?',
    'What exactly is included in each onboarding, and what do integrations, migrations and custom workflows cost?',
    'What is the turnaround from a complete brief to handover, and how quickly do you answer questions?',
    'What do you test before handover, and will you use our checklist?',
    'What is your revision policy, and how long do you support a build after launch?',
    'Will you work with Account-type users limited to selected sub-accounts, and how do you store credentials?',
    'Do you ever contact our clients, and under which name and email?',
    'How many onboardings can you start in one week, and how much notice do you need for a spike?',
    'What are the minimum term, unused-hour rules and notice period, and what do we receive if we leave?',
    'What time zone do you work in, and how much overlap is there with our clients?',
    'Who contacts HighLevel support about platform bugs?',
  ];

  const commonMistakes = [
    'Hiring a general VA without testing GoHighLevel skills. Result: broken automations and slow onboarding. Use a paid test task in a sandbox sub-account.',
    'Choosing on hourly rate alone. Review and rework can make a cheap rate expensive. Compare cost per finished onboarding.',
    'Assuming a snapshot completes the onboarding. Domains, email authentication, A2P, integrations and contacts all need client-specific work.',
    'Outsourcing without a written scope. Vague briefs lead to change orders and disputes. List inclusions and exclusions.',
    'Expecting one VA to handle unlimited clients. Plan capacity in hours, not client numbers.',
    'Skipping QA. Errors reach clients. Test against a checklist and get client sign-off.',
    'Sharing more access than needed. Use Account-type users and least privilege, and remove access at the end.',
    'Not owning your process. If the SOPs live only in a contractor\u2019s head, you cannot switch providers.',
    'Confusing onboarding with ongoing support. Price and contract them separately.',
    'Scaling sales without scaling delivery. Reserve capacity before campaigns, not after the backlog appears. If a build has already stalled, see whether someone can take over an unfinished setup.',
  ];

  const decisionQuestions = [
    'How many onboardings do you do a month, and how predictable is that? Low or irregular volume points to pay per onboarding. Steady volume points to a VA or a white-label block.',
    'How much of each build is standard? Mostly snapshot-based work suits a VA. Frequent integrations, migrations or custom logic suit a specialist or a team.',
    'How many hours a month can you spend managing delivery? Few hours points to white-label or per-onboarding. If you or a lead have time, a VA becomes realistic.',
    'Do you need tight control over every client contact? If yes, keep client communication in-house and outsource only the build, whichever model you choose.',
    'Do you prefer fixed or variable costs? Variable costs favour per-onboarding. Fixed costs favour a VA or a monthly white-label plan.',
  ];

  const sources = [
    'HighLevel: Snapshots overview (modified 9 October 2026)',
    'HighLevel: Create a new sub-account using a snapshot (modified 19 November 2025)',
    'HighLevel: Manage agency user roles and permissions (modified 10 November 2026)',
    'HighLevel: Manage A2P registrations using the Agency Trust Center (modified 7 December 2026)',
    'HighLevel: Certified Admin Program to HighLevel Partner Network transition FAQs (modified 23 November 2026)',
    'HighLevel Marketplace: HighLevel setup service',
    'US Bureau of Labor Statistics: Employer Costs for Employee Compensation, June 2026',
    'Provider pricing pages (checked 18–19 December 2026): VA Masters, Extendly, ECOSIRE, E2M Solutions, Growthable, Seahawk Media',
  ];

  const ProjectHelpCard = () => (
    <div className="bg-[#0B1628] rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#2A3F5F]">
      <div className="text-xl font-bold text-white mb-2 flex justify-center">Project Help</div>
      <p className="text-[15px] text-white/60 leading-relaxed mb-4">Get quick guidance on your onboarding model.</p>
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
          <span className="text-[#1A2236] font-medium">GoHighLevel Client Onboarding</span>
        </div>
      </nav>

      <section className="bg-[#0B1628] py-12 md:py-[72px] px-4 md:px-6 relative overflow-hidden">
        <div className="absolute -top-[120px] -right-[120px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(14,155,240,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute -bottom-[80px] -left-[80px] w-[360px] h-[360px] bg-[radial-gradient(circle,rgba(37,201,125,0.08)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">Hire Guide</span>
            <span className="bg-[rgba(37,201,125,0.15)] text-[#25C97D] text-[11px] font-semibold px-2.5 py-1 rounded-full">GoHighLevel</span>
            <span className="bg-[rgba(248,208,0,0.15)] text-[#F8D000] text-[11px] font-semibold px-2.5 py-1 rounded-full">Client Onboarding</span>
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">2026</span>
          </div>

          <h1 className="text-[clamp(28px,6vw,46px)] font-extrabold leading-[1.2] md:leading-[1.15] text-white mb-4 md:mb-5 tracking-[-0.02em]">
            GoHighLevel Client Onboarding: Hire a VA, Pay Per Onboarding or Use a White-Label Team?
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
              <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-sm font-medium text-white">Radhika Agrawal</div>
              <div className="text-xs text-white/50">VP Growth &amp; Marketing, GHL Scale Up &middot; <span className="italic">Last updated: 17 December 2026</span></div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 md:p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-[#F8D000]" />
              <span className="text-xs font-bold uppercase tracking-wider text-white/60">Short Answer</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              GoHighLevel client onboarding is the work of turning a newly signed client into a configured, tested sub-account they can actually use: snapshot, domain, phone and A2P registration, email sending, calendars, pipelines, automations, quality checks and handover. As an agency grows, someone other than the founder usually has to do that work. There are three common ways to staff it: hire a dedicated GoHighLevel VA, pay a specialist per onboarding, or use a white-label fulfilment team.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/services/virtual-assistant"
              className="group inline-flex items-center gap-2 bg-[#F8D000] text-[#0B1421] font-bold px-6 py-3 rounded-lg hover:bg-[#FFE44D] transition-all hover:shadow-lg hover:scale-105"
            >
              <Rocket className="w-4 h-4" />
              GHL Scale Up VA Plans
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#short-answer"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20"
            >
              See the Models Compared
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
                  <div className="text-xs text-white/50">VP Growth &amp; Marketing</div>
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
                  src="/blog/gohighlevel-client-onboarding-va-vs-pay-per-onboarding-vs-white-label.png"
                  alt="Comparison of three GoHighLevel client onboarding models: dedicated VA, pay per onboarding and white-label fulfilment team"
                  width={1600}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
              </div>
              <div className="bg-[#F8F9FB] px-4 py-2.5 text-xs text-[#5C6880] border-t border-[#DDE1E9] flex items-center gap-2">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Comparison of three GoHighLevel client onboarding models: dedicated VA, pay per onboarding and white-label fulfilment team</span>
              </div>
            </div>

            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The short version: paying per onboarding suits low or irregular volume because you pay nothing in quiet months. A dedicated VA becomes cheaper on fees once you onboard several standard clients a month and have time to manage them. A white-label team can cost about the same as a small VA team at higher volume, but takes far less of the owner&rsquo;s time. The right answer depends on your volume, how complex your builds are and how many hours you can spend managing delivery.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              This guide compares the three models using dated, published prices and an illustrative cost model you can adapt to your own numbers. GHL Scale Up sells dedicated GoHighLevel VA plans, so we disclose that wherever our own pricing appears.
            </p>

            <h2 id="short-answer" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              The short answer: which onboarding model fits your agency?
            </h2>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Model</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Best suited to</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">How the cost behaves</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Main risk</th>
                  </tr>
                </thead>
                <tbody>
                  {shortAnswerTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.model}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.best}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.cost}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.risk}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Three quick rules of thumb:</strong></p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>If you onboard one or two clients occasionally, avoid fixed costs: pay per onboarding or do it yourself from a snapshot.</li>
              <li>If you onboard several standard clients every month and have time to manage someone, a dedicated VA usually has the lowest fees.</li>
              <li>If you need several skills (automation, integrations, A2P, QA) or your own time is the bottleneck, look seriously at a white-label team or a hybrid.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              These are starting points, not fixed thresholds. The break-even point moves a lot with the fee you pay, the hours each onboarding takes and what your time is worth, as the cost section below shows.
            </p>

            <h2 id="what-involves" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What GoHighLevel client onboarding actually involves
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Before comparing who should do the work, it helps to agree on what the work is. In GoHighLevel, each client lives in its own sub-account. Onboarding means configuring that sub-account for the client&rsquo;s business, connecting the services it depends on, testing it and handing it over.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">It is useful to separate three scopes, because prices and providers differ for each:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Standard onboarding:</strong> a sub-account created from your snapshot, then the domain, phone number and A2P registration, email sending, calendars, pipeline, template automations, testing and handover.</li>
              <li><strong className="text-[#1A2236]">Advanced implementation:</strong> custom workflow logic, third-party integrations, data migration, SaaS configuration or AI agents.</li>
              <li><strong className="text-[#1A2236]">Ongoing support:</strong> everything after go-live, such as change requests, fixes and questions.</li>
            </ul>
            <h3 id="task-groups" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Task groups</h3>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Task group</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Typical activities</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Can a snapshot standardise it?</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Client-specific work</th>
                  </tr>
                </thead>
                <tbody>
                  {taskGroupTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.group}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.activities}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.snapshot}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.client}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Not every client needs every row. Write the scope down before you estimate time or cost, because &ldquo;onboarding&rdquo; can mean two hours of configuration or several days of build work.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              For the snapshot-led approach to onboarding, see our guide to{' '}
              <Link href="/blog/gohighlevel-for-agencies" className="text-[#0E9BF0] hover:underline">snapshot-based onboarding for agencies</Link>.
            </p>

            <h2 id="standardisable" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Which onboarding tasks can be standardised, and which cannot?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              HighLevel snapshots let you reuse a configuration across many client sub-accounts. According to HighLevel&rsquo;s Snapshots overview (last modified 9 October 2026), a snapshot can carry assets such as:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Workflows and Voice AI agents</li>
              <li>Funnels, forms and email templates</li>
              <li>Calendars</li>
              <li>Pipelines, custom fields and tags</li>
              <li>Reports and dashboards</li>
              <li>Memberships, documents and knowledge bases</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The same page is clear that snapshots transfer configuration, not live account activity or customer records. They do not copy contacts, appointments, conversations, reputation data, Stripe connections and other integrations, phone numbers assigned to Voice AI agents, LinkedIn Lead Gen Forms or private dashboards.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Two more details matter for onboarding. When you create a sub-account from a snapshot, funnels and websites arrive as drafts and are not live until you connect a custom domain and publish them. Only one snapshot can be selected at creation, and an applied snapshot cannot be &ldquo;unloaded&rdquo;; you remove unwanted elements manually.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A2P registration is also per client. HighLevel&rsquo;s Agency Trust Center article (modified 7 December 2026) states that each sub-account needs its own approved brand and verified campaign. The Trust Center gives an agency-wide view of those registrations, but only to Agency Owners and Agency Admins on the $497/month plan who use LC Phone. Our guide to{' '}
              <Link href="/blog/a2p-registration-for-agencies" className="text-[#0E9BF0] hover:underline">A2P registration for agency clients</Link>{' '}
              covers the process.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              This is the practical dividing line between models. Snapshot work (installing, adjusting pipelines, editing template automations) is repeatable and suits a trained VA with a checklist. Domains, email authentication, A2P registration, integrations and new automation logic change with every client and need more experience, or at least a careful review. Importing a snapshot does not mean the account is ready.
            </p>

            <h2 id="option-va" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Option 1: hire a dedicated GoHighLevel VA
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A dedicated GoHighLevel VA (often shortened to &ldquo;GHL VA&rdquo;) is one person who works inside your agency&rsquo;s HighLevel account on a part-time or full-time basis. You pay for their hours, not per client, and they learn your snapshot, your SOPs and your standards over time. For a fuller explanation of the role, see{' '}
              <Link href="/blog/gohighlevel-consultant-vs-developer-vs-va" className="text-[#0E9BF0] hover:underline">what a GoHighLevel VA can and cannot do</Link>.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">You can hire one in four main ways:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Freelance marketplaces such as Upwork or OnlineJobs.ph, where you handle vetting, contracts and replacement yourself.</li>
              <li>VA staffing firms, which recruit, handle payroll and replace staff if needed.</li>
              <li>Managed GoHighLevel VA plans from a HighLevel agency, where the provider supplies and manages the VA.</li>
              <li>A direct remote employee, with all the employment obligations that brings.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A general admin VA and a GoHighLevel VA are not the same hire. Someone who can manage an inbox cannot necessarily build a workflow, register an A2P campaign or debug a calendar. Test GoHighLevel skills specifically, ideally with a paid task in a sandbox sub-account. If you need help finding candidates, see{' '}
              <Link href="/blog/where-to-hire-gohighlevel-experts" className="text-[#0E9BF0] hover:underline">where to find GoHighLevel specialists</Link>.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">What a GoHighLevel VA can handle in onboarding</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">With a documented process, a capable VA can usually handle:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Creating sub-accounts from your snapshot and filling in business settings</li>
              <li>Adjusting pipelines, custom fields, tags, forms and calendars</li>
              <li>Editing template automations and running the test checklist</li>
              <li>Connecting domains and publishing pages where you have a DNS SOP</li>
              <li>Importing clean contact lists</li>
              <li>Preparing handover notes and routine account maintenance</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              New automation logic, integrations, complex DNS and A2P submissions are where a VA most often needs review or specialist help. The distinction is between someone who can operate GoHighLevel and someone who can design and own a complete implementation.
            </p>

            <h2 id="va-cost" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How much does a GoHighLevel VA cost?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              There is no verified market average for GoHighLevel VA pay. The figures below are published provider prices, checked on 19 December 2026.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Source</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Published price</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {vaCostTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.source}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.price}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <em>Disclosure: this article is published by GHL Scale Up. Our own plans are included as one provider&rsquo;s pricing, not as an independent benchmark.</em>
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              US-based or offshore? Most published GoHighLevel VA pricing is for offshore staff. If you employ someone in the US, the wage is not the full cost. The US Bureau of Labor Statistics reported that, in June 2026, benefits made up 30.0% of private-industry employer compensation costs ($14.07 of $46.89 per hour) (BLS Employer Costs for Employee Compensation). A rough way to estimate a US employee&rsquo;s loaded cost is therefore the hourly wage divided by 0.70, or about 1.43 times the wage, before recruitment, equipment and management time. For broader GoHighLevel rates, see{' '}
              <Link href="/blog/how-much-does-it-cost-to-hire-a-gohighlevel-expert" className="text-[#0E9BF0] hover:underline">what it costs to hire a GoHighLevel expert</Link>.
            </p>

            <h2 id="va-needs" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What a VA needs from you before they can onboard clients
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              A VA does not arrive ready to run your onboarding. Before they produce reliable work, you need to provide:
            </p>
            <ol className="space-y-2 mb-6 text-sm text-[#5C6880] list-decimal list-inside">
              <li>A skills test and a short trial on a sandbox sub-account.</li>
              <li>A tested snapshot and a written onboarding SOP.</li>
              <li>A scoped user account in HighLevel (see the security section below).</li>
              <li>A task queue, so they know which client is next and what &ldquo;done&rdquo; means.</li>
              <li>A QA review of their first builds, then spot checks.</li>
              <li>A backup plan for leave and illness.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              VA Masters&rsquo; own published 30-day plan spends the first two weeks on access, an audit and SOPs, and only then moves to the first real builds. Expect roughly a month before a new VA is working at full speed.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Where a single VA becomes a bottleneck</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              One VA means fixed capacity and one point of failure. If each standard onboarding takes 10 hours and only 60% of a full-time VA&rsquo;s time goes to onboarding (the rest goes on client requests, admin and meetings), one full-time VA can handle about nine standard onboardings a month. Beyond that, onboardings queue up. Holidays, illness or a resignation stop delivery altogether unless you have cover. And if the VA lacks integration or A2P experience, those tasks come back to you.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">When does hiring a VA make sense?</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A dedicated VA fits when onboarding volume is steady and predictable, most builds come from your snapshot, someone in the business has time to manage and check their work, and there is ongoing account-management work to fill the VA&rsquo;s remaining hours. That last point matters: a VA who also handles client change requests and routine maintenance can be worth it even in months with few new clients.
            </p>

            <h2 id="option-pp" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Option 2: pay per client onboarding
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              In this model you pay a provider a fee for each client onboarding instead of paying for anyone&rsquo;s time each month. It differs from hiring a freelancer by the hour because you buy a defined package with an agreed scope. Many sellers are individual freelancers; for the trade-offs there, see{' '}
              <Link href="/blog/gohighlevel-agency-vs-freelancer" className="text-[#0E9BF0] hover:underline">choosing between a freelancer and an agency</Link>.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">A typical pay-per-onboarding process looks like this:</p>
            <ol className="space-y-2 mb-6 text-sm text-[#5C6880] list-decimal list-inside">
              <li>Your agency signs a new client.</li>
              <li>You complete the provider&rsquo;s intake form or brief.</li>
              <li>You give the provider scoped access to the client&rsquo;s sub-account.</li>
              <li>The provider configures the account, and in some packages runs calls with your client under your brand.</li>
              <li>You review and test the result.</li>
              <li>The account is handed over to the client.</li>
              <li>You pay the agreed fee, or draw from a pre-paid pack.</li>
            </ol>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">What is usually included in a per-onboarding package?</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">Scope varies more than price. Three published examples show the range:</p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Call-based onboarding (Extendly):</strong> a white-labelled two-call process. The first call covers A2P registration, domain and custom email, phone numbers, social integrations, Google Business Profile, web chat and custom values; the second trains the client. It comes with an onboarding snapshot, intake form, email sequence, check-ins and an SOP (Extendly, published 5 June 2026).</li>
              <li><strong className="text-[#1A2236]">Build package (ECOSIRE):</strong> account configuration, up to 3 pipelines, one funnel or landing page, up to 5 basic workflows, calendar setup, email and SMS templates, and 2 hours of training. Turnaround is stated as 5–7 business days, with 30 days of email support (ECOSIRE).</li>
              <li><strong className="text-[#1A2236]">HighLevel Marketplace setup services:</strong> done-for-you and done-with-you options listed by HighLevel Inc. The listing page names the packages but does not describe their contents (HighLevel Marketplace).</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Before you buy, confirm whether the fee covers snapshot installation, custom workflows, integrations, email and phone setup, A2P, testing, revisions and training, and what each extra costs.
            </p>

            <h2 id="pp-cost" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How much does pay-per-onboarding cost?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              These are provider-published prices checked on 19 December 2026. They are examples, not market averages, and the scopes differ.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Provider</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Published price</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Type of service</th>
                  </tr>
                </thead>
                <tbody>
                  {ppCostTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.provider}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.price}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.type}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              So, how much should a GoHighLevel agency expect to pay to outsource client onboarding? From these examples, roughly $99–$149 per client for guided, call-based configuration, and roughly $300–$1,000 for a done-for-you build of a single sub-account, with integrations and extra workflows often charged on top. A $149 guided onboarding is not a substitute for a $997 build. Compare what you get, not just the headline price.
            </p>

            <h2 id="pp-stop" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              When paying per onboarding stops being the cheap option
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Pay-per-onboarding has no fixed cost, so it is usually cheapest at low volume. It becomes less attractive when:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Volume rises.</strong> The fee repeats with every client, while a VA&rsquo;s fixed cost spreads across more clients.</li>
              <li><strong className="text-[#1A2236]">Scope gaps appear.</strong> Anything outside the package becomes a change order.</li>
              <li><strong className="text-[#1A2236]">Coordination adds up.</strong> Each project still needs a brief, access, answers to questions and a final review from your side.</li>
              <li><strong className="text-[#1A2236]">Capacity is not reserved.</strong> If several clients sign in one week, your projects join the provider&rsquo;s queue.</li>
              <li><strong className="text-[#1A2236]">Consistency varies.</strong> Different providers, or different people at one provider, may build things differently.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The cost section below shows where a dedicated VA starts to beat full-build fees under stated assumptions.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">When does paying per onboarding make sense?</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              It suits new agencies, agencies with seasonal or unpredictable sales, and agencies with a strong snapshot that only need help with specific tasks. It is also a low-risk way to learn what onboarding really involves before hiring, and the first few outsourced projects can become the basis of your own SOP.
            </p>

            <h2 id="option-wl" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Option 3: use a white-label GoHighLevel fulfilment team
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A white-label fulfilment team is an external company that does technical delivery under your agency&rsquo;s brand. You keep the client relationship; the team builds, configures and tests behind the scenes, usually through a project manager. Arrangements range from monthly hour blocks to hourly or project billing.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              White-label fulfilment is not the same as white-labelling the HighLevel platform. Fulfilment means outsourcing the work. Platform white-labelling means rebranding the software for your clients, which is covered in our guide to{' '}
              <Link href="/blog/gohighlevel-white-label" className="text-[#0E9BF0] hover:underline">white-labelling the HighLevel platform itself</Link>. It also differs from a white-label support desk that answers your clients&rsquo; day-to-day questions; we compare those in{' '}
              <Link href="/blog/white-label-gohighlevel-support-providers" className="text-[#0E9BF0] hover:underline">white-label GoHighLevel support providers compared</Link>.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">What a white-label GoHighLevel team actually does</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Depending on the provider and plan, a white-label team may handle sub-account configuration, CRM setup, snapshot customisation, workflow builds, funnels, email and SMS setup, integrations, troubleshooting, testing, documentation and ongoing support. Some offer full fulfilment; others cover only selected services.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">Two structural questions matter more than the service list:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Shared or dedicated team?</strong> E2M Solutions, for example, lists a shared team on its first three monthly plans and a dedicated team only on its top plan. On shared plans, your work competes with other agencies&rsquo; work.</li>
              <li><strong className="text-[#1A2236]">Who manages delivery?</strong> Providers commonly offer a project manager as a single point of contact. Confirm who builds, who checks the work and who covers when people are away.</li>
            </ul>

            <h2 id="wl-cost" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How much does white-label GoHighLevel onboarding cost?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              White-label pricing is usually sold by time rather than per client. Published examples, checked 18–19 December 2026:
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Provider</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Published price</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Arrangement</th>
                  </tr>
                </thead>
                <tbody>
                  {wlCostTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.provider}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.price}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.arrangement}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              E2M&rsquo;s blocks work out at roughly $33–$53 per hour. If one standard onboarding takes about 10 hours, that is very roughly $330–$530 of plan time per client, before your own coordination time. Before signing, ask whether unused hours roll over, whether there is a minimum term, and how work beyond the block is billed. E2M states its plans are month-to-month; its page does not mention rollover.
            </p>
            <h3 id="wl-control" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">How do you scale onboarding without losing control of your brand?</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              The main worry with white-label fulfilment is losing control of the client relationship. Agree these points in writing:
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li>Whether the team ever contacts your clients, and under which name, email address and phone number.</li>
              <li>Which domains, email senders and templates they may use.</li>
              <li>Who approves work before the client sees it.</li>
              <li>Response times and turnaround, and what happens when they are missed.</li>
              <li>Who owns the SOPs, snapshots and documentation if you part ways.</li>
            </ul>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">When does a white-label team make sense?</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A white-label team fits when you regularly run several onboardings at once, need skills no single hire has, or are spending too much time coordinating freelancers. It is not automatically the cheapest option. Its value is often lower owner time and more delivery capacity rather than the lowest fee.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Can one provider handle both GoHighLevel onboarding and day-to-day support?</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Yes, some providers sell both, for example support plans that include monthly onboarding hours. But onboarding and ongoing support are different jobs with different pricing. Onboarding is a defined project that ends at handover; support is open-ended. If one provider does both, make sure the agreement lists the onboarding hours, support hours, response times and the price of anything beyond them. Otherwise support requests quietly eat the time you were paying for onboarding.
            </p>

            <h2 id="side-by-side" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              VA vs pay per onboarding vs white-label team: side-by-side comparison
            </h2>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Factor</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Dedicated VA</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Pay per onboarding</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">White-label team</th>
                  </tr>
                </thead>
                <tbody>
                  {sideBySideTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.factor}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.va}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.pp}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.wl}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              No model wins on every row. A VA usually has the lowest fees when well utilised, pay-per-onboarding has the lowest commitment, and a white-label team usually asks the least of your time.
            </p>

            <h2 id="calc-cost" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to calculate the real cost of onboarding one GoHighLevel client
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The invoice is only part of the cost. A fair comparison includes your own time and any fixed costs that come with each model:
            </p>
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-4">
              <p className="text-sm text-[#1A2236]">
                <strong>Cost per onboarding</strong> = (monthly provider or staff cost &divide; onboardings completed) + (owner hours per onboarding &times; owner hourly value) + (fixed management hours &divide; onboardings &times; owner hourly value) + expected rework
              </p>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Worked example:</strong> a provider charges $500 for an onboarding. You spend 2 hours writing the brief, answering questions and checking the build, and you value your time at $75 an hour. You also allocate $50 per client for recurring management (supplier calls, SOP updates).
            </p>
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-4">
              <p className="text-sm text-[#1A2236]">
                $500 + (2 &times; $75) + $50 = $700
              </p>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The real cost is $700, not $500. Run the same calculation with your own fee, hours and hourly value for each model you are considering.
            </p>

            <h2 id="cost-scenarios" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What each model costs at 2, 5, 10 and 20 onboardings a month
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The table below is illustrative. It is built from the published prices above and the assumptions listed. It is not market data, and your numbers will differ.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Assumptions</strong></p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>A standard onboarding takes 10 working hours. (There is no published standard: light onboardings may take about 4 hours, advanced ones 25 hours or more.)</li>
              <li>Owner time is valued at $75 an hour.</li>
              <li>VA: offshore, at the VA Masters midpoint of $1,960 a month full time (160 hours) or $980 part time (80 hours). 60% of VA hours go to onboarding. Owner time per VA: 40 hours to hire and train, spread over 12 months; 4 hours a month of supervision; plus 1 hour of QA per onboarding.</li>
              <li>Pay per onboarding (full build): $648 per client, the midpoint of $299 and $997. Call-based: $149 per client. Owner time is 1.5 hours per onboarding. Change orders are not priced.</li>
              <li>White-label: E2M blocks matched to 10 hours per onboarding ($799 for 2 clients, $2,099 for 5, $3,999 for 10, and two $3,999 blocks for 20, since no public plan is that large). Owner time is 0.75 hours per onboarding plus 2 hours a month of relationship management.</li>
              <li>Excluded: HighLevel subscriptions, LC Phone, A2P and other usage fees (paid in every model), software seats, rework and client churn.</li>
            </ul>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Onboardings a month</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Dedicated VA: total (per client)</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Pay per onboarding, full build: total (per client)</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">White-label team: total (per client)</th>
                  </tr>
                </thead>
                <tbody>
                  {scenarioTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.volume}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.va}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.pp}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.wl}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Totals include the value of the owner&rsquo;s time. Owner hours each month in the VA model are about 9, 12, 25 and 42 hours at the four volumes, compared with about 3.5, 6, 9.5 and 17 hours for the white-label model.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">What the numbers show</h3>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li>At 2 a month, the VA is the most expensive option per client. Most of the paid hours are not onboarding, unless you have other work for the VA. Pay-per-onboarding and a small white-label block avoid paying for idle time.</li>
              <li>At 5 and 10 a month, the VA and white-label totals are close, with white-label slightly lower in this illustration. The difference is mainly in whose time is used: the VA model needs roughly two to three times as many owner hours.</li>
              <li>At 20 a month, the VA team has the lowest total, but the owner is now spending about 42 hours a month managing three people. At that point most agencies need a delivery lead, which this table does not price.</li>
              <li>Full-build pay-per-onboarding is the most expensive option from 5 a month upwards, because the fee repeats for every client.</li>
              <li>Changing the assumptions moves the answer. If onboardings take 25 hours rather than 10, VA and white-label costs rise roughly in proportion, because both are priced by time, while per-onboarding fees stay the same unless the provider reprices the scope. If you value your time more highly, the VA model loses ground fastest because it uses the most owner hours.</li>
            </ul>

            <h2 id="cheaper" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Is paying per client onboarding cheaper than hiring a VA?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              At low volume, usually yes. Under the assumptions above, a full-time VA beats a $648 full-build fee at about 4 onboardings a month, and a part-time VA beats it at 2 to 3. But the break-even point depends heavily on the fee:
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Per-onboarding fee</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Break-even vs part-time VA</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Break-even vs full-time VA</th>
                  </tr>
                </thead>
                <tbody>
                  {breakEvenTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.fee}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.partTime}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.fullTime}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              These break-even points also assume the VA has spare capacity, is already trained and does not need more of your time than assumed. Treat them as a way to frame your own calculation, not as hiring thresholds.
            </p>

            <h2 id="call-based" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What if you only need call-based onboarding?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Call-based onboarding is a different, smaller scope. Using Extendly&rsquo;s $149 price and 1.5 owner hours per client, the illustrative cost is about $262 per onboarding at every volume ($523 for 2, $1,308 for 5, $2,615 for 10 and $5,230 for 20). That is the lowest figure in this guide, but it is not a like-for-like alternative to a done-for-you build. It suits agencies with a strong snapshot whose clients mainly need configuration and training, not custom workflows or integrations.
            </p>

            <h2 id="hidden-costs" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              The hidden costs most agencies leave out
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The cheapest hourly rate is not the cheapest onboarding. These costs rarely appear on an invoice:
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Hidden cost</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Dedicated VA</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Pay per onboarding</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">White-label team</th>
                  </tr>
                </thead>
                <tbody>
                  {hiddenCostTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.cost}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.va}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.pp}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.wl}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A common pattern: an agency hires an affordable VA, then the founder spends several hours a week explaining tasks, checking work and fixing mistakes. The salary looked low, but the real cost per onboarding is much higher once those hours are counted. Outsourcing does not remove this entirely either. Every model still needs clear briefs, someone to answer questions and a final quality check.
            </p>

            <h2 id="five-week" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What happens when five clients sign in the same week?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A fulfilment model should cope with a good sales week, not just an average one. Imagine an agency that usually onboards two or three clients a month and then closes five in one week.
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Dedicated VA:</strong> at 10 hours each, five onboardings is 50 hours of work, more than a full-time VA&rsquo;s onboarding share for the week. Some clients wait, or you need temporary help.</li>
              <li><strong className="text-[#1A2236]">Pay per onboarding:</strong> you can order five more projects, but they join the provider&rsquo;s queue. Turnaround depends on their capacity that week.</li>
              <li><strong className="text-[#1A2236]">White-label team:</strong> a team can spread work across people, but a small hour block will not cover 50 hours. Check whether you can buy extra hours at short notice and at what price.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The lesson is to plan delivery capacity alongside sales. If you are about to run a promotion or a sales push, reserve capacity before the clients sign, either by booking extra hours or by agreeing an overflow arrangement with a second provider.
            </p>

            <h2 id="stage-models" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Which model fits each stage of agency growth?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              These stages are described by signals, not fixed client numbers, because complexity and available time matter as much as volume.
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Stage</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Signals</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Model most likely to fit</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Watch out for</th>
                  </tr>
                </thead>
                <tbody>
                  {stageTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.stage}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.signals}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.model}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.watch}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="first-va" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              When should a GoHighLevel agency hire its first VA?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Consider hiring when recurring onboarding and account work would keep a VA reasonably busy every month, you have a tested snapshot and a written SOP, and you or someone else has time to manage them. In the illustration above, a full-time VA starts to beat full-build fees at about four onboardings a month, and a part-time VA earlier, but your own fees and hours could move that point a long way.
            </p>

            <h2 id="hybrid" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              When does a hybrid fulfilment model make sense?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Many agencies end up combining models:
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Hybrid</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">When it works</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Extra coordination</th>
                  </tr>
                </thead>
                <tbody>
                  {hybridTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.hybrid}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.when}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.extra}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A hybrid is not automatically better. It adds hand-offs, duplicate access and split accountability. It works only when every sub-account has a clear owner at each stage.
            </p>

            <h2 id="quality-security" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Keeping quality, security and accountability under control
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Whichever model you choose, your agency remains responsible for what your client receives and for who can access their data.
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li><strong className="text-[#1A2236]">Use a standard onboarding checklist.</strong> List every step from sub-account creation to handover, so any VA or provider works to the same definition of &ldquo;done&rdquo;.</li>
              <li><strong className="text-[#1A2236]">Test before handover.</strong> Submit forms, trigger workflows, book test appointments, send test SMS and check integrations. Ideally someone other than the builder does the testing. Our guide on how to{' '}
                <Link href="/blog/test-gohighlevel-snapshot-before-client-launch" className="text-[#0E9BF0] hover:underline">test your snapshot in a new sub-account</Link>{' '}
                covers this in detail.
              </li>
              <li><strong className="text-[#1A2236]">Give each person only the access they need.</strong> HighLevel&rsquo;s user roles and permissions guide (modified 10 November 2026) distinguishes Agency-type users from Account-type users, who &ldquo;access only selected sub-accounts&rdquo;. HighLevel advises using &ldquo;the least amount of access required for each user&rsquo;s responsibilities&rdquo;, reviewing permissions periodically and warns that disabling Enhanced Security increases risk. In practice: give each contractor their own Account-type user limited to the sub-accounts they are onboarding, never a shared login, and avoid agency-admin access for per-project providers.</li>
              <li><strong className="text-[#1A2236]">Remove access when the work ends.</strong> Downgrade or delete contractor users at handover and review access regularly, especially when several outside providers are involved.</li>
              <li><strong className="text-[#1A2236]">Keep A2P responsibility in-house.</strong> The Agency Trust Center is limited to Agency Owners and Agency Admins, so a contractor with an Account-type user will not see it. Your agency remains responsible for the business and compliance details submitted for each client.</li>
              <li><strong className="text-[#1A2236]">Put responsibilities in writing.</strong> Your agreement should cover scope and exclusions, what you must supply, what counts as finished, revisions, turnaround and response times, who talks to the client, data handling, access removal, ownership of snapshots and SOPs, and exit and handover. This is a practical checklist, not legal advice. An NDA is useful, but it does not secure client data on its own; access controls do most of that work.</li>
            </ol>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Question</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Dedicated VA</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Pay per onboarding</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">White-label team</th>
                  </tr>
                </thead>
                <tbody>
                  {qualityWhoTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.question}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.va}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.pp}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.wl}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="partner-check" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What to check before choosing an outsourcing or white-label partner
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Judge a partner by evidence of delivery, not marketing. Ask:
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              {partnerQuestions.map((q, idx) => (
                <li key={idx}>{q}</li>
              ))}
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A badge is not proof of quality. HighLevel&rsquo;s paid Certified Admin Program sunsets on 4 January 2027 and is being replaced by the HighLevel Partner Network. HighLevel&rsquo;s own transition FAQ states that partners &ldquo;remain responsible for the services they agree to deliver&rdquo;. Ask for work samples and references whatever credentials a provider shows.
            </p>

            <h2 id="common-mistakes" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Common mistakes when choosing an onboarding model
            </h2>
            <ol className="space-y-2 mb-6 text-sm text-[#5C6880] list-decimal list-inside">
              {commonMistakes.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>

            <h2 id="decision-framework" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Decision framework: choose your onboarding model in five questions
            </h2>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              {decisionQuestions.map((q, idx) => (
                <li key={idx}>{q}</li>
              ))}
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If your answers point in different directions, that is usually a sign a hybrid will fit better than any single model.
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

            <h2 id="final-decision" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Final decision: hire, pay per project or build a fulfilment partnership?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Choosing how to staff GoHighLevel client onboarding is an operating decision, not just a pricing one. A dedicated VA works well when volume is steady, builds are repeatable and someone has time to manage them. Paying per onboarding keeps costs variable while demand is uncertain. A white-label team gives you more skills and capacity for less of your own time, at a monthly cost.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Before you decide, work out what one finished, tested onboarding costs you under each model, including your own hours. Then ask what happens if your volume doubles next quarter. The best model is the one that keeps delivery reliable as you grow, not the one with the lowest invoice.
            </p>

            <div className="bg-gradient-to-br from-[#0B1628] to-[#1C2E4A] rounded-xl p-6 text-center my-6">
              <p className="text-white/80 text-sm mb-4 max-w-lg mx-auto">
                <strong className="text-white">Need more GoHighLevel onboarding capacity?</strong>
              </p>
              <p className="text-white/60 text-sm mb-4 max-w-lg mx-auto">
                If you want a dedicated person to handle recurring sub-account setup, CRM configuration and client onboarding, see GHL Scale Up&rsquo;s dedicated GoHighLevel VA plans. Or book a call to talk through your onboarding volume and the level of support you need.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/services/virtual-assistant" className="inline-flex items-center gap-2 bg-[#F8D000] text-[#0B1421] font-bold px-6 py-3 rounded-lg hover:bg-[#FFE44D] transition-all">
                  <MessageCircle className="w-4 h-4" />
                  GHL Scale Up&rsquo;s Dedicated VA Plans
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/book-a-call" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20">
                  <Phone className="w-4 h-4" />
                  Book a Call
                </Link>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DDE1E9]">
              <h3 className="text-base font-bold text-[#1A2236] mb-4">Sources</h3>
              <ul className="space-y-2 text-sm text-[#5C6880] list-disc list-inside">
                {sources.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
              <p className="text-xs text-[#5C6880] italic mt-4">
                Provider prices change. All figures were checked on the dates shown and should be confirmed with each provider before you buy.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DDE1E9]">
              <h3 className="text-base font-bold text-[#1A2236] mb-4">Related Articles in This Series</h3>
              <div className="flex flex-wrap gap-3">
                <Link href="/blog/gohighlevel-for-agencies" className="text-sm text-[#0E9BF0] hover:underline">Snapshot-Based Onboarding for Agencies &rarr;</Link>
                <Link href="/blog/gohighlevel-consultant-vs-developer-vs-va" className="text-sm text-[#0E9BF0] hover:underline">Consultant vs Developer vs VA &rarr;</Link>
                <Link href="/blog/where-to-hire-gohighlevel-experts" className="text-sm text-[#0E9BF0] hover:underline">Where to Hire GoHighLevel Experts &rarr;</Link>
                <Link href="/blog/gohighlevel-agency-vs-freelancer" className="text-sm text-[#0E9BF0] hover:underline">Agency vs Freelancer &rarr;</Link>
                <Link href="/blog/white-label-gohighlevel-support-providers" className="text-sm text-[#0E9BF0] hover:underline">White-Label Support Providers &rarr;</Link>
                <Link href="/blog/gohighlevel-white-label" className="text-sm text-[#0E9BF0] hover:underline">White-Label GoHighLevel &rarr;</Link>
                <Link href="/blog/test-gohighlevel-snapshot-before-client-launch" className="text-sm text-[#0E9BF0] hover:underline">Test a GoHighLevel Snapshot &rarr;</Link>
                <Link href="/blog/take-over-unfinished-gohighlevel-setup" className="text-sm text-[#0E9BF0] hover:underline">Take Over an Unfinished Setup &rarr;</Link>
              </div>
            </div>

            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-5 my-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
                  <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#1A2236]">Radhika Agrawal</div>
                  <div className="text-xs text-[#5C6880]">VP Growth &amp; Marketing, GHL Scale Up</div>
                </div>
              </div>
              <p className="text-xs text-[#5C6880] leading-relaxed">
                Prices and HighLevel documentation checked 19 December 2026. Provider prices change; confirm figures with each provider before you buy. This article is general information, not legal advice.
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