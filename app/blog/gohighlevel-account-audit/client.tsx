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
    q: 'Is a GoHighLevel account audit worth paying for if my CRM is already in use?',
    a: 'It is worth it when problems are unclear, affect several areas, or when you are about to scale, onboard clients or migrate. It is usually not worth it when one known fault can be fixed directly. An account that is already in use is often the best candidate, because real leads are at risk.',
  },
  {
    q: 'How long does a GoHighLevel audit take?',
    a: 'There is no standard duration. It depends on how many sub-accounts and specialist areas are in scope. As published examples on 11 December 2026, one marketplace listing on Contra offered an audit with a fix plan in 7 days (seen in an October 2026 copy of the page), and Automate the Journey quoted 10 business days for one sub-account including fixes. Ask any provider for a timeline based on your actual scope.',
  },
  {
    q: 'How much does a GoHighLevel audit cost?',
    a: 'There is no standard price. Published examples on 11 December 2026 ranged from a free audit followed by cleanup from $200 (Autoesta), to an audit and fix plan from $997 (a Contra listing), to $1,500 for one sub-account including fixes (Automate the Journey, described as a launch rate). These packages cover different scopes, so compare what is included, not just the price. For wider context, see our guide to the cost of hiring a GoHighLevel expert.',
  },
  {
    q: 'Does an audit fix the problems it finds?',
    a: 'Usually not. An audit diagnoses and prioritises; fixing is a separate step with its own scope and quote. Some providers bundle both, so check what an offer includes.',
  },
  {
    q: 'Do I need to give the auditor my password?',
    a: 'No. Add the auditor as a user with a suitable role, and remove their access when the work is finished. Our takeover guide explains how access works when someone else owns the account.',
  },
  {
    q: 'What is the difference between GoHighLevel Audit Logs and an account audit?',
    a: 'Audit Logs are a native HighLevel feature that records who changed what in an account, kept for 60 days (HighLevel: Audit Logs). An account audit is a review of the whole setup by a person, and it uses Audit Logs as one source of evidence.',
  },
  {
    q: 'Can an audit break my live automations?',
    a: 'A properly run audit should not, because it is read-only. Changes happen later, in a planned fix with testing. Test contacts do run through live workflows, so the auditor should use contact details they control and tell your team when testing is happening.',
  },
  {
    q: 'How often should a GoHighLevel account be audited?',
    a: 'HighLevel does not prescribe an official schedule. As practical guidance, review the account after major changes, before scaling or migrating, and whenever several problems appear at once. Many agencies also run lighter monthly or quarterly checks of key sub-accounts. Because Audit Logs keep only 60 days of history, checking them within that window gives you a usable change record.',
  },
];

export default function GHLAccountAuditClient() {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = [
      'what-is',
      'three-meanings',
      'checklist',
      'core-vs-specialist',
      'who-needs',
      'targeted-vs-full',
      'step-by-step',
      'deliverables',
      'severity',
      'audit-vs',
      'self-audit',
      'how-to-choose',
      'specialist-vs-general',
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
    { id: 'what-is', title: 'What is a GoHighLevel account audit?' },
    { id: 'three-meanings', title: 'Three things people mean by "GoHighLevel audit"' },
    { id: 'checklist', title: 'What a GoHighLevel audit includes: the full checklist' },
    { id: 'core-vs-specialist', title: 'Core checks vs specialist checks' },
    { id: 'who-needs', title: 'Who needs a GoHighLevel audit?' },
    { id: 'targeted-vs-full', title: 'When a smaller troubleshooting task is enough' },
    { id: 'step-by-step', title: 'How a GoHighLevel audit works, step by step' },
    { id: 'deliverables', title: 'What should you receive at the end of an audit?' },
    { id: 'severity', title: 'Severity scale' },
    { id: 'audit-vs', title: 'Audit vs troubleshooting, implementation, cleanup, rebuild and support' },
    { id: 'self-audit', title: 'Can you audit your own GoHighLevel account?' },
    { id: 'how-to-choose', title: 'How to choose who audits your account' },
    { id: 'specialist-vs-general', title: 'GoHighLevel specialist or general CRM consultant?' },
    { id: 'faq', title: 'Frequently asked questions' },
  ];

  const threeMeanings = [
    { meaning: 'Account or configuration audit', what: 'A person\u2019s structured review of an agency account or sub-account: setup, data, automations, compliance and reporting.', who: 'Business owners and agencies who want to know what is working, what is broken and what to fix first.' },
    { meaning: 'HighLevel Audit Logs', what: 'A native feature that records changes made in the account. Found under Agency or Sub-Account > Settings > Audit Logs, filterable by user, module, action type and time range, exportable to CSV, and kept for 60 days (HighLevel: Audit Logs).', who: 'Anyone checking who changed what, and when. An account audit uses Audit Logs as one source of evidence.' },
    { meaning: 'Marketing Audit Report', what: 'An automated report from HighLevel\u2019s Prospecting Tool that summarises a business\u2019s local marketing presence, such as listings accuracy, website performance and Google Business Profile. It needs an active Prospecting Tool subscription (HighLevel: Generate Marketing Audit Report).', who: 'Agencies evaluating or pitching prospects. It does not review your own GoHighLevel setup.' },
  ];

  const checklistRows = [
    { n: 1, area: 'Account structure, users and permissions', checks: 'Agency vs sub-account setup, business profile, custom values, who has access and at what level', matters: 'Wrong timezones and old access cause silent errors and security risk' },
    { n: 2, area: 'Contacts, custom fields, tags and duplicates', checks: 'Deduplication settings, duplicate records, unused fields, tag naming', matters: 'Duplicates split history and can trigger double messages' },
    { n: 3, area: 'Pipelines and opportunities', checks: 'Stages vs the real sales process, stale or duplicate opportunities, ownership', matters: 'Forecasts, reports and stage-based automations depend on them' },
    { n: 4, area: 'Workflows and automation logic', checks: 'Triggers, conditions, settings, errors, overlaps and loops', matters: 'Most missed and duplicated follow-up starts here' },
    { n: 5, area: 'Forms, surveys, funnels and websites', checks: 'Field mapping, source capture, consent text, connected domains', matters: 'Leads can be lost at the first touch' },
    { n: 6, area: 'Calendars and appointment notifications', checks: 'Availability, timezone, calendar sync, reminders', matters: 'Double bookings, missing appointments and no-shows' },
    { n: 7, area: 'Email sending domain and deliverability', checks: 'Sending domain, SPF, DKIM, DMARC, unsubscribe, spam rate', matters: 'Emails that land in spam or are rejected' },
    { n: 8, area: 'Phone numbers, call routing and SMS', checks: 'Number configuration, routing order, timeouts, backups', matters: 'Calls that ring the wrong person or no one' },
    { n: 9, area: 'A2P 10DLC registration (US SMS)', checks: 'Brand and campaign status, number linking, opt-in', matters: 'Blocked or filtered texts to US recipients' },
    { n: 10, area: 'Integrations, APIs and webhooks', checks: 'Connected apps, webhooks, API versions, account ownership', matters: 'Data can stop syncing without anyone noticing' },
    { n: 11, area: 'Conversations and lead follow-up', checks: 'Unread and unassigned conversations, response handling', matters: 'Leads that never get a reply' },
    { n: 12, area: 'Reporting, attribution and tracking', checks: 'First and latest attribution, UTMs, dashboards vs reality', matters: 'Budget decisions made on wrong data' },
    { n: 13, area: 'SaaS Mode, rebilling and snapshots', checks: 'Wallets, rebilling, payment methods, snapshot consistency', matters: 'Client services can stop; builds drift apart' },
    { n: 14, area: 'Testing, errors, duplicates and unused assets', checks: 'Overlapping automations, leftover drafts, old assets', matters: 'Duplicate messages and risky clean-ups' },
    { n: 15, area: 'End-to-end validation and documentation', checks: 'Test contact through each lead path; written findings', matters: 'Proves what actually works, not what should work' },
  ];

  const coreVsSpecialist = {
    core: [
      'Account structure, users and permissions',
      'Contacts, custom fields, tags and duplicates',
      'Pipelines and opportunities',
      'Workflows and automation logic',
      'Forms and funnels',
      'Calendars',
      'Conversations and follow-up',
      'End-to-end testing',
    ],
    specialist: [
      'A2P 10DLC, if you text US recipients from local numbers',
      'Phone routing and Voice AI, if calls matter to your sales',
      'Email domain and DMARC, if you send campaigns or have deliverability problems',
      'Integrations and APIs, if external apps feed the CRM',
      'Attribution and ad tracking, if you run paid traffic',
      'SaaS Mode, rebilling and snapshots, for agencies',
      'Legal compliance beyond A2P (such as privacy or health-data rules), which needs legal advice as well as a technical review',
    ],
  };

  const audienceSections = [
    {
      heading: 'Businesses using GoHighLevel as their own CRM',
      warnings: 'leads are not followed up consistently, nobody trusts the reports, and staff work around the system with spreadsheets or personal phones.',
      helps: 'it shows whether the problem is configuration, data or process, and which to tackle first. A core audit is usually enough.',
    },
    {
      heading: 'Agencies managing multiple client sub-accounts',
      warnings: 'every client was built slightly differently, the same support issues keep coming back, and client accounts have drifted from the original template.',
      helps: 'an agency-level review plus a sample of sub-accounts shows which problems are systemic and which are client-specific. Agencies often follow it with lighter recurring checks. A2P is a common agency-wide issue; see our guide to A2P registration for agencies.',
    },
    {
      heading: 'Agencies running SaaS Mode',
      warnings: 'wallet or rebilling complaints, clients losing phone or messaging services, and confusion about which plan includes what.',
      helps: 'it adds the SaaS, rebilling and snapshot checks to the core audit, where a single setting can affect every client.',
    },
    {
      heading: 'Accounts inherited from a previous agency or freelancer',
      warnings: 'no documentation, workflows nobody can explain, and phone numbers, domains or integrations connected to someone else\u2019s accounts.',
      helps: 'inherited accounts usually need the full review, once access is sorted out. Ownership, access and handover are covered in our guide to taking over an unfinished GoHighLevel setup.',
    },
    {
      heading: 'Accounts with broken automations or missed follow-ups',
      warnings: 'duplicate texts, missed reminders, contacts stuck in workflows and workflows flagged in the Error Review Summary.',
      helps: 'when several automations misbehave at once, the cause is often shared, such as overlapping triggers, a deduplication setting or an integration feeding bad data. A focused audit of workflows, conversations and calendars finds the pattern. If only one workflow is affected, see the next section first.',
    },
    {
      heading: 'Businesses preparing to scale, onboard clients or migrate',
      warnings: 'new team members, new offers, new client onboarding or a planned move from another CRM.',
      helps: 'problems that are tolerable at small scale multiply with volume. Reviewing the affected areas before you add to them, and documenting what exists, prevents the new work from inheriting old faults. If you are moving platforms, our GoHighLevel migration checklist starts with a pre-migration audit of the system you are leaving.',
    },
    {
      heading: 'Accounts changed many times without proper documentation',
      warnings: 'a messy GoHighLevel CRM setup where nobody knows why things exist, the team is afraid to delete anything and each fix seems to break something else.',
      helps: 'a full audit with an asset inventory turns the account back into something the team understands. This is usually the situation where an audit gives the most value.',
    },
  ];

  const targetedVsFull = [
    { situation: 'A specific, identifiable fault: one form, workflow or integration is broken and you know which', best: 'Targeted troubleshooting' },
    { situation: 'Multiple unclear problems across different parts of the account', best: 'A focused audit of the affected areas' },
    { situation: 'The owner no longer understands how the pieces connect', best: 'A full audit before any further changes' },
  ];

  const stepByStep = [
    'Agree on the objective and scope. Which sub-accounts, which complaints and which specialist areas are included.',
    'Provide appropriate user access rather than sharing passwords. The account owner adds the auditor as a user with a suitable role and removes that access when the work ends.',
    'Create an inventory. Workflows and their triggers, pipelines, forms, calendars, phone numbers, domains, integrations and users.',
    'Start with a read-only review. No edits, publishing or deletions during the audit.',
    'Use Audit Logs and workflow execution evidence where available. Audit Logs show recent changes within 60 days; execution logs and enrollment history show what workflows actually did.',
    'Test the lead journey using a test contact. Run each important path from first touch to follow-up.',
    'Document each issue with supporting evidence. A screenshot, a workflow and step name, a log entry or a test result.',
    'Classify severity and effort. Separate quick wins from complex fixes.',
    'Deliver findings and a prioritised roadmap. Usually with a walkthrough call or recorded video.',
    'Retest after separately agreed fixes. Run the same tests again and compare results with the baseline.',
  ];

  const deliverables = [
    'An executive summary of what works, what is at risk and the top three to five issues.',
    'Findings organised by area, using a structure like the 15 areas above.',
    'Evidence for each finding, so you can verify it yourself.',
    'Business impact, in plain terms: lost leads, wasted spend, compliance risk or wasted time.',
    'A recommended fix for each issue.',
    'A severity classification.',
    'Quick wins separated from complex fixes.',
    'A phased action roadmap. One publicly available sample GoHighLevel audit report groups its recommendations into "this week", "this month" and "this quarter", each labelled with its impact, which is a simple, practical format.',
    'An asset inventory and documentation gaps.',
    'Access and security notes: who has access and what should be removed.',
    'A retesting plan and baseline measurements to compare against after the fixes.',
  ];

  const severityRows = [
    { level: 'Critical', meaning: 'Leads, revenue or compliance at risk now', example: 'Workflow errors stopping follow-up' },
    { level: 'High', meaning: 'Likely to cause lost leads or bad data soon', example: 'Duplicate contacts or disconnected calendar sync' },
    { level: 'Medium', meaning: 'Inefficiency or inaccurate reporting', example: 'Overlapping workflows or attribution problems' },
    { level: 'Low / cleanup', meaning: 'Housekeeping', example: 'Unused tags and old templates' },
  ];

  const auditVsTable = [
    { engagement: 'Audit', goal: 'Understand what exists and what is wrong', output: 'Report, priorities and roadmap', when: 'The problem is unclear or spans several areas, or before major changes' },
    { engagement: 'Troubleshooting', goal: 'Fix one known symptom', output: 'A working workflow, form or integration', when: 'A single, specific fault' },
    { engagement: 'Implementation or setup', goal: 'Build new functionality', output: 'A working system or feature', when: 'A new account or new capability' },
    { engagement: 'Cleanup or optimisation', goal: 'Act on audit findings', output: 'A fixed, simplified account', when: 'After an audit' },
    { engagement: 'Rebuild', goal: 'Replace the setup', output: 'A new build', when: 'The audit shows the foundation is unsound' },
    { engagement: 'Ongoing support', goal: 'Maintain and adjust', output: 'Monthly hours or tickets', when: 'Once the account is stable' },
  ];

  const selfAuditList = [
    'Audit Logs for who changed what in the last 60 days (Settings > Audit Logs).',
    'Workflow execution logs and enrollment history for errors and stuck contacts.',
    'The Error Review Summary under Automation > Overview, and its Needs Review list.',
    'Contact deduplication settings under Settings > Business Profile.',
    'Trust Center and A2P status, if you text US recipients.',
    'A test contact run through your main lead journeys from start to finish.',
  ];

  const chooseCriteria = [
    'Real GoHighLevel platform knowledge, not just general CRM experience.',
    'Understanding of workflows, integrations, A2P, LC Phone (HighLevel\u2019s built-in phone system) and SaaS Mode where those apply to you.',
    'A clear scope before work begins, including which specialist areas are covered.',
    'A read-only-first approach, with nothing changed until you approve a fix plan.',
    'Evidence-based findings, not just opinions.',
    'A sample report or a clear description of what you will receive.',
    'Separate pricing for the audit and the implementation, so you can decide on fixes after seeing the findings.',
    'A request for account-user access rather than your password.',
  ];

  const ProjectHelpCard = () => (
    <div className="bg-[#0B1628] rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#2A3F5F]">
      <div className="text-xl font-bold text-white mb-2 flex justify-center">Project Help</div>
      <p className="text-[15px] text-white/60 leading-relaxed mb-4">Get quick guidance for your account review.</p>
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
          <span className="text-[#1A2236] font-medium">GoHighLevel Account Audit</span>
        </div>
      </nav>

      <section className="bg-[#0B1628] py-12 md:py-[72px] px-4 md:px-6 relative overflow-hidden">
        <div className="absolute -top-[120px] -right-[120px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(14,155,240,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute -bottom-[80px] -left-[80px] w-[360px] h-[360px] bg-[radial-gradient(circle,rgba(37,201,125,0.08)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">Hire Guide</span>
            <span className="bg-[rgba(37,201,125,0.15)] text-[#25C97D] text-[11px] font-semibold px-2.5 py-1 rounded-full">GoHighLevel</span>
            <span className="bg-[rgba(248,208,0,0.15)] text-[#F8D000] text-[11px] font-semibold px-2.5 py-1 rounded-full">Audit</span>
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">2026</span>
          </div>

          <h1 className="text-[clamp(28px,6vw,46px)] font-extrabold leading-[1.2] md:leading-[1.15] text-white mb-4 md:mb-5 tracking-[-0.02em]">
            What Does a GoHighLevel Audit Include, and Who Needs One?
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
              <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-sm font-medium text-white">Radhika Agrawal</div>
              <div className="text-xs text-white/50">VP Growth and Marketing, GHL Scale Up &middot; <span className="italic">Last updated: 11 December 2026</span></div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 md:p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-[#F8D000]" />
              <span className="text-xs font-bold uppercase tracking-wider text-white/60">Short Answer</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              A GoHighLevel account audit is a structured, mostly read-only review of an agency account or sub-account. It checks whether the setup reliably captures, routes, follows up and reports on leads, and whether it is compliant and maintainable. You get documented findings, evidence, priorities and a fix plan. It suits inherited, undocumented or multi-client accounts and teams about to scale; one broken workflow usually needs troubleshooting instead.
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
              href="#checklist"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20"
            >
              Jump to the 15-Area Checklist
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
                  src="/blog/gohighlevel-account-audit-checklist.png"
                  alt="GoHighLevel account audit checklist covering 15 areas, from users and workflows to A2P, integrations and reporting"
                  width={1600}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
              </div>
              <div className="bg-[#F8F9FB] px-4 py-2.5 text-xs text-[#5C6880] border-t border-[#DDE1E9] flex items-center gap-2">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>GoHighLevel account audit checklist covering 15 areas, from users and workflows to A2P, integrations and reporting</span>
              </div>
            </div>

            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              This guide is for business owners and agency owners who suspect their GoHighLevel setup is leaking leads or has become hard to manage, and who want to know what a proper review covers before they pay for one or try it themselves.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              One point runs through the whole article: an audit diagnoses and prioritises problems. Fixing them is a separate step that you agree to after you have seen the findings.
            </p>
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-6">
              <p className="text-sm text-[#1A2236]">
                <strong>Quick summary.</strong> A full GoHighLevel audit covers 15 areas, from users and permissions to workflows, phone routing, A2P 10DLC, integrations and reporting. Eight of those areas apply to almost every account; the rest depend on how you use the platform. A good audit is read-only, tested with a test contact, backed by evidence, and ends with a prioritised report rather than a pile of changes.
              </p>
            </div>

            <h2 id="what-is" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What is a GoHighLevel account audit?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A GoHighLevel account audit is a systematic review of how your HighLevel account is configured compared with how your business actually works. Like any CRM audit, it looks at data quality, pipelines, automation and reporting. GoHighLevel adds more to review than a typical CRM, because the same account often runs your phone system, text messaging, email sending, calendars, funnels, websites and, for agencies, client billing.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Two terms come up throughout. In HighLevel, the agency account is the top-level account an agency uses to manage its clients and settings. Each business inside it is a sub-account, where the day-to-day CRM, workflows, calendars and conversations live. An audit can cover one sub-account, several, or the agency account as well.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">Three features separate an audit from other kinds of help:</p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">It is mostly read-only.</strong> The auditor looks, tests with a test contact and documents. They do not edit, publish or delete live assets during the review.</li>
              <li><strong className="text-[#1A2236]">It is evidence-based.</strong> Each finding points to something you can check: a workflow name, a setting, an execution log entry, an Audit Log record or a test result.</li>
              <li><strong className="text-[#1A2236]">It ends in a plan, not a rebuild.</strong> The outcome is a written list of issues, how serious each one is and what to do about it, in what order.</li>
            </ul>

            <h2 id="three-meanings" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Three things people mean by &ldquo;GoHighLevel audit&rdquo;
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The phrase &ldquo;GoHighLevel audit&rdquo; (or &ldquo;GHL audit&rdquo;) can refer to three different things. This article is about the first.
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Meaning</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What it is</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Who uses it</th>
                  </tr>
                </thead>
                <tbody>
                  {threeMeanings.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.meaning}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.what}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.who}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="checklist" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What a GoHighLevel audit includes: the full checklist
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A thorough GoHighLevel CRM audit covers the 15 areas below. Not every account needs all 15 at the same depth, as the core and specialist split later in this guide explains. But a review that skips whole areas can easily miss the one problem that is actually costing you leads.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9] w-10">#</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Audit area</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What is checked</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Why it matters</th>
                  </tr>
                </thead>
                <tbody>
                  {checklistRows.map((row) => (
                    <tr key={row.n} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.n}</td>
                      <td className="p-3 text-[#1A2236] align-top">{row.area}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.checks}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.matters}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Each area is explained below: what an auditor checks, the warning signs, why it matters and how to verify it inside HighLevel.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">1. Account structure, configuration, users and permissions</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              This area checks that the account is set up in the right place with correct business details, and that only the right people have the right level of access. HighLevel splits responsibilities between levels. Sub-account management, SaaS Mode and reselling, snapshots, agency billing and white-label settings are agency-only, while pipelines, workflows, calendars, conversations, contacts and funnels sit inside sub-accounts. Where a user has both an agency role and a sub-account role, the broader agency permissions take precedence (HighLevel: Admin vs User Roles and Permission Scopes).
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">What gets checked:</strong></p>
            <ul className="space-y-1.5 mb-3 text-sm text-[#5C6880] list-disc list-inside">
              <li>Business profile details, especially the timezone, because a workflow&rsquo;s Timezone setting controls when its time-based steps run (HighLevel: Workflow Settings).</li>
              <li>Custom values (reusable placeholders such as a booking link or business phone number used across templates): are they filled in and current?</li>
              <li>Naming and folder conventions for workflows, forms, templates and pipelines.</li>
              <li>The user list: who is an admin, which former staff or freelancers still have access, and whether any logins are shared.</li>
              <li>Who can use &ldquo;Login As&rdquo;, which is controlled by the agency-level Enable Login As permission (HighLevel: roles and permission scopes).</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Warning signs:</strong> a wrong timezone; blank or outdated custom values that produce broken links in emails; a freelancer from two years ago who still has admin access; several team members sharing one login.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Why it matters:</strong> timezone mistakes make reminders and follow-ups run at the wrong time. Old or shared access is a security risk and makes it impossible to tell who changed what.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6"><strong className="text-[#1A2236]">How to verify it:</strong> review Settings &gt; Business Profile and the user list, then spot-check templates that use custom values. Audit Logs, filtered by the Users module, show recent changes to users within the 60-day retention window (HighLevel: Audit Logs). HighLevel&rsquo;s documentation does not say whether every permission edit is logged, so compare the current user list against who should have access rather than relying on the logs alone.</p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">2. Contacts, custom fields, tags and duplicate records</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              This area checks whether your contact database is clean enough to trust: one record per person, fields that are actually used and tags that mean something. It is the GoHighLevel version of a CRM data audit. The most important setting here is Contact Deduplication Preferences, found under Settings &gt; Business Profile. It has an Allow Duplicate Contact toggle and a &ldquo;Find Existing Contacts Based On&rdquo; choice of Email (the default) or Phone, with an optional second field. HighLevel explains that when duplicates are allowed, forms and Zapier create separate records for people who share an email or phone number, and Facebook and Instagram Messenger contacts are not automatically merged. CSV imports are different: they always merge by phone or email, whatever the setting (HighLevel: Contact Deduplication Preferences).
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">What gets checked:</strong></p>
            <ul className="space-y-1.5 mb-3 text-sm text-[#5C6880] list-disc list-inside">
              <li>The deduplication setting and whether it suits how leads arrive.</li>
              <li>How many duplicate contacts exist, and where they come from.</li>
              <li>Custom fields that are unused, duplicated (for example &ldquo;Phone 2&rdquo; and &ldquo;Mobile&rdquo;) or the wrong field type.</li>
              <li>Tag naming, tags created by workflows nobody owns, and smart lists that depend on inconsistent tags.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Warning signs:</strong> the same person appears two or three times; contacts receive the same message twice; dozens of near-identical tags; fields nobody fills in.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Why it matters:</strong> duplicates split a person&rsquo;s conversation history, inflate your lead counts and can enrol the same person in the same follow-up twice. For example, with duplicates allowed, someone who fills in two different forms with the same email can end up as two contacts, each receiving its own sequence. Messy tags break segmentation and any workflow trigger or condition that relies on them.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6"><strong className="text-[#1A2236]">How to verify it:</strong> check the deduplication setting, export contacts and sort by email and phone to count duplicates, and review the tag list for patterns. If the data needs restructuring, that is cleanup work, which is part of GHL Scale Up&rsquo;s <Link href="/services/crm-setup" className="text-[#0E9BF0] hover:underline">CRM setup service for existing GoHighLevel accounts</Link>.</p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">3. Pipelines, opportunities and lead management</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              This area checks whether your pipelines mirror the real sales process and whether opportunities move as leads progress.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">What gets checked:</strong></p>
            <ul className="space-y-1.5 mb-3 text-sm text-[#5C6880] list-disc list-inside">
              <li>Stage names and order compared with how the team actually sells.</li>
              <li>Stale opportunities, missing owners and unused lost reasons.</li>
              <li>Duplicate open opportunities for the same contact in the same pipeline.</li>
              <li>For opportunity-triggered workflows, the &ldquo;Allow multiple opportunities&rdquo; setting. HighLevel enables it by default for new workflows but not for workflows created before the feature was released (HighLevel: Workflow Settings), so older and newer workflows can behave differently.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Warning signs:</strong> most opportunities sit in the first stage; one contact has several open opportunities; nobody updates stages; locations of a multi-location business each use different pipeline logic.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Why it matters:</strong> forecasts, pipeline reports and stage-based automations all depend on accurate stages. If the pipeline does not reflect reality, neither do the numbers your decisions are based on.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6"><strong className="text-[#1A2236]">How to verify it:</strong> filter the opportunities board by stage, owner and last-updated date, and check the settings of every workflow triggered by opportunity changes.</p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">4. Workflows, triggers, actions, conditions and automation logic</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              A GoHighLevel workflow audit checks that every automation fires when it should, does what it is meant to do and stops when it should. It is usually the largest part of a GoHighLevel automation audit, and it is where most missed and duplicated follow-up is found.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">What gets checked:</strong></p>
            <ul className="space-y-1.5 mb-3 text-sm text-[#5C6880] list-disc list-inside">
              <li>An inventory of every workflow: published or draft, what triggers it and who owns it.</li>
              <li>Overlapping triggers, where two workflows react to the same event.</li>
              <li>Trigger filters, If/Else conditions, wait steps and loops with no exit.</li>
              <li>Workflow settings that change behaviour (HighLevel: Workflow Settings): Allow Re-entry, Stop on Response, Time Window, Timezone, Sender Details, Mark as Read.</li>
              <li>Internal notifications: does the team actually get told when a lead needs attention?</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Warning signs:</strong> contacts get duplicate texts or emails; contacts are stuck at a step; messages go out at 2 a.m.; errors appear in the logs; a workflow nobody recognises is still published.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Why it matters:</strong> this is where follow-up is won or lost. A wrong re-entry setting can send a returning lead nothing, or send a current lead everything twice. Messages outside sensible hours damage trust and can create compliance problems.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">How to verify it:</strong> Execution Logs and Enrollment History keep 60 days of data, with a custom filter range of up to 30 days. Actions that hit an error are highlighted in the Status field or View Details link, and Highlight Contact Path marks error steps on the workflow canvas (HighLevel: Execution Logs and Enrollment History). Our guide to <Link href="/blog/gohighlevel-enrollment-history-execution-logs" className="text-[#0E9BF0] hover:underline">using enrollment history and execution logs</Link> walks through this in detail.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Automation &gt; Overview includes an Error Review Summary with a Needs Review button that lists workflows that have encountered errors (HighLevel: Automations Overview). Error notifications are off by default and are set up in Workflow Settings, where you choose which emails receive them. HighLevel&rsquo;s article describes &ldquo;phase 1&rdquo; coverage: webhooks and custom webhooks, premium actions and certain Facebook and Instagram actions (HighLevel: Error Notifications in Workflows). That article was last updated in September 2024, so do not rely on notifications to catch every failure. Duplicate messages and contacts that never come back into a workflow are often caused by re-entry settings; our article on <Link href="/blog/gohighlevel-workflow-reentry" className="text-[#0E9BF0] hover:underline">workflow re-entry settings</Link> explains how they work. If you want specialist help with this area, GHL Scale Up&rsquo;s <Link href="/services/workflow-automation" className="text-[#0E9BF0] hover:underline">GoHighLevel automation audit and troubleshooting</Link> service covers it.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">5. Forms, surveys, funnels and websites</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              This area checks that every way a lead can reach you actually creates or updates the right contact, starts the right follow-up and records where the lead came from.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">What gets checked:</strong></p>
            <ul className="space-y-1.5 mb-3 text-sm text-[#5C6880] list-disc list-inside">
              <li>Field mapping on every live form and survey, and which workflows each one triggers.</li>
              <li>Hidden fields and UTM capture for source tracking.</li>
              <li>Thank-you pages and redirects, and whether domains are connected and pages load.</li>
              <li>Consent wording on forms that collect phone numbers for texting. Because A2P campaign registration describes how contacts opt in, the live forms should match what was registered (a practical check, not a HighLevel rule).</li>
              <li>Recent changes to pages and funnels.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Warning signs:</strong> a test submission creates no contact or a duplicate; forms with phone fields have no consent text; a high share of leads shows no source; old funnels are still live.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Why it matters:</strong> if a form fails, nothing after it can work. Every other area of the audit depends on leads entering the system correctly.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6"><strong className="text-[#1A2236]">How to verify it:</strong> submit a test entry on each important form and check the contact record and workflow enrolment. Audit Logs track the Websites/Funnels/Stores module, so changes made in the last 60 days can be reviewed (HighLevel: Audit Logs).</p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">6. Calendars and appointment notifications</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              This area checks that people can book the right times and that confirmations and reminders arrive once, on time.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">What gets checked:</strong> availability, timezone and buffer settings for each calendar; which calendar each booking page or widget uses; Google or Outlook calendar sync for each team member; and whether reminders are sent by calendar notifications, by workflows or by both. Double reminders are a common practical finding when both are switched on, so an auditor should compare the two.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Warning signs:</strong> appointments missing from Google Calendar; double bookings; contacts getting two reminders; bookings at the wrong local time.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Why it matters:</strong> calendar problems turn directly into no-shows, double bookings and a poor first impression.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6"><strong className="text-[#1A2236]">How to verify it:</strong> HighLevel lists four common reasons the Google Calendar integration breaks: the user changed their Google password, HighLevel&rsquo;s permissions were revoked in Google, Google blocked access after suspicious activity, or the connection tokens expired. The fix is to remove and re-add the connection under Settings &gt; My Profile &gt; Calendar Settings, and each user can select one primary Google calendar for sync (HighLevel: Why Google Calendar Integration Breaks). Book a test appointment and confirm it appears in the connected calendar.</p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">7. Email sending domain and deliverability</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              This area checks whether your emails reach inboxes and meet current mailbox-provider requirements.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">What gets checked:</strong> whether a dedicated sending domain or subdomain is set up; SPF, DKIM and DMARC records, and whether the From address matches the sending domain; that no email is sent with a From address at a free inbox provider such as @gmail.com or @yahoo.com; and unsubscribe handling and spam complaint rate.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              HighLevel&rsquo;s guidance on Google and Yahoo sender requirements is specific about conditions. DMARC is required for senders sending more than 5,000 emails a day, and that volume is aggregated across sub-accounts that share a sending domain. A one-click unsubscribe header is added automatically to every email except 1:1 emails. HighLevel describes a spam rate below 0.10% as healthy, 0.10% to 0.30% as a warning zone and above 0.30% as a risk of delays, spam-folder routing or blocking. After enabling a dedicated sending subdomain, it recommends a gradual warm-up over two to four weeks (HighLevel: Google and Yahoo sender requirements). Many practitioners set up DMARC well below the 5,000-a-day threshold, but that is good practice, not the requirement.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Warning signs:</strong> emails landing in spam; rising bounces; a personal Gmail address used as the sender; no dedicated sending domain on an account that sends campaigns.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Why it matters:</strong> if emails do not arrive, every email step in every workflow quietly fails.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6"><strong className="text-[#1A2236]">How to verify it:</strong> check DNS records at the domain registrar and spam rates in Google Postmaster Tools. Both are outside HighLevel, so the auditor needs access or screenshots. For the fixes themselves, see our guides to <Link href="/blog/gohighlevel-email-deliverability" className="text-[#0E9BF0] hover:underline">GoHighLevel email deliverability</Link> and <Link href="/blog/gohighlevel-spf-dkim-dmarc" className="text-[#0E9BF0] hover:underline">setting up SPF, DKIM and DMARC</Link>.</p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">8. Phone numbers, call routing and SMS</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              This area checks that inbound calls reach a person or a sensible backup, and that each number is configured for its job. HighLevel&rsquo;s inbound call handling documentation sets out a priority order for routing layers (HighLevel: Inbound Call Handling): IVR or workflow; Voice AI; owner-based routing; team and device routing (up to six additional users can ring together); forwarding destination; backup (Voice AI or voicemail) after the ring timeout.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              HighLevel notes that a general forwarding number does not necessarily receive calls first, and suggests starting with a timeout of about 20 seconds. This is a common source of confusion: an owner sets a forwarding number and assumes every call goes there, when an earlier layer is taking it.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">What gets checked:</strong> each number&rsquo;s configuration, owner routing preferences, team ringing, forwarding destinations, timeout and backup, Voice AI deployment and any missed-call follow-up.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Warning signs:</strong> calls ring the wrong person; forwarding seems to be &ldquo;ignored&rdquo;; missed calls get no follow-up; nobody knows which number is used where.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Why it matters:</strong> for many service businesses, a missed call is a missed sale.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6"><strong className="text-[#1A2236]">How to verify it:</strong> number routing is under Settings &gt; Phone System &gt; Phone Numbers &gt; Edit Configuration, owner preferences under Settings &gt; Phone System &gt; Voice &gt; Other Settings &gt; Inbound Calls, and Voice AI routing under AI Agents &gt; Voice AI &gt; the agent &gt; Deploy (HighLevel: Inbound Call Handling). Then call each number and confirm what happens at each step.</p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">9. A2P 10DLC registration, where applicable to US SMS</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              This area checks that a business texting US recipients from standard 10-digit local numbers has registered correctly and that every sending number is linked to an approved campaign. A2P 10DLC is the US carrier registration system for business (&ldquo;application-to-person&rdquo;) text messages sent from 10-digit local numbers. HighLevel states that registration is required when a business sends SMS or MMS to US recipients, that toll-free numbers follow a separate verification process, and that carriers and their registration partners make the final approval decision (HighLevel: What is A2P 10DLC). If you do not text US recipients, this area does not apply.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">What gets checked:</strong> brand and campaign status in Settings &gt; Phone System &gt; Trust Center; each number&rsquo;s tag in Settings &gt; Phone System &gt; Phone Numbers (&ldquo;A2P In Progress&rdquo; means carrier registration is still processing; &ldquo;A2P Verified&rdquo; means the number can send SMS); and whether the registered use case and opt-in description match the messages and forms actually in use.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Warning signs:</strong> numbers still &ldquo;In Progress&rdquo; being used in live workflows; messages failing with carrier errors such as 30034. HighLevel explains that error 30034 can occur when the sending number is not linked to an approved A2P campaign, or when a Sole Proprietor registration has more than one local number, because those registrations support only one local number per campaign (HighLevel: Error 30034).</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Why it matters:</strong> unregistered or unlinked numbers have their texts blocked or filtered, so every SMS step in your follow-up fails.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6"><strong className="text-[#1A2236]">How to verify it:</strong> check the Trust Center and number tags, then send a test message to a phone you own. For background, see <Link href="/blog/what-is-a2p-10dlc" className="text-[#0E9BF0] hover:underline">what A2P 10DLC is</Link>. Agencies managing many clients should read our guide to <Link href="/blog/a2p-registration-for-agencies" className="text-[#0E9BF0] hover:underline">A2P registration for agencies</Link>.</p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">10. Integrations, APIs and webhooks</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              This area checks every connection that moves data into or out of GoHighLevel, whether it still works and whether it is still supported.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">What gets checked:</strong> an inventory of connected apps such as Facebook lead ads, Stripe, Google, Zapier or Make; webhook actions inside workflows and where they send data; API keys and the API version each integration uses; and whose account each integration is connected through. An integration tied to a former freelancer&rsquo;s login is a risk even when it works today.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              HighLevel API v1 reached end of support on 31 December 2025. HighLevel&rsquo;s migration guide says existing v1 integrations may continue to work but are no longer maintained or supported, and directs users to Private Integrations, which use scoped tokens and can be created at agency or sub-account level (HighLevel: API Migration Guide). An audit should flag any v1 integration as a migration priority, whether or not it currently works. Our article on <Link href="/blog/highlevel-api-v1-deprecation" className="text-[#0E9BF0] hover:underline">HighLevel API v1 deprecation</Link> covers the migration.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Warning signs:</strong> data stops appearing without warning; &ldquo;disconnected&rdquo; banners; webhook errors in workflow logs; nobody knows what a Zap does.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Why it matters:</strong> integration failures are often silent. Leads can stop arriving from an ad platform for days before anyone notices.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6"><strong className="text-[#1A2236]">How to verify it:</strong> check workflow execution logs for errors on webhook actions, review each connected app&rsquo;s own logs (which requires access outside HighLevel) and run a test lead through each integration.</p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">11. Conversations and lead follow-up</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              This area checks whether every new lead and inbound message gets a timely response from a person or an automation.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">What gets checked:</strong> unread and unassigned conversations, and how old the oldest ones are; missed-call follow-up and hand-off from AI agents to people; and the Mark as Read setting in workflows. When it is on, any conversation the workflow touches is marked as read (HighLevel: Workflow Settings), so a lead&rsquo;s reply can sit unnoticed unless the team has another way of seeing it.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Warning signs:</strong> old unread threads; leads that were never contacted; staff replying from personal phones so conversations are missing from the CRM.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Why it matters:</strong> automation only gets a lead to the point of a conversation. If replies are missed, the earlier work is wasted.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6"><strong className="text-[#1A2236]">How to verify it:</strong> filter Conversations by unread and unassigned, then send a test message as a lead and see who is notified and how quickly.</p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">12. Reporting, attribution and tracking</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              This area checks whether your reports reflect what is really happening, so you are not making marketing decisions on bad data. HighLevel records two kinds of attribution: first attribution, which never changes, and latest attribution, which updates with each recorded interaction. Attribution is only captured when the contact, in the same session, submits a form or survey, books on a calendar, submits contact details through the chat widget or submits an order form. UTM parameters must match exactly because they are case-sensitive. HighLevel also advises against adding custom UTM parameters to Facebook, Instagram or Google Ads, and has deprecated utm_source=facebook in favour of fb_ad (HighLevel: Understanding Attribution Source).
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">What gets checked:</strong> attribution on recent contacts against known campaigns, UTM consistency, ad-platform conversion setup and whether dashboards match real bookings and sales.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Warning signs:</strong> most leads show &ldquo;Direct traffic&rdquo;; dashboards disagree with the sales team&rsquo;s numbers; the same campaign appears under several spellings.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Why it matters:</strong> if you cannot tell which channel produced a customer, you cannot decide where to spend.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6"><strong className="text-[#1A2236]">How to verify it:</strong> compare attribution on a sample of recent contacts with the campaigns that produced them, check ad UTM templates, and compare dashboard figures with actual bookings. Ad platforms and analytics tools are external checks.</p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">13. SaaS Mode, rebilling and snapshots for agencies</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              This area applies only to agencies. It checks the billing settings that can interrupt client services, and whether client sub-accounts still match the build they are supposed to have. SaaS Mode lets an agency sell HighLevel to clients as its own software, and rebilling lets it charge clients for usage such as phone and email. HighLevel&rsquo;s documentation states that rebilling is available on the $297 and $497 plans, with agency markup on the $497 plan only. If a client&rsquo;s wallet balance hits zero, services may be interrupted, and LC services are temporarily halted if the wallet goes negative. Without a valid payment method, rebilling stays on hold and the sub-account may have restricted access (HighLevel: Rebilling, Reselling and Wallets).
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              A snapshot is a reusable template of an account&rsquo;s assets, such as workflows, funnels, pipelines and calendars. When a snapshot is loaded into an existing sub-account, each conflict can be set to Override or Skip, and HighLevel states that an override cannot be undone through the snapshot load (HighLevel: Load a Snapshot Into an Existing Sub-Account).
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">What gets checked:</strong> rebilling and markup settings, wallet thresholds and auto-recharge, sub-accounts without a payment method, which snapshot each client was built from and how far each has drifted from it, and any plans to reload snapshots into live accounts.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Warning signs:</strong> clients reporting that texts or calls stopped; unexpected usage charges; client sub-accounts that no longer resemble the master build.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Why it matters:</strong> a billing setting can take a client&rsquo;s phone and messaging offline, and an unplanned snapshot override can replace a client&rsquo;s customised assets.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6"><strong className="text-[#1A2236]">How to verify it:</strong> review agency-level SaaS and rebilling settings and each sub-account&rsquo;s wallet status. For the setup side, see our <Link href="/blog/gohighlevel-saas-mode-setup" className="text-[#0E9BF0] hover:underline">GoHighLevel SaaS Mode setup guide</Link>.</p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">14. Testing, errors, duplicate automations and unused assets</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              This area looks for leftovers and overlaps that cause duplicate messages, confusion and risky clean-ups.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">What gets checked:</strong> workflows that share a trigger, old drafts, outdated funnels and templates, unused tags and custom fields, and test contacts left in pipelines or reports.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Warning signs:</strong> the same trigger in two workflows; assets nobody can explain; a team afraid to delete anything.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Why it matters:</strong> overlapping automations are a common cause of duplicate texts and emails. Leftover assets make every future change slower and riskier.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6"><strong className="text-[#1A2236]">How to verify it:</strong> use execution logs, the Error Review Summary and Audit Logs (60-day window) to see what is active and what changed recently. A careful audit flags assets for later clean-up rather than deleting them on the spot, because a tag or field that looks unused may still be referenced by a workflow condition.</p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">15. End-to-end system validation and documentation of findings</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              This final area tests the system the way a lead experiences it, and records what was found so the findings can be acted on. The auditor creates a clearly labelled test contact using an email address and phone number they control, then runs it through each important lead path: form or call, contact created or updated, workflow enrolment, pipeline stage, booking, confirmation and reminder, internal notification and conversation. Each step is compared with what should happen. Execution logs, screenshots and Audit Log entries become the evidence for the report.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Warning signs this step catches:</strong> steps that look correct in the builder but never run, notifications that go to nobody, and handoffs between workflows that break.</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6"><strong className="text-[#1A2236]">Why it matters:</strong> settings can look right and still not work together. Only an end-to-end test proves the system works as a whole.</p>

            <h2 id="core-vs-specialist" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Core checks vs specialist checks
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Not every account needs exactly the same audit scope. A local service business using GoHighLevel as its own CRM has different risks from an agency running SaaS Mode across 40 clients. Core checks apply to almost every account; specialist checks are added when the business uses that part of the platform.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Core checks (almost every audit)</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Specialist checks (only when relevant)</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: Math.max(coreVsSpecialist.core.length, coreVsSpecialist.specialist.length) }).map((_, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#5C6880] align-top">{coreVsSpecialist.core[idx] || ''}</td>
                      <td className="p-3 text-[#5C6880] align-top">{coreVsSpecialist.specialist[idx] || ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              This is why audit scope, time and cost vary so much between providers and accounts. Before an audit starts, agree which specialist areas are in scope.
            </p>

            <h2 id="who-needs" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Who needs a GoHighLevel audit?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              An audit earns its cost when problems are unclear, span several areas, or when you are about to build on top of a setup nobody fully understands. Not every GoHighLevel user needs a paid audit. A well-documented account with one clear fault is usually cheaper to fix directly.
            </p>
            <div className="space-y-5 mb-6">
              {audienceSections.map((section, idx) => (
                <div key={idx}>
                  <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mb-2">{section.heading}</h3>
                  <p className="text-sm text-[#5C6880] mb-1"><strong className="text-[#1A2236]">Warning signs:</strong> {section.warnings}</p>
                  <p className="text-sm text-[#5C6880]"><strong className="text-[#1A2236]">Why an audit helps:</strong> {section.helps}</p>
                </div>
              ))}
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Inherited accounts usually need the full review, once access is sorted out. Ownership, access and handover are covered in our guide to <Link href="/blog/take-over-unfinished-gohighlevel-setup" className="text-[#0E9BF0] hover:underline">taking over an unfinished GoHighLevel setup</Link>. A2P is a common agency-wide issue; see our guide to <Link href="/blog/a2p-registration-for-agencies" className="text-[#0E9BF0] hover:underline">A2P registration for agencies</Link>. If you are moving platforms, our <Link href="/blog/gohighlevel-migration-checklist" className="text-[#0E9BF0] hover:underline">GoHighLevel migration checklist</Link> starts with a pre-migration audit of the system you are leaving.
            </p>

            <h2 id="targeted-vs-full" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              When a smaller troubleshooting task is enough
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A full audit is not always the right answer. If you can name the problem precisely, start with targeted troubleshooting.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">When one automation stops working, do you need a full audit?</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Usually not. If one known form, workflow or integration has stopped working, diagnose that specific fault first. The execution logs and enrollment history will usually show whether the trigger never fired or a step failed. Our guides to a <Link href="/blog/gohighlevel-workflow-not-triggering" className="text-[#0E9BF0] hover:underline">GoHighLevel workflow not triggering</Link> and <Link href="/blog/gohighlevel-enrollment-history-execution-logs" className="text-[#0E9BF0] hover:underline">using enrollment history and execution logs</Link> cover that process.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Situation</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Likely best option</th>
                  </tr>
                </thead>
                <tbody>
                  {targetedVsFull.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.situation}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.best}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Troubleshooting can also reveal that a bigger review is needed. If fixing one workflow uncovers overlapping triggers, duplicate contacts and an unregistered number, that is a sign the problem is wider than one fault. Not every problem is in your account. If features suddenly fail across many accounts at once, the cause may be a HighLevel platform issue rather than your configuration. Check HighLevel&rsquo;s official announcements and support channels before changing a setup that was working.
            </p>

            <h2 id="step-by-step" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How a GoHighLevel audit works, step by step
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Providers run audits differently, but a careful audit generally follows this sequence:
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              {stepByStep.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A careful audit does not begin by randomly editing or deleting live assets. Changing a live workflow while investigating it can affect contacts already enrolled, and deleting something that looks unused can break an automation that still depends on it.
            </p>

            <h2 id="deliverables" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What should you receive at the end of an audit?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              A useful GoHighLevel audit report should let you understand your account&rsquo;s condition and decide what to do next without needing the auditor to explain every line. Look for:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {deliverables.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If a provider cannot describe what their report contains before you start, ask for a sample or an outline.
            </p>

            <h2 id="severity" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Severity scale
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A simple severity scale makes the report easier to act on. The scale below is an editorial suggestion, not an official HighLevel classification.
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Severity</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Meaning</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Example</th>
                  </tr>
                </thead>
                <tbody>
                  {severityRows.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.level}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.meaning}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="audit-vs" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Audit vs troubleshooting, implementation, cleanup, rebuild and ongoing support
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              These engagements are often bundled together, which makes it hard to compare offers. Knowing which one you need helps you buy the right thing.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Engagement</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Main goal</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Expected output</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">When to choose it</th>
                  </tr>
                </thead>
                <tbody>
                  {auditVsTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.engagement}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.goal}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.output}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.when}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              An audit is also how you decide between fixing and rebuilding: it shows whether the foundation is worth keeping. If you have inherited a half-finished account, our guide to <Link href="/blog/take-over-unfinished-gohighlevel-setup" className="text-[#0E9BF0] hover:underline">taking over an unfinished GoHighLevel setup</Link> covers access, handover and the fix-or-rebuild decision.
            </p>

            <h2 id="self-audit" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Can you audit your own GoHighLevel account?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Yes, for the basics. An account owner with admin access can check a good deal without outside help:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {selfAuditList.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              If budget is tight, start here. The checklist in this guide gives you a structure, and the self-check will either reassure you or show you where to focus paid help.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              There are limits. Some checks need agency-level access, such as SaaS, rebilling and snapshot settings. Others need access outside HighLevel, such as DNS records, Google Postmaster Tools, ad platforms or Zapier. The hardest part is knowing what a healthy configuration looks like: a setting can be technically valid and still be wrong for your business, and an owner who built or inherited the account can easily miss it.
            </p>

            <h2 id="how-to-choose" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to choose who audits your account
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Whoever audits your account should be able to show:
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              {chooseCriteria.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <h2 id="specialist-vs-general" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              GoHighLevel specialist or general CRM consultant?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A general CRM consultant can assess data quality, pipelines and sales process well. Many of the areas where GoHighLevel accounts fail are platform-specific: A2P registration and number linking, call routing layers, LC Email and sending domains, workflow settings such as re-entry and time windows, snapshots, and SaaS rebilling. If those matter to your business, choose someone who works in GoHighLevel regularly. For where to find candidates and how to vet them, see our guide on <Link href="/blog/where-to-hire-gohighlevel-experts" className="text-[#0E9BF0] hover:underline">where to hire GoHighLevel experts</Link>.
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

            <h2 className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Next step: get a clear picture before you change anything
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A GoHighLevel account audit is a review, not a repair. Start with the core areas, add the specialist checks that match how you use the platform, and expect a report with evidence, priorities and a roadmap. If one thing is broken, troubleshoot it. If several things are, or nobody fully understands the account any more, an audit is the sensible first step.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              On existing-account projects, GHL Scale Up reviews what is already built before changing anything, so you don&rsquo;t lose contact history or data, and that first review is free as the start of a project. It is not sold as a separate audit package. From there, the team can help with the setup, workflow, integration or implementation work the review identifies. Explore how GHL Scale Up works on existing accounts through its <Link href="/services/hire-gohighlevel-experts" className="text-[#0E9BF0] hover:underline">GoHighLevel expert service</Link>, or <Link href="/book-a-call" className="text-[#0E9BF0] hover:underline">book a call</Link> to talk through your account.
            </p>

            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-6">
              <p className="text-xs text-[#5C6880] leading-relaxed">
                HighLevel product details in this article were checked against HighLevel&rsquo;s help centre on 11 December 2026. HighLevel updates its features and documentation often, so check the linked articles for the latest details.
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#0B1628] to-[#1C2E4A] rounded-xl p-6 text-center my-6">
              <p className="text-white/80 text-sm mb-4 max-w-lg mx-auto">
                <strong className="text-white">Not sure whether you need an audit or troubleshooting?</strong>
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
                <Link href="/blog/take-over-unfinished-gohighlevel-setup" className="text-sm text-[#0E9BF0] hover:underline">Take Over an Unfinished Setup &rarr;</Link>
                <Link href="/blog/gohighlevel-enrollment-history-execution-logs" className="text-sm text-[#0E9BF0] hover:underline">Enrollment History &amp; Execution Logs &rarr;</Link>
                <Link href="/blog/gohighlevel-workflow-not-triggering" className="text-sm text-[#0E9BF0] hover:underline">Workflow Not Triggering &rarr;</Link>
                <Link href="/blog/gohighlevel-workflow-reentry" className="text-sm text-[#0E9BF0] hover:underline">Workflow Re-entry &rarr;</Link>
                <Link href="/blog/what-is-a2p-10dlc" className="text-sm text-[#0E9BF0] hover:underline">What is A2P 10DLC &rarr;</Link>
                <Link href="/blog/a2p-registration-for-agencies" className="text-sm text-[#0E9BF0] hover:underline">A2P Registration for Agencies &rarr;</Link>
                <Link href="/blog/where-to-hire-gohighlevel-experts" className="text-sm text-[#0E9BF0] hover:underline">Where to Hire GoHighLevel Experts &rarr;</Link>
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
                HighLevel product details in this article were checked against HighLevel&rsquo;s help centre on 11 December 2026. HighLevel updates its features and documentation often, so check the linked articles for the latest details. This article is general information, not legal advice.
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