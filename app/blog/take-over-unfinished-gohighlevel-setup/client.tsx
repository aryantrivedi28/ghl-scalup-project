'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import Image from 'next/image';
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
    q: 'Can I hire someone to fix my GoHighLevel setup instead of starting over?',
    a: "Yes, in most cases. An expert should audit the existing account first, keep what works, and fix or finish the rest. A full rebuild only makes sense when the account's structure (pipelines, fields and core process) does not fit your business or nobody can trust what is live, and even then it can usually happen inside the same sub-account.",
  },
  {
    q: 'How do I find reliable help for a messy GoHighLevel setup?',
    a: 'Look for someone who starts with an audit, asks for their own user login, gives you a written scope and a fix-or-rebuild recommendation, and tests and documents their work. Our guide on where to hire GoHighLevel experts covers hiring channels and vetting.',
  },
  {
    q: 'Should I give a GoHighLevel expert my login?',
    a: 'No. Add them as their own user with the user type and role the job needs. HighLevel lets you choose Agency or Account user types and Admin or User roles. A separate user can be limited, its changes are recorded under its name, and you can remove it when the work is done.',
  },
  {
    q: "What if my previous agency won't respond?",
    a: 'A transfer must be started by the agency that holds your sub-account, so their cooperation matters. Keep a written record of your requests, contact HighLevel support with proof of ownership (without assuming they can release the account), export what you can while you still have access, and be ready to rebuild in an account you own.',
  },
  {
    q: 'Will my workflows, numbers and integrations move if my sub-account is transferred?',
    a: "Partly. According to HighLevel's documentation, workflows move but are set to Draft after an eject, and authorised connections such as Google and Facebook, Stripe settings, Mailgun or SMTP settings and domains need to be set up again. LC Phone numbers and A2P status move when both agencies use LC Phone; Twilio numbers do not move automatically. Our sub-account transfer guide has the details.",
  },
  {
    q: 'How long does it take to finish a half-built setup?',
    a: 'It depends on what the audit finds. Finishing email authentication and a few broken workflows is a much smaller job than rebuilding pipelines and automations or waiting for A2P registration to be reviewed. Ask for a timeline after the audit, not before.',
  },
  {
    q: "What's the most affordable way to finish a GoHighLevel setup?",
    a: 'Start with an audit, then fix the items that block leads, messages and payments first, and phase the rest. Avoid paying for a full rebuild until someone has shown you why repairing will not work. Our article on GoHighLevel expert costs explains common pricing models.',
  },
  {
    q: 'Is a freelancer or an agency better for taking over a setup?',
    a: 'Either can work. The deciding factors are the size of the account, how much needs fixing, and whether you want ongoing support afterwards. Our agency vs freelancer comparison covers the trade-offs.',
  },
  {
    q: 'Can HighLevel support finish my setup for me?',
    a: "HighLevel's support team helps with how the platform works and with platform issues. Building or finishing your workflows, pipelines and funnels is normally done by you, your agency or an expert you hire.",
  },
];

export default function TakeOverUnfinishedSetupClient() {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = [
      'signs',
      'who-owns',
      'if-you-own',
      'if-agency-holds',
      'if-vanished',
      'what-to-collect',
      'audit',
      'fix-or-rebuild',
      'snapshots',
      'how-takeover-works',
      'live-campaigns',
      'finish-test-handover',
      'who-should-take-over',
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
    { id: 'signs', title: 'Signs your GoHighLevel setup is unfinished or broken' },
    { id: 'who-owns', title: 'First, find out who owns your GoHighLevel account' },
    { id: 'if-you-own', title: 'If you own the account: add the new expert as a user' },
    { id: 'if-agency-holds', title: 'If the previous agency holds your sub-account' },
    { id: 'if-vanished', title: 'If the previous freelancer, agency or reseller has disappeared' },
    { id: 'what-to-collect', title: 'What to get from the previous builder before they leave' },
    { id: 'audit', title: 'Start with an audit of what is already built' },
    { id: 'fix-or-rebuild', title: 'Can a half-built GoHighLevel setup be fixed, or does it need a rebuild?' },
    { id: 'snapshots', title: 'What about snapshots?' },
    { id: 'how-takeover-works', title: 'How the takeover works, step by step' },
    { id: 'live-campaigns', title: 'Making changes without breaking live campaigns' },
    { id: 'finish-test-handover', title: 'Finish, test and hand over properly' },
    { id: 'who-should-take-over', title: 'Who should take over: what to look for' },
    { id: 'faq', title: 'Frequently asked questions' },
  ];

  const signs = [
    'Workflows that never fire, or fire twice. A lead fills in a form and nothing happens, or the same contact gets two copies of every email or text.',
    'Tags applied inconsistently. Some contacts get the right tag, others do not, so lists and follow-ups miss people.',
    'Leads in the wrong pipeline stage, or opportunities that never move, so your pipeline does not reflect reality.',
    'Emails failing or landing in spam, often because the sending domain was never authenticated properly.',
    'Text messages blocked or not delivered, commonly because A2P 10DLC registration (the US carrier registration required for business texting from local numbers) was never completed.',
    'Calendars showing the wrong availability, or booking confirmations and reminders that never send.',
    'Nobody knows which workflows are live, which are drafts and which are left over from a template.',
    "Integrations connected to someone else's accounts, such as the previous freelancer's Google account or Stripe login.",
  ];

  const ownershipTable = [
    {
      situation: 'You own the agency account (or the sub-account is in your own agency)',
      yourself: 'Add the new expert as a user and set their permissions',
      need: 'Nothing, apart from handover information from the previous builder',
    },
    {
      situation: "Your sub-account sits in a previous freelancer's or agency's agency account",
      yourself: 'Ask for access, a transfer or an eject (see below)',
      need: 'A user login for the new expert, or a sub-account transfer or eject started by that agency',
    },
    {
      situation: 'A reseller or SaaS provider holds your sub-account',
      yourself: 'Same as above, and check your contract for data and exit terms',
      need: 'The same as the row above; the reseller is the agency that holds your sub-account',
    },
  ];

  const threeRoutes = [
    'They add the new expert as a user in your sub-account. This is the fastest route and changes nothing about where the account lives. It suits you if you are happy to stay with that agency (for example, you still pay them for the HighLevel subscription) but want someone else to finish the build.',
    'They transfer the sub-account to another HighLevel agency: the new expert\'s agency, or one you own. HighLevel\'s Sub-Account Transfer Guide states that "By default, only the Agency Owner can request or complete a sub-account transfer", although the owner can grant that permission to specific agency admins. The sending agency enters the receiving agency\'s Relationship Number, and the receiving agency approves the request. Partial transfers are not supported: the complete sub-account moves, and you cannot move only selected data.',
    'They eject the sub-account to a new agency. An eject turns the sub-account into a separate, independent agency account owned by a person the sending agency nominates (usually you). HighLevel\'s eject guide says the nominee signs up for a new agency plan and the sub-account then moves into it automatically. You become the agency owner, so in future you control who has access.',
  ];

  const ejectMoves = [
    'Websites, funnels, HighLevel calendars, contacts (with conversations, appointments, opportunities and history) and automations move across, but all automations are set to Draft, so nothing runs until someone reviews and republishes them.',
    "All authorised connections are deleted (HighLevel's examples include Google, Facebook, Instagram and QuickBooks), and Facebook and Google settings are cleared. They must be reconnected.",
    'Sub-account-level Stripe fields are cleared, so payments need to be connected again.',
    'Domains must be re-added in the new agency, and a white-label app subdomain does not move automatically.',
    'Mailgun or SMTP email settings do not transfer, and smart lists do not move with the sub-account.',
    'SaaS mode is disabled before the transfer. Paid add-ons such as WordPress, WhatsApp or a dedicated IP must be cancelled first and do not transfer.',
    'Phone numbers: if both agencies and the sub-account use LC Phone (HighLevel\u2019s built-in LeadConnector phone service), numbers move automatically and A2P status is kept. If either agency uses Twilio, HighLevel does not move the numbers; the agencies and the Twilio account owner have to arrange it.',
  ];

  const handoverChecklist = [
    'Account ownership: which agency account holds the sub-account, who the agency owner is, and whether they will add a user, transfer or eject.',
    'Admin access for you, and a user for the new expert (not a shared password).',
    'Users and permissions: a list of every user, what each one is for, and who should keep access.',
    'Workflows: which are live, which are drafts, what each one does, and which are unfinished or known to be broken.',
    'CRM structure: pipelines and stages, custom fields, and what each tag means.',
    'Forms, surveys, funnels, websites and calendars: which are in use and which are tests or leftovers.',
    'Domain and DNS access: where your domains are registered, who controls the DNS, and which records were added for websites and email.',
    'Phone and messaging: phone provider (LC Phone or Twilio), the numbers in use, and the status of the A2P 10DLC brand and campaign registration.',
    'Email sending: LC Email or Mailgun/SMTP, the dedicated sending domain, and whether SPF, DKIM and DMARC records were added.',
    'Integrations and payments: Google, Facebook, Stripe, Zapier, webhooks and API keys, and whose login each connection uses.',
    'Snapshots, backups and exports: any snapshot used to build the account, who owns it, and any data exports.',
    'SaaS or rebilling settings, if the account was set up under a SaaS arrangement.',
    'Known issues and unfinished tasks: anything the builder knows is incomplete, and why.',
  ];

  const auditAreas = [
    {
      heading: 'Workflows and automations',
      intro: 'A GoHighLevel workflow audit is usually the biggest part of the job. It should check:',
      items: [
        'Which workflows are published and which are drafts, and whether any drafts were meant to be live.',
        'Duplicate or overlapping workflows that trigger on the same event (a common cause of double texts and emails).',
        'Triggers that never fire, for example a form trigger pointing at an old form.',
        'Re-entry settings, wait steps and goal or exit conditions that stop contacts at the right point.',
        'Internal notifications and follow-ups, such as new-lead alerts to your team.',
      ],
      closing:
        'If you want to check a specific workflow yourself first, our guide on why a GoHighLevel workflow isn\u2019t triggering walks through the common causes.',
    },
    {
      heading: 'CRM data: pipelines, fields and tags',
      intro: '',
      items: [
        'Do the pipeline stages match how you actually sell, from new enquiry to won or lost?',
        'Are there duplicate or unused custom fields, or information stored in tags that belongs in fields?',
        'Are tags named consistently, and does anyone know what each one means?',
        'Are there duplicate contacts, or contacts with missing key details?',
      ],
      closing: '',
    },
    {
      heading: 'Phone, SMS and A2P 10DLC',
      intro: '',
      items: [
        'Who owns the phone numbers, and are they on LC Phone or Twilio?',
        'What is the status of the A2P 10DLC brand and campaign registration? Incomplete registration is one of the most common reasons SMS workflows fail even though they look correct.',
        'Do missed-call text-back and appointment reminder texts actually send?',
      ],
      closing:
        'If registration is the sticking point, see our guide to finishing A2P 10DLC registration.',
    },
    {
      heading: 'Email sending and domains',
      intro: '',
      items: [
        'Which email service is the account using, and is there a dedicated sending domain?',
        'Are the SPF, DKIM and DMARC records in place and passing, and who controls the DNS where they live?',
        'Are emails reaching inboxes, or failing or going to spam?',
      ],
      closing:
        'Email failures are a classic sign of an unfinished setup. Our guide to fixing GoHighLevel email deliverability covers the details.',
    },
    {
      heading: 'Integrations, payments, calendars, forms and funnels',
      intro: '',
      items: [
        'Which integrations are connected, and whose accounts do they use (Google, Facebook, Stripe, Zapier, webhooks)?',
        'Are payment connections live and in your business\u2019s name?',
        'Do calendars show the right availability, and do confirmations and reminders send?',
        'Does each form and funnel feed the right workflow, pipeline and tags?',
        'Are lead notifications reaching the right people, so follow-ups are not missed?',
      ],
      closing: '',
    },
    {
      heading: 'Users, permissions and records',
      intro: '',
      items: [
        'Who currently has access, and does anyone still have access who should not?',
        'Do user types and roles match what each person needs?',
        'What do the Audit Logs show about recent changes, and by whom?',
      ],
      closing: '',
    },
  ];

  const fixOrRebuild = [
    { area: 'Pipelines and stages', fix: 'Stages broadly match your sales process and need tidying', rebuild: 'Stages do not reflect how you sell, or several pipelines duplicate each other' },
    { area: 'Custom fields and tags', fix: 'Some duplicates or unused items', rebuild: 'No consistent structure; data stored in random tags; reporting is unreliable' },
    { area: 'Workflows', fix: 'A handful are broken, unfinished or misconfigured', rebuild: 'Many overlap or conflict, and nobody can explain what is live or why' },
    { area: 'Contact data', fix: 'Mostly clean, with some duplicates', rebuild: 'Heavily duplicated or mislabelled, so cleaning would take longer than re-importing' },
    { area: 'Email, SMS and A2P', fix: 'Registration or authentication is incomplete but can be finished', rebuild: 'Rarely a rebuild issue; these are usually completed, not rebuilt' },
    { area: 'Integrations', fix: 'Connected to the wrong login and need reconnecting', rebuild: 'Rarely a rebuild issue; reconnect them under your own accounts' },
  ];

  const takeoverSteps = [
    'Confirm ownership and access. Work out who owns the account and get the new expert their own user login, or arrange a transfer or eject if needed.',
    'Collect handover information. Use the previous-builder checklist above, and record anything that is missing.',
    'Audit the account. Review workflows, CRM data, phone and A2P, email, integrations, calendars, forms, funnels and users, using Audit Logs and execution logs as evidence.',
    'Agree a written scope. Get a prioritised list of what will be fixed, finished or rebuilt, and what is out of scope, before work begins.',
    'Fix and finish in priority order. Start with anything that blocks leads, messages or payments.',
    'Test every path. Run test contacts through forms, workflows, calendars, emails and texts, and check the logs.',
    'Hand over with documentation and training. You should receive an account map, a change log and a walkthrough.',
    "Remove old access. Remove or downgrade the previous builder's users and any connections still using their accounts.",
  ];

  const livePractices = [
    'Change one workflow at a time, and confirm it works before moving on.',
    'Pause or unpublish rather than delete. Deleted work is harder to recover, and you may need it as a reference.',
    'Test with internal test contacts before switching anything live, so real leads never receive half-finished messages.',
    'Check for duplicates before publishing. A repaired workflow plus an old one on the same trigger will send double messages.',
    'Keep a change log of what changed, when and why. Audit Logs help, but they are kept for 60 days and do not explain the reasoning behind a change.',
    'Do not rely on permissions to stop automations. HighLevel notes that when a module is disabled for a user, "existing workflows can continue to run". To stop an automation, pause it in the workflow itself.',
  ];

  const goLiveChecklist = [
    'Submit every live form and survey with a test contact, and confirm the contact, tags, pipeline stage and workflow are correct.',
    'Check the execution log for each key workflow to confirm every step ran.',
    'Send test emails and texts, and confirm they arrive (and do not land in spam).',
    'Book, reschedule and cancel a test appointment, and check confirmations, reminders and team notifications.',
    'Test missed-call text-back and any inbound call routing.',
    'Run a test payment if the account takes payments.',
    'Confirm that every integration is connected to an account your business owns.',
  ];

  const handoverPackage = [
    'An account map: live workflows and what each does, pipelines and stages, custom fields and tag meanings.',
    'A change log of what was fixed, finished or rebuilt.',
    'A list of integrations, phone numbers, domains and email settings, with who owns each login.',
    'A recorded walkthrough or training session for the people who will use the account.',
    'A list of any open issues or future recommendations.',
  ];

  const whoToLook = [
    'Asks for access as a user, not for your password.',
    'Audits before quoting, or at least gives you a clear audit step before committing to a full price for unknown work.',
    'Puts the scope in writing, including what is not included.',
    'Explains fix versus rebuild area by area, rather than defaulting to a rebuild.',
    'Tests and documents, and can show you what a handover looks like.',
    'Understands the parts outside the builder, such as A2P registration, email authentication and DNS.',
  ];

  const ProjectHelpCard = () => (
    <div className="bg-[#0B1628] rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#2A3F5F]">
      <div className="text-xl font-bold text-white mb-2 flex justify-center">Project Help</div>
      <p className="text-[15px] text-white/60 leading-relaxed mb-4">Get quick guidance for your takeover.</p>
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
          <span className="text-[#1A2236] font-medium">Take Over a GoHighLevel Setup</span>
        </div>
      </nav>

      <section className="bg-[#0B1628] py-12 md:py-[72px] px-4 md:px-6 relative overflow-hidden">
        <div className="absolute -top-[120px] -right-[120px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(14,155,240,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute -bottom-[80px] -left-[80px] w-[360px] h-[360px] bg-[radial-gradient(circle,rgba(37,201,125,0.08)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">Hire Guide</span>
            <span className="bg-[rgba(37,201,125,0.15)] text-[#25C97D] text-[11px] font-semibold px-2.5 py-1 rounded-full">GoHighLevel</span>
            <span className="bg-[rgba(248,208,0,0.15)] text-[#F8D000] text-[11px] font-semibold px-2.5 py-1 rounded-full">Takeover</span>
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">2026</span>
          </div>

          <h1 className="text-[clamp(28px,6vw,46px)] font-extrabold leading-[1.2] md:leading-[1.15] text-white mb-4 md:mb-5 tracking-[-0.02em]">
            Can Someone Take Over and Finish My GoHighLevel Setup?
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
              <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-sm font-medium text-white">Radhika Agrawal</div>
              <div className="text-xs text-white/50">VP Growth and Marketing, GHL Scale Up</div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 md:p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-[#F8D000]" />
              <span className="text-xs font-bold uppercase tracking-wider text-white/60">Short Answer</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Yes. In most cases a GoHighLevel expert can take over a half-built or broken setup and finish it without rebuilding everything from zero. What makes it possible is access: the new expert needs their own login to the account, and how they get one depends on who owns it. If you own the account, you simply add them as a user. If your account sits inside a previous freelancer&rsquo;s or agency&rsquo;s HighLevel agency, that agency has to give access or move the sub-account, and only the agency that holds it can start a transfer. A good takeover then follows a clear order: audit what exists, decide what to fix and what to rebuild, finish the work, test it, and hand it back to you with documentation.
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
              href="#signs"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20"
            >
              Read the Signs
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
                  <div className="text-sm font-bold text-white">Radhika Agrawal</div>
                  <div className="text-xs text-white/50">VP Growth, GHL Scale Up</div>
                </div>
              </div>
              <p className="text-xs text-white/60 leading-relaxed mb-3">
                GoHighLevel implementation and troubleshooting partner &middot; 200+ systems built globally.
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
              This guide is for you if you started setting up GoHighLevel yourself and got stuck, hired a freelancer or agency who left the job unfinished, inherited an account nobody fully understands, or have an account that looks finished but where leads, emails or texts quietly fail. It explains how to fix a half-built GoHighLevel setup safely, what to collect before the previous builder disappears, and how to judge whether someone is taking over the work properly.
            </p>

            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-5 mb-6">
              <p className="text-sm text-[#1A2236] leading-relaxed">
                <strong>Quick summary.</strong> (1) Confirm who owns the account. (2) Get the new expert their own user login, never your password. (3) Collect everything you can from the previous builder. (4) Audit before anyone builds. (5) Decide fix or rebuild area by area. (6) Change live automations carefully. (7) Test every path. (8) Get a written handover and remove old access.
              </p>
            </div>

            <h2 id="signs" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Signs your GoHighLevel setup is unfinished or broken
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              An unfinished setup is not always obvious. Many accounts look complete in the dashboard: there are pipelines, workflows and a calendar. The problems show up only when a real lead comes in. These are the signs we see most often in inherited accounts:
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              {signs.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A real example: GHL Scale Up worked on a real estate agent&rsquo;s account that looked complete but wasn&rsquo;t functioning. Outbound emails were failing with a &ldquo;Forbidden&rdquo; error and never reaching contacts, A2P 10DLC registration was incomplete so the SMS workflows could not work at carrier level, and the booking calendar showed incorrect availability. None of that was visible from a quick look at the account. It only came out in an audit.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If you recognise two or three of these signs, the setup is not finished, whatever the previous builder said. The good news is that most of these problems are configuration issues, not reasons to start again.
            </p>

            <h2 id="who-owns" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              First, find out who owns your GoHighLevel account
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Before anyone can take over a GoHighLevel account, you need to know where that account actually lives. This one question decides whether you can hand over access yourself or need the previous provider&rsquo;s cooperation.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              A few terms first, in plain English:
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Agency account:</strong> the top-level HighLevel account. It is billed by HighLevel and contains one or more sub-accounts. Agencies use it to manage client businesses.</li>
              <li><strong className="text-[#1A2236]">Sub-account:</strong> the workspace for one business, where its contacts, pipelines, workflows, calendars, funnels and phone numbers live. Most business owners only ever see their sub-account.</li>
              <li><strong className="text-[#1A2236]">Reseller or SaaS arrangement:</strong> a provider sells HighLevel under its own brand (often with its own app address and logo). Your business is a sub-account inside that provider&rsquo;s agency account.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Three quick checks tell you which situation you are in:
            </p>
            <ol className="space-y-2 mb-6 text-sm text-[#5C6880] list-decimal list-inside">
              <li><strong className="text-[#1A2236]">Who pays HighLevel?</strong> If HighLevel bills you directly for an agency plan, you own an agency account. If you pay a freelancer, agency or software brand instead, your sub-account most likely sits inside their agency.</li>
              <li><strong className="text-[#1A2236]">Can you open Agency View?</strong> Agency owners and agency-level admins can switch to the agency level and see Settings for the whole agency. If you only ever see one business, you are a sub-account user.</li>
              <li><strong className="text-[#1A2236]">Whose branding do you log in to?</strong> A login page on someone else&rsquo;s domain or with someone else&rsquo;s logo usually means a reseller or SaaS provider holds your account.</li>
            </ol>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Your situation</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What you can do yourself</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What you need from the other party</th>
                  </tr>
                </thead>
                <tbody>
                  {ownershipTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.situation}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.yourself}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.need}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>


                        <div className="my-8 md:my-10 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <div className="relative w-full bg-[#F8F9FB]">
                <Image
                  src="/blog/take-over-unfinished-gohighlevel-setup.png"
                  alt="Can Someone Take Over and Finish My GoHighLevel Setup?"
                  width={1600}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
              </div>
              <div className="bg-[#F8F9FB] px-4 py-2.5 text-xs text-[#5C6880] border-t border-[#DDE1E9] flex items-center gap-2">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Can someone take over and finish a half-built GoHighLevel setup? Here&rsquo;s how ownership, access, transfers and audits work.</span>
              </div>
            </div>

            <h2 id="if-you-own" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              If you own the account: add the new expert as a user
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              When the account is yours, giving someone access is simple and fully under your control, because you set the GoHighLevel user permissions yourself. Give the new expert their own user login. Do not share your password. A separate user can be limited to what the job needs, its activity shows up under their name in the account&rsquo;s records, and you can remove it as soon as the work ends.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              HighLevel&rsquo;s User Access guide explains two settings that decide what a user can do:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">User type</strong> sets where the user can work. HighLevel defines an Agency user as one who &ldquo;can access all client accounts under the agency&rdquo; and an Account user as one who &ldquo;can access only selected client accounts&rdquo;.</li>
              <li><strong className="text-[#1A2236]">Role</strong> sets their authority within that scope. An Admin has administrative capabilities within their access scope; a User has only the permissions configured for them (Manage Agency User Roles and Permissions).</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">In practice:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>If the expert is working on one business, an Account user with Admin role for that sub-account is usually enough. Add them from the sub-account under Settings &gt; Users (Sub-account User Roles and Permissions).</li>
              <li>If they need to work across your agency (for example, snapshots, agency settings or several client sub-accounts), add them from Agency View &gt; Settings &gt; Users, and grant only the permissions the job requires.</li>
              <li>Review sensitive permissions. HighLevel lists &ldquo;Login As&rdquo; (which lets an eligible agency admin sign in as another user) among the permissions worth reviewing, and it is enabled by default for eligible admins.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Once the takeover is complete, remove or downgrade the previous builder&rsquo;s user. For more on vetting someone before you grant access, see our guide on{' '}
              <Link href="/blog/where-to-hire-gohighlevel-experts" className="text-[#0E9BF0] hover:underline">how to vet a GoHighLevel expert</Link>.
            </p>

            <h2 id="if-agency-holds" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              If the previous agency holds your sub-account
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              If your sub-account sits inside a previous freelancer&rsquo;s or agency&rsquo;s agency account, you have three realistic routes. All of them need that agency&rsquo;s cooperation.
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              {threeRoutes.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Not everything arrives in working order. This is where many owners get caught out when they plan a GoHighLevel account transfer. According to HighLevel&rsquo;s eject guide (checked 2 December 2026):
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {ejectMoves.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              For a standard transfer between two existing agencies, HighLevel&rsquo;s transfer guide adds that LC Phone numbers and eligible A2P registration move when both agencies use LC Phone, Twilio numbers do not move automatically, Mailgun or SMTP settings are removed, and a dedicated sending domain on LC Email moves only if the sub-account (not the agency) owns it.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The practical lesson: a transfer or eject moves the structure, not a working system. Budget time for someone to reconnect integrations, republish and test workflows, and check email and SMS after any move. For the full step-by-step process, read our guides on{' '}
              <Link href="/blog/how-to-transfer-ghl-sub-account" className="text-[#0E9BF0] hover:underline">how a GoHighLevel sub-account transfer works</Link>{' '}
              and{' '}
              <Link href="/blog/ghl-sub-account-to-own-agency-account" className="text-[#0E9BF0] hover:underline">moving your sub-account into your own agency account</Link>.
            </p>

            <h2 id="if-vanished" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              If the previous freelancer, agency or reseller has disappeared
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              This is the hardest situation, and it deserves an honest answer. A transfer has to be started by the agency that holds the sub-account. If that agency has stopped responding or closed down, there is no self-service button you can press to take the account back. HighLevel&rsquo;s public ideas board has a request for transfers from agencies that have gone out of business; when we checked it on 2 December 2026 it showed no official solution.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">Your realistic options are:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Keep trying the provider through every channel you have, including the contract, invoices and any business contact details. A written request that names the route you want (add a user, transfer or eject) is easier to act on.</li>
              <li>Contact HighLevel support with proof that the business and its data are yours. Support may be able to advise, but there is no guarantee that HighLevel will move or release a sub-account held by another agency, so plan as if it may not.</li>
              <li>Export what you can while you still have access. If you can still log in, export your contacts and download anything you can (for example, form submissions and important conversation records). Screenshots of workflows, pipelines and calendar settings make a rebuild much faster.</li>
              <li>Rebuild in an account you own, using the old account as a reference while it still works. GHL Scale Up&rsquo;s agency account setup service covers this situation.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If your provider closed or cancelled their own HighLevel subscription, read{' '}
              <Link href="/blog/what-happens-ghl-sub-account-agency-closes" className="text-[#0E9BF0] hover:underline">what happens to your sub-account when a GHL agency closes</Link>{' '}
              before you do anything else, because time can matter.
            </p>

            <h2 id="what-to-collect" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What to get from the previous builder before they leave
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The most valuable thing you can do in a takeover is collect information while the previous builder is still reachable. Even a partial handover saves the new expert hours of detective work, and it reduces the risk of breaking something that was working.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Copy this checklist and send it to your previous freelancer or agency. It is GHL Scale Up&rsquo;s recommended handover list, not an official HighLevel requirement.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Previous-builder handover checklist</h3>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880]">
              {handoverChecklist.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#0E9BF0] mt-0.5">&#9744;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Keep ownership of the critical assets in your business&rsquo;s name. Wherever possible, your domains, phone numbers, A2P registration details and payment processor should be registered to your business, not to a freelancer&rsquo;s personal accounts. This is our recommendation rather than a platform rule, but it is the single biggest factor in whether future handovers are easy or painful.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If the previous builder will not or cannot help, a careful audit can reconstruct most of this information from the account itself. It just takes longer.
            </p>

            <h2 id="audit" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Start with an audit of what is already built
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A GoHighLevel account audit is a structured review of everything that exists in the account, what works, what does not, and what is unused. It should come before any new building. An expert who starts adding workflows to an account they do not understand can create duplicate messages, conflicting automations and more confusion.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A good audit gives you three things: a written list of findings, priorities (what is blocking leads, messages or payments right now), and a fix plan you can agree before work starts. If you are looking to hire a GoHighLevel audit expert, ask to see what their audit output looks like.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              HighLevel provides records that make an audit far more reliable than guesswork:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Audit Logs.</strong> HighLevel&rsquo;s Audit Logs record time-stamped entries with user, module and action details, covering creates, updates and deletes. You can filter by user, module, action type and time range, and export to CSV. Agency-wide logs are under Agency Settings, and sub-account logs are under the sub-account&rsquo;s Settings. HighLevel states that entries &ldquo;are retained for 60 days and then purged&rdquo;, so if a builder made changes recently, review or export the log early.</li>
              <li><strong className="text-[#1A2236]">Workflow execution logs and enrollment history.</strong> These show what each workflow actually did for each contact, which is how you separate &ldquo;built&rdquo; from &ldquo;working&rdquo;. Our guide to workflow execution logs and enrollment history explains how to read them.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Here is what a takeover audit should cover.
            </p>
            <div className="space-y-5 mb-6">
              {auditAreas.map((area, idx) => (
                <div key={idx}>
                  <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mb-2">{area.heading}</h3>
                  {area.intro && (
                    <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">{area.intro}</p>
                  )}
                  <ul className="space-y-1.5 text-sm text-[#5C6880] list-disc list-inside mb-2">
                    {area.items.map((it, i) => (
                      <li key={i}>{it}</li>
                    ))}
                  </ul>
                  {area.closing && (
                    <p className="text-sm md:text-base text-[#5C6880] leading-relaxed">{area.closing}</p>
                  )}
                </div>
              ))}
            </div>

            <h2 id="fix-or-rebuild" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Can a half-built GoHighLevel setup be fixed, or does it need a rebuild?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Most half-built setups can be fixed, and the cheapest way to fix a half-built GoHighLevel setup is usually to keep what works rather than start again. <strong className="text-[#1A2236]">Fix when the foundation is sound and the problems are in configuration; rebuild when the foundation itself is wrong or nobody can trust what is live.</strong> The foundation means your pipeline stages, custom fields and the core process the account is meant to support. If those reflect how your business works, broken workflows, missing reminders and unfinished email or SMS setup can usually be repaired in place.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The decision does not have to be all or nothing. A good expert decides area by area: you might keep the pipelines and calendars, repair the email setup and rebuild the workflows.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Area</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Usually fix</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Consider rebuilding</th>
                  </tr>
                </thead>
                <tbody>
                  {fixOrRebuild.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.area}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.fix}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.rebuild}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              This table is GHL Scale Up&rsquo;s working guidance, not an industry standard. Two further points matter:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>A rebuild rarely means a new account. You can usually rebuild workflows or pipelines inside the same sub-account and keep your contacts, history and phone numbers. A new account is only needed when ownership forces it, for example when the previous agency will not transfer the sub-account.</li>
              <li>Fix the things that stop leads and messages first. Email authentication, A2P registration, form-to-workflow connections and booking reminders usually come before cosmetic or reporting improvements.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The real estate account mentioned earlier is an example of a mixed approach. The team audited the existing sub-account and corrected its settings, completed the A2P 10DLC registration, set up a dedicated sending domain with SPF, DKIM and DMARC, reconfigured the calendars, rebuilt the funnel and pipelines, and then added new automations and three AI voice agents. The case study shows each step. If budget is the deciding factor, our article on{' '}
              <Link href="/blog/how-much-does-it-cost-to-hire-a-gohighlevel-expert" className="text-[#0E9BF0] hover:underline">what a GoHighLevel expert costs</Link>{' '}
              explains common pricing models.
            </p>

            <h2 id="snapshots" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What about snapshots?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A snapshot is a saved copy of a sub-account&rsquo;s assets (such as workflows, pipelines, funnels and calendars) that can be loaded into another sub-account. Snapshots can speed up a rebuild, but loading one into a half-built account can also add unused workflows, fields and tags on top of the ones that are already there, making the mess worse. Before importing a snapshot into an existing account, check exactly what it contains and how it will interact with what is already built.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Whether a template-based setup or a fully custom build suits you depends on how standard your process is. If your business follows a common pattern, a well-built snapshot adapted to you may be enough; if your process is unusual, a custom structure is usually cleaner. Our guide to{' '}
              <Link href="/blog/how-to-create-gohighlevel-snapshot" className="text-[#0E9BF0] hover:underline">GoHighLevel snapshots</Link>{' '}
              explains how they work.
            </p>

            <h2 id="how-takeover-works" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How the takeover works, step by step
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Here is how a well-run takeover usually unfolds when someone is brought in to finish a GoHighLevel setup. The details vary, but the order matters.
            </p>
            <ol className="space-y-2 mb-6 text-sm text-[#5C6880] list-decimal list-inside">
              {takeoverSteps.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>

            <h2 id="live-campaigns" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Making changes without breaking live campaigns
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              If your account is already sending emails, texts or booking appointments, the takeover has to happen without disrupting them. These are GHL Scale Up&rsquo;s best practices for working safely in a live account (recommendations, not HighLevel rules):
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              {livePractices.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <h2 id="finish-test-handover" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Finish, test and hand over properly
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              An account is finished when it has been tested end to end and you understand what was built, not when the last workflow is published.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Go-live testing checklist</h3>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880]">
              {goLiveChecklist.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#0E9BF0] mt-0.5">&#9744;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">What your handover package should include</h3>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {handoverPackage.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              After handover, remove or downgrade users who no longer need access, including the expert&rsquo;s own user if they are not providing ongoing support.
            </p>

            <h2 id="who-should-take-over" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Who should take over: what to look for
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              The right person to take over your setup is less about job title and more about how they work. Before you hire, look for someone who:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {whoToLook.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              For hiring channels and vetting questions, see{' '}
              <Link href="/blog/where-to-hire-gohighlevel-experts" className="text-[#0E9BF0] hover:underline">where to hire GoHighLevel experts</Link>. If you are deciding between an agency or freelancer,{' '}
              <Link href="/blog/gohighlevel-agency-vs-freelancer" className="text-[#0E9BF0] hover:underline">that comparison</Link>{' '}
              covers the trade-offs.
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

            <div className="bg-gradient-to-br from-[#0B1628] to-[#1C2E4A] rounded-2xl p-8 text-center relative overflow-hidden my-12">
              <div className="relative z-10">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3">Need someone to take over your GoHighLevel setup?</h3>
                <p className="text-white/60 text-sm mb-6 max-w-md mx-auto">
                  GHL Scale Up is a GoHighLevel implementation and troubleshooting partner. Every takeover project starts with a free audit of your existing account: we identify what is unfinished or broken, recommend what to fix and what to rebuild, and then complete, test and document the work so you understand what you have. Depending on your preference, we either work inside your account as a user, or take your sub-account into our own agency account; we will explain what each option means for ownership before anything moves.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Link href="/book-a-call" className="inline-flex items-center gap-2 bg-[#F8D000] text-[#0B1421] font-bold px-6 py-3 rounded-lg hover:bg-[#FFE44D] transition-all hover:shadow-lg hover:scale-105">
                    Book a Call
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link href="/services/hire-gohighlevel-experts" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20">
                    Help with an Existing Account
                  </Link>
                </div>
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
                HighLevel product details in this article were checked against HighLevel&rsquo;s help centre on 2 December 2026. HighLevel updates its features and documentation often, so check the linked articles for the latest details.
              </p>
              <Link href="/" className="text-[#0E9BF0] text-xs hover:underline mt-2 inline-block">ghlscaleup.com</Link>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DDE1E9]">
              <h3 className="text-base font-bold text-[#1A2236] mb-4">Related Articles in This Series</h3>
              <div className="flex flex-wrap gap-3">
                <Link href="/blog/where-to-hire-gohighlevel-experts" className="text-sm text-[#0E9BF0] hover:underline">Where to Hire GoHighLevel Experts &rarr;</Link>
                <Link href="/blog/gohighlevel-agency-vs-freelancer" className="text-sm text-[#0E9BF0] hover:underline">Agency vs Freelancer &rarr;</Link>
                <Link href="/blog/what-happens-ghl-sub-account-agency-closes" className="text-sm text-[#0E9BF0] hover:underline">What Happens If Your Agency Closes &rarr;</Link>
                <Link href="/blog/ghl-sub-account-to-own-agency-account" className="text-sm text-[#0E9BF0] hover:underline">Move Sub-Account to Your Own Account &rarr;</Link>
                <Link href="/blog/how-to-transfer-ghl-sub-account" className="text-sm text-[#0E9BF0] hover:underline">How to Transfer a GHL Sub-Account &rarr;</Link>
                <Link href="/blog/how-to-create-gohighlevel-snapshot" className="text-sm text-[#0E9BF0] hover:underline">How GoHighLevel Snapshots Work &rarr;</Link>
                <Link href="/blog/how-much-does-it-cost-to-hire-a-gohighlevel-expert" className="text-sm text-[#0E9BF0] hover:underline">Cost to Hire a GoHighLevel Expert &rarr;</Link>
              </div>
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