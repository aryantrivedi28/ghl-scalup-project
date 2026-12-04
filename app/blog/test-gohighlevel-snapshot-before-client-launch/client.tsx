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
    q: 'Can you undo a GoHighLevel snapshot after loading it?',
    a: 'No. HighLevel states that once applied, a snapshot cannot be "unloaded" or "deleted". You can only delete or change individual items by hand. Any Override choice made while loading into an existing sub-account cannot be undone through the snapshot load, which is why first tests belong in a new sub-account.',
  },
  {
    q: 'Does a GoHighLevel snapshot copy contacts or conversations?',
    a: 'No. Contacts, appointments, conversations, conversation history, messages and reputation data do not transfer. A snapshot copies configuration, such as workflows, forms and pipelines, not customer data.',
  },
  {
    q: 'Do custom values keep their content in a snapshot?',
    a: "Custom values are listed as a copyable asset, but HighLevel's documentation does not say whether the content of each value is carried. HighLevel users have reported that only the name and key arrive. Open each custom value in your test account and confirm its content before testing.",
  },
  {
    q: 'Does testing a GoHighLevel workflow send real emails and texts?',
    a: 'Yes. HighLevel says Test Workflow runs real actions: messages are sent and records are created or changed. Test Action for integrations also makes a real API call to the connected app. Use only internal test contacts and test credentials.',
  },
  {
    q: 'How long do I have to retry a failed snapshot load?',
    a: "48 hours. Failed loads can be retried from Load History with Retry All Failed or Retry Selected. Loads older than 48 hours can't be retried, so start a new load. If the snapshot was refreshed since the original load, also start a new load.",
  },
  {
    q: 'Why are my snapshot funnels and websites not live?',
    a: 'They arrive as drafts. HighLevel copies funnels and websites into the new sub-account as drafts, and you need to connect a custom domain and publish them.',
  },
  {
    q: 'Does GoHighLevel have a sandbox for testing snapshots?',
    a: "Not for agency sub-accounts. HighLevel's Marketplace sandbox accounts are for developers building apps. Agencies test snapshots in a separate sub-account with internal test data, remembering that messages and integration actions sent from it are still real.",
  },
  {
    q: 'Is loading a snapshot the same as transferring a sub-account?',
    a: 'No. A snapshot copies configuration into another sub-account. A transfer moves a whole sub-account, including its data, to a different agency. See our guide to transferring a GoHighLevel sub-account for that process.',
  },
];

export default function TestSnapshotBeforeLaunchClient() {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = [
      'why-load-fail',
      'set-up-test',
      'fill-in',
      'what-to-test',
      'end-to-end',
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
    { id: 'why-load-fail', title: 'Why a GoHighLevel snapshot can load successfully and still fail' },
    { id: 'set-up-test', title: 'Set up a clean test sub-account first' },
    { id: 'fill-in', title: "Fill in what the snapshot can't carry before you test" },
    { id: 'what-to-test', title: 'What to test after loading: area-by-area checklist' },
    { id: 'end-to-end', title: 'Run end-to-end tests with safe test data' },
    { id: 'faq', title: 'Frequently asked questions' },
  ];

  const copiesTable = [
    { copy: 'Workflows and triggers', not: 'Contacts' },
    { copy: 'Trigger links', not: 'Appointments' },
    { copy: 'Pipelines and stages', not: 'Conversations, conversation history and messages' },
    { copy: 'Custom fields, custom values and custom objects', not: 'Reputation data and live account activity' },
    { copy: 'Tags', not: 'Stripe connections' },
    { copy: 'Forms, surveys and quizzes', not: 'Integrations and third-party account connections' },
    { copy: 'Funnels and websites (arrive as drafts)', not: 'Assigned phone numbers for Voice AI agents' },
    { copy: 'Email and SMS templates', not: 'LinkedIn Lead Gen Forms for ad campaigns' },
    { copy: 'Calendars', not: 'Private dashboards' },
    { copy: 'Conversation AI, Voice AI and Agent Studio agents', not: 'WordPress plugin or theme licences that need re-authentication' },
    { copy: 'Knowledge bases (when selected)', not: 'WhatsApp usability before Meta approval after import' },
    { copy: 'Dashboards, reports, memberships and other selected assets', not: "Contact-to-contact associations, and assets protected by another creator's protection settings" },
  ];

  const newVsExisting = [
    { row: 'What can be overwritten', new: 'Nothing. The account is empty.', existing: 'Matching assets. For each conflict you choose Override ("Replaces the existing sub-account item with the Snapshot version") or Skip ("Keeps the current version and excludes the conflicting Snapshot item").' },
    { row: 'Can choices be reversed?', new: 'Not needed.', existing: 'No. HighLevel states: "The override cannot be undone through the Snapshot load."' },
    { row: 'Can you preview the result?', new: 'The test account is the preview.', existing: "Not directly. HighLevel's FAQ says you can load selectively and skip assets instead." },
    { row: 'Can you remove the snapshot afterwards?', new: 'You can delete the test account.', existing: 'No. Once applied, a snapshot cannot be "unloaded" or "deleted". You can only delete or change individual items by hand.' },
    { row: 'Risk to real contacts', new: 'Low, if you only use internal test data.', existing: 'Higher. Live workflows and real contacts are already present.' },
    { row: 'Best used for', new: 'All first-time testing and every new snapshot version.', existing: 'Adding a tested snapshot to a client account, after sign-off, with every conflict decision written down in advance.' },
  ];

  const preTestSetup = [
    'Business profile. Business name, address, time zone and business hours. The time zone affects calendars, waits and send windows.',
    'Custom values. Enter the real client content, or clearly labelled test content (see the next section).',
    'Users. Add team members and assign them to calendars, pipelines and conversations. Do not assume users came with the snapshot; check the team list.',
    "Phone. Add an LC Phone or Twilio number. For texting US numbers, check the A2P 10DLC status. A2P 10DLC is the US carrier registration for business texting from local numbers, and unregistered traffic can be blocked or filtered. Our guide to A2P registration for agencies explains the process.",
    'Email. Set up and verify the sending domain. See how to set up email in GoHighLevel.',
    'Integrations. Reconnect Google, Facebook and Instagram, Stripe, Zapier and any other connected apps, using test credentials where possible.',
    'AI agents. Assign phone numbers to Voice AI agents and check that Agent Studio agents have their knowledge bases.',
    'Domain and publishing. Connect the test domain or subdomain and publish the funnels and websites, which arrived as drafts.',
  ];

  const checklistRows = [
    { area: 'Load', what: 'Load status in Load History', pass: 'Status is Successful; no failed assets, or failed assets retried within 48 hours and resolved', evidence: 'Load date, snapshot version, screenshot of Load History' },
    { area: 'Load', what: 'Skipped dependencies', pass: "Every workflow's templates, tags, calendars and pipelines exist in the test account", evidence: 'List of any missing assets' },
    { area: 'Business settings', what: 'Name, address, time zone, business hours', pass: "Match the client's details; time zone correct", evidence: 'Screenshot of settings' },
    { area: 'Custom values', what: 'Name, key and content of every value', pass: 'Every value has the correct content; no blank values', evidence: 'Count of values checked' },
    { area: 'Custom fields and tags', what: 'Fields, objects, options; tag spelling', pass: 'Match the source; tags used in workflows exist exactly', evidence: 'Notes on differences' },
    { area: 'Forms and surveys', what: 'Every form submitted with a test contact', pass: 'Contact created or updated with correct fields and tags; consent text present', evidence: 'Test contact names' },
    { area: 'Funnels and websites', what: 'Every page, button and link, desktop and mobile', pass: 'Published on the right domain; no placeholder text; links work', evidence: 'Page URLs checked' },
    { area: 'Pipelines', what: 'Stages and opportunity movement', pass: 'Stages in order; automations move opportunities correctly', evidence: 'Test opportunity history' },
    { area: 'Workflows', what: 'Trigger, filters, actions, waits, branches, goals', pass: 'Each live workflow runs as designed; no duplicate runs; email actions linked to templates', evidence: 'Execution history screenshots' },
    { area: 'Workflows', what: 'Live vs draft state', pass: 'Only workflows intended for launch are published', evidence: 'Workflow list with intended state' },
    { area: 'Trigger links', what: 'Every trigger link clicked', pass: 'Click recorded and linked workflow runs', evidence: 'Test contact activity' },
    { area: 'Calendars', what: 'Availability, users, buffers, double-booking', pass: 'Correct slots in client time zone; no double-booking', evidence: 'Test bookings' },
    { area: 'Calendar notifications', what: 'Confirmation, reminders, cancel, reschedule', pass: 'Messages arrive on time with correct details; links work', evidence: 'Inbox and phone evidence' },
    { area: 'Email', what: 'Sending domain, sender, links, unsubscribe', pass: 'Arrives from verified domain; links and unsubscribe work', evidence: 'Received test emails' },
    { area: 'SMS and A2P', what: 'Number, A2P status, delivery, replies, STOP', pass: 'Delivered from correct number; replies in Conversations; STOP opts out; A2P status recorded', evidence: 'Phone screenshots; A2P status' },
    { area: 'Integrations', what: 'Each connected app and integration step', pass: 'Connected to intended account; test record appears in app', evidence: 'Test records list' },
    { area: 'Payments', what: 'Products, prices, checkout', pass: 'Test transaction completes; correct product and amount; follow-up automation runs', evidence: 'Test transaction ID' },
    { area: 'AI agents', what: 'Phone number, knowledge base, scripted tests', pass: 'Answers from client information; books correctly; hands off when needed', evidence: 'Test conversation transcripts' },
    { area: 'Users and permissions', what: "Each role's access and notifications", pass: 'Each role sees only what it should; notifications reach the right people', evidence: 'Role test notes' },
    { area: 'End-to-end journeys', what: 'Full lead-to-booking and other key scenarios', pass: 'Every expected step matches the actual result', evidence: 'Completed journey table' },
    { area: 'Clean-up', what: 'Test contacts, opportunities, bookings, external records', pass: 'Removed or clearly tagged and excluded from reports', evidence: 'Clean-up notes' },
    { area: 'Sign-off', what: 'Final review and approval', pass: 'All critical rows Pass; Blocked items have an owner and date', evidence: 'Approver name and date' },
  ];

  const testScenarios = [
    'New lead: submits the main form for the first time.',
    'Existing contact: submits again with the same email or phone, to test duplicate handling and workflow re-entry.',
    'Booker: books, then reschedules, then cancels.',
    'No-show: books and is then marked as a no-show.',
    'Opt-out: replies STOP to the first text.',
    'Missed call: calls the business number outside business hours, if missed-call text-back is used.',
  ];

  const journeySteps = [
    { step: '1. Test contact submits the website form', expected: 'Form submission recorded', where: 'Form submissions list' },
    { step: '2. Contact created', expected: 'One new contact, no duplicate, with the submitted name, email and phone', where: 'Contacts' },
    { step: '3. Tags and fields applied', expected: 'Lead tag added; source and other fields filled in', where: 'Contact record: tags and fields' },
    { step: '4. Speed-to-lead SMS and email sent', expected: 'SMS reaches the test phone and email reaches the test inbox within the intended time, with correct merge values and booking link', where: "Test phone, test inbox, contact's Conversations, workflow execution history" },
    { step: '5. Appointment booked', expected: "Test contact books through the link; correct calendar, user and time zone", where: "Calendar and contact's appointments" },
    { step: '6. Reminders sent', expected: 'Confirmation arrives immediately; reminders arrive at the configured times', where: 'Test phone and inbox, workflow history' },
    { step: '7. Pipeline stage updated', expected: 'Opportunity created or moved to the booked stage with correct value and stage', where: 'Opportunities' },
    { step: '8. Internal notification received', expected: 'The right team member gets the notification on the right channel', where: 'Notifications / team inbox' },
  ];

  const sources = [
    'HighLevel Help Center: Snapshots \u2013 Overview (modified 9 October 2026)',
    'HighLevel Help Center: Create a New Sub-Account Using Snapshot (modified 19 November 2025)',
    'HighLevel Help Center: Load Snapshots Into Existing Sub-Account (modified 27 September 2026)',
    'HighLevel Help Center: How to Import Snapshots in HighLevel (modified 12 September 2026)',
    'HighLevel Help Center: Snapshot Load Retry (modified 20 February 2026)',
    'HighLevel Help Center: Snapshot Asset Dependencies (modified 27 October 2026)',
    'HighLevel Help Center: Snapshot Workflow Email Action \u2013 Enhanced Flow (modified 14 October 2026)',
    'HighLevel Help Center: Test Workflow (modified 9 November 2026)',
    'HighLevel Help Center: Test Action for Integrations (modified 29 May 2026)',
    'HighLevel Help Center: How to Clone and Share Agent Studio Agents Using Snapshots (modified 26 June 2026)',
    'HighLevel Help Center: Refresh or Update Snapshots (modified 27 November 2026)',
    'HighLevel Help Center: Snapshot Version Management (modified 14 October 2025)',
    'HighLevel Marketplace developer docs: Marketplace Sandbox Accounts',
    'HighLevel ideas board (user requests, not official documentation): Custom values values updated through snapshot; Trigger links in workflow templates; Native sub-account sandbox',
  ];

  const ProjectHelpCard = () => (
    <div className="bg-[#0B1628] rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#2A3F5F]">
      <div className="text-xl font-bold text-white mb-2 flex justify-center">Project Help</div>
      <p className="text-[15px] text-white/60 leading-relaxed mb-4">Get quick guidance for your snapshot QA.</p>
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
          <span className="text-[#1A2236] font-medium">Test a GoHighLevel Snapshot</span>
        </div>
      </nav>

      <section className="bg-[#0B1628] py-12 md:py-[72px] px-4 md:px-6 relative overflow-hidden">
        <div className="absolute -top-[120px] -right-[120px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(14,155,240,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute -bottom-[80px] -left-[80px] w-[360px] h-[360px] bg-[radial-gradient(circle,rgba(37,201,125,0.08)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">Tutorial</span>
            <span className="bg-[rgba(37,201,125,0.15)] text-[#25C97D] text-[11px] font-semibold px-2.5 py-1 rounded-full">GoHighLevel</span>
            <span className="bg-[rgba(248,208,0,0.15)] text-[#F8D000] text-[11px] font-semibold px-2.5 py-1 rounded-full">Snapshot</span>
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">2026</span>
          </div>

          <h1 className="text-[clamp(28px,6vw,46px)] font-extrabold leading-[1.2] md:leading-[1.15] text-white mb-4 md:mb-5 tracking-[-0.02em]">
            How to Test a GoHighLevel Snapshot in a New Sub-Account Before a Client Uses It
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
              <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-sm font-medium text-white">Radhika Agrawal</div>
              <div className="text-xs text-white/50">VP Growth and Marketing, GHL Scale Up &middot; <span className="italic">Last updated: 3 December 2026</span></div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 md:p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-[#F8D000]" />
              <span className="text-xs font-bold uppercase tracking-wider text-white/60">Short Answer</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              To test a GoHighLevel snapshot safely, load it into a brand-new test sub-account, never straight into a live client account, because a snapshot cannot be unloaded once applied. Then fill in what the snapshot cannot carry (integrations, phone numbers, sending domain, Stripe, users and your custom value content), test each area with internal test contacts, run complete lead-to-booking journeys, and sign the snapshot off only when every critical path passes and the evidence is recorded.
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
              href="#what-to-test"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20"
            >
              Jump to Checklist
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

            <div className="my-8 md:my-10 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <div className="relative w-full bg-[#F8F9FB]">
                <Image
                  src="/blog/test-gohighlevel-snapshot-before-client-launch.png"
                  alt="Diagram showing a GoHighLevel snapshot loaded into a test sub-account and checked before it reaches a client account"
                  width={1600}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
              </div>
              <div className="bg-[#F8F9FB] px-4 py-2.5 text-xs text-[#5C6880] border-t border-[#DDE1E9] flex items-center gap-2">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Diagram showing a GoHighLevel snapshot loaded into a test sub-account and checked before it reaches a client account</span>
              </div>
            </div>

            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A snapshot that loads without an error message has only proved one thing: its assets were copied. It has not proved that a form starts the right workflow, that a reminder text reaches a phone, or that a booking moves the opportunity to the right pipeline stage. Those failures normally surface when the client&rsquo;s first real lead arrives, which is the worst possible time to find them.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              This matters most for agencies that reuse one snapshot across many clients. If you build{' '}
              <Link href="/blog/how-to-choose-gohighlevel-saas-niche" className="text-[#0E9BF0] hover:underline">one snapshot per niche</Link>{' '}
              and deploy it repeatedly, a single broken step is repeated in every account that receives it. Testing each version once, in a controlled sub-account, is far cheaper than fixing it in ten live ones.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              This guide assumes you already have a snapshot. If you still need to build one, start with our guide on{' '}
              <Link href="/blog/how-to-create-gohighlevel-snapshot" className="text-[#0E9BF0] hover:underline">how to create a GoHighLevel snapshot</Link>,{' '}
              then come back here to test it.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-8 mb-3">What you&rsquo;ll need before you start</h3>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Agency Admin access in your HighLevel agency account.</li>
              <li>The snapshot you want to test (built in-house, imported from a share link or bought from a third party).</li>
              <li>A new sub-account used only for testing.</li>
              <li>Internal test phone numbers and email inboxes that belong to your team.</li>
              <li>Test credentials or test modes for any connected apps, and a test payment method if payments are part of the build.</li>
              <li>A copy of the QA checklist later in this article, in a spreadsheet or document your team can fill in.</li>
            </ul>
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-6">
              <p className="text-sm text-[#1A2236]"><strong>The rule in one line:</strong> A snapshot loading successfully does not mean it is ready for a client. Test it in a separate sub-account first.</p>
            </div>

            <h2 id="why-load-fail" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Why a GoHighLevel snapshot can load successfully and still fail for a client
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A GoHighLevel snapshot is a reusable copy of a sub-account&rsquo;s configuration: its workflows, funnels, forms, pipelines, calendars, templates and similar assets. It is a template for how an account is built, not a copy of the account&rsquo;s data. That distinction explains most snapshot problems: the build arrives, but the connections, content and records that make it work for a specific business do not.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">What a GoHighLevel snapshot copies and what it leaves behind</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              HighLevel&rsquo;s Snapshots Overview (last modified 9 October 2026) lists what a snapshot can include and what does not transfer. HighLevel also notes that the available items &ldquo;may vary based on the assets present in the source account&rdquo;, so treat the table as a guide and check your own load.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">A snapshot can copy (configuration)</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Does not transfer (must be added or rebuilt)</th>
                  </tr>
                </thead>
                <tbody>
                  {copiesTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#5C6880] align-top">{row.copy}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.not}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              HighLevel also says some copied assets &ldquo;may require connected integrations, approvals, or post-load configuration before they can be used&rdquo;. In practice, that sentence is the reason this guide exists.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A snapshot is also not a sub-account transfer. A snapshot copies configuration into another sub-account. If you need to move a whole account, with its contacts and history, to a different agency, that is a different process, covered in our guide to{' '}
              <Link href="/blog/how-to-transfer-ghl-sub-account" className="text-[#0E9BF0] hover:underline">transferring a GoHighLevel sub-account</Link>.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Why &ldquo;load complete&rdquo; doesn&rsquo;t mean &ldquo;working&rdquo;</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              There are four documented reasons a snapshot can finish loading and still be incomplete:
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li><strong className="text-[#1A2236]">Missing dependencies are skipped, not flagged as a failure.</strong> Many assets depend on others. A workflow may send an email template, add a tag or book into a calendar. HighLevel&rsquo;s Snapshot Asset Dependencies article (27 October 2026) states that &ldquo;Unresolved dependencies are skipped&rdquo; and that the item &ldquo;is left out without blocking the remaining Snapshot processing&rdquo;. The same article says plainly: &ldquo;A successful load is not a substitute for testing.&rdquo;</li>
              <li><strong className="text-[#1A2236]">Email templates must travel with their workflows.</strong> HighLevel&rsquo;s Snapshot Workflow Email Action article (14 October 2026) says to transfer a linked email template &ldquo;before or together with&rdquo; its workflow, and warns: &ldquo;Transferring a template afterward may not repair the connection.&rdquo;</li>
              <li><strong className="text-[#1A2236]">Funnels and websites arrive as drafts.</strong> According to Create a New Sub-Account Using Snapshot, funnels and websites are copied as drafts and need a custom domain before they can be published.</li>
              <li><strong className="text-[#1A2236]">Connections never come across.</strong> Phone numbers, Stripe, calendar sync, social accounts, Zapier and other integrations must be connected in each new sub-account.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              None of these produces a red error on the load screen. You only find them by testing.
            </p>

            <h2 id="set-up-test" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Set up a clean test sub-account first
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A dedicated test sub-account (sometimes called a staging or QA sub-account) is the safest place to test a GoHighLevel snapshot because there is nothing in it to overwrite and no real customer in it to message by mistake. It is a normal sub-account that you create, use for testing and then keep or remove according to your agency&rsquo;s own policy.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Creating it from the snapshot is part of normal{' '}
              <Link href="/blog/how-to-create-gohighlevel-snapshot" className="text-[#0E9BF0] hover:underline">GoHighLevel sub-account setup</Link>.{' '}
              HighLevel&rsquo;s documented path (19 November 2025) is:
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li>From your agency dashboard, open Account Snapshots in the left-hand menu.</li>
              <li>Click Create New Account (+) beside the snapshot you want to test.</li>
              <li>Complete the sub-account details and click Add Sub-Account. The snapshot is loaded into the new account as part of creation.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Two conditions apply: you need Agency Admin access, and only one snapshot can be selected when creating a sub-account. Menu labels in HighLevel change often, so if your screen looks different, follow the current help article. Name the account so nobody can mistake it for a client, for example &ldquo;[QA] Dental Snapshot v3 &ndash; Dec 2026&rdquo;. Including the snapshot version in the name makes your test records traceable later.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">New sub-account or existing sub-account: which is safer?</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              You can also load a snapshot into a sub-account that already has assets in it. HighLevel supports this, but the risks are very different, and they are the main reason to test in a new account first.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]"></th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Load into a new sub-account</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Load into an existing sub-account</th>
                  </tr>
                </thead>
                <tbody>
                  {newVsExisting.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.row}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.new}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.existing}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="my-6 rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/blog/gohighlevel-load-snapshot-conflict-override-skip.png"
                alt="GoHighLevel Load Snapshot screen showing Override and Skip options for conflicting assets"
                width={1200}
                height={675}
                className="w-full h-auto object-cover"
                sizes="(max-width: 768px) 100vw, 800px"
              />
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Sources: Load Snapshots Into Existing Sub-Account (27 September 2026) and Create a New Sub-Account Using Snapshot. If you must eventually load into an existing account, review the conflict list line by line before you type confirm, and expect to tidy up manually where both the old and new versions of similar assets now sit side by side.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">How do I test a snapshot without affecting a real client account?</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              HighLevel does not offer a built-in sandbox for agency sub-accounts. The Marketplace sandbox accounts HighLevel provides are created for Marketplace developers building and testing apps, not for agencies checking client snapshots. A request for a native sub-account sandbox is open on HighLevel&rsquo;s ideas board, which confirms it is not a current feature.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">So the practical method is a separate test sub-account plus disciplined test data:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Never load into the client&rsquo;s live account first. Test in your own QA sub-account.</li>
              <li>Never import the client&rsquo;s real contacts during QA. Create internal test contacts instead (see the end-to-end section below).</li>
              <li>Use your own phone numbers and inboxes for every test contact, so any SMS, call or email reaches your team.</li>
              <li>Use test or sandbox credentials for connected apps where the provider offers them, and a test product or test mode for payments.</li>
              <li>Keep bulk or scheduled sending workflows in draft until you test them individually with a test contact.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A test sub-account separates your test from the client&rsquo;s data, but it is not sealed off from the outside world. Emails, texts, calls, webhooks and API actions sent from it are real. If a workflow posts to a connected Google Sheet, CRM or Slack channel, that record is created for real. Plan every test with that in mind.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Load the snapshot and check the load history for errors</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              If you received the snapshot from someone else, import it first. HighLevel&rsquo;s How to Import Snapshots article (12 September 2026) explains that you open the share link while signed in to your agency and click Import Now. The imported snapshot appears greyed out while it is still processing, so wait until it is active before you load it. Importing does not place anything inside a client account by itself. You still have to load it.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">When you load the snapshot, two settings deserve attention:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Auto include dependent assets.</strong> In the Assets step, this option selects the assets that your chosen workflows and email templates depend on. Use View dependencies to review them. HighLevel says automatic dependency detection initially covers workflows and email templates, so other dependencies still need a manual check.</li>
              <li><strong className="text-[#1A2236]">Conflict decisions.</strong> In a new test sub-account you should see no conflicts. If you do, stop and check that you chose the right account.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              After the load, open Load History (HighLevel&rsquo;s Snapshot Load Retry article, 20 February 2026, gives the path as Snapshots &rarr; Load History). Each load shows a status of In Progress, Successful or Failed. If assets failed, you can use Retry All Failed or Retry Selected, with two limits:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Loads older than 48 hours can&rsquo;t be retried. Create a new load instead.</li>
              <li>If the snapshot was refreshed after the original load, start a new load so the current version is applied.</li>
            </ul>
            <div className="my-6 rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/blog/gohighlevel-snapshot-load-history-retry.png"
                alt="GoHighLevel snapshot Load History showing load status and Retry Failed options"
                width={1200}
                height={675}
                className="w-full h-auto object-cover"
                sizes="(max-width: 768px) 100vw, 800px"
              />
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Record the load date, the snapshot version and the final status in your QA record before you move on.
            </p>

            <h2 id="fill-in" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Fill in what the snapshot can&rsquo;t carry before you test
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Most &ldquo;the snapshot is broken&rdquo; reports are really &ldquo;the snapshot was never finished in this account&rdquo;. Before testing anything, complete the account-specific setup in the order that blocks testing:
            </p>
            <ol className="space-y-2 mb-6 text-sm text-[#5C6880] list-decimal list-inside">
              {preTestSetup.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Some of these, such as A2P approval, can take time outside your control. You can still test everything else, but record the item as blocked rather than passed.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Which custom values, tags or forms are missing after the import?</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Compare the test sub-account against the source sub-account asset by asset. Open the same list in both accounts side by side:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Custom values:</strong> Settings &rarr; Custom Values. Compare names and keys, then compare the content of each value.</li>
              <li><strong className="text-[#1A2236]">Custom fields:</strong> check that each field exists, on the right object (contact or opportunity), with the right type and options.</li>
              <li><strong className="text-[#1A2236]">Tags:</strong> check that every tag used in workflow triggers, filters and conditions exists with exactly the same spelling.</li>
              <li><strong className="text-[#1A2236]">Forms and surveys:</strong> check that each one exists and maps to the right fields.</li>
              <li><strong className="text-[#1A2236]">Pipelines and stages:</strong> check names and order.</li>
              <li><strong className="text-[#1A2236]">Email and SMS templates:</strong> check that each template referenced in a workflow exists.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">A note on custom values.</strong> HighLevel&rsquo;s Snapshots Overview lists custom values among the assets a snapshot can copy, but it does not say whether the content of each value comes across as well as its name and key. A long-standing request on HighLevel&rsquo;s ideas board (around 79 votes) asks for snapshots to carry custom value content, which suggests that users have found only the name and key arrive. Treat this as user-reported, not official, and check it in your own test account: open each custom value and confirm its content. Fill in anything empty before testing, because an empty custom value usually shows up as a blank or a broken sentence in an email, text or page.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">A note on trigger links.</strong> Trigger links are listed as a copyable asset, but HighLevel users have reported cases where trigger links inside workflows did not sync as expected after a snapshot was deployed. Behaviour may have changed since those reports, so do not assume either way. Click every trigger link in your tests and confirm that the click is recorded and the linked workflow runs.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If an asset is missing entirely, it was probably not selected in the snapshot, was skipped as an unresolved dependency or was protected by another creator. The &ldquo;What to do when a test fails&rdquo; section explains how to tell which.
            </p>

            <h2 id="what-to-test" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What to test after loading a GoHighLevel snapshot: area-by-area checklist
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Test each area on its own first, then test complete journeys. For every area below, you will find what to check, how to test it and what counts as a pass. The full copyable snapshot testing checklist follows at the end of this section.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Funnels, websites, forms and surveys</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What to check:</strong> pages are published on the right domain, every button and link works, forms and surveys create or update the contact correctly, and compliance text is present.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">How to test it:</strong> open every page on desktop and mobile. Click every button, link and calendar embed. Submit each form and survey with a test contact. Then open the contact record and compare it with what you entered.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">Pass:</strong> each page loads on the intended domain with no template or placeholder text; each submission creates or updates the right contact, with the correct field values and tags; thank-you pages and redirects work; tracking codes fire where you can check them; forms that collect phone numbers include the consent wording your SMS programme needs (see these{' '}
              <Link href="/blog/a2p-opt-in-language-templates" className="text-[#0E9BF0] hover:underline">A2P opt-in language templates</Link>).
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Pipelines, custom fields, tags and custom values</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What to check:</strong> the structure your workflows rely on exists and matches exactly.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">How to test it:</strong> compare stages, fields and tags against the source account. Create a test opportunity and move it through each stage. Send yourself one email and one text that use custom values.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">Pass:</strong> stages are in the correct order; opportunity fields sit on the opportunity, not the contact; tag names used by workflows match exactly; no message or page shows an empty value, raw {'{{ }}'} merge code or leftover template wording.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">How can I check whether all snapshot workflows are working?</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What to check:</strong> every workflow that should be live has the right trigger, filters, actions, waits, branches and end conditions, and it runs as designed.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">How to test it:</strong></p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li>List every workflow in the account and mark each one &ldquo;live at launch&rdquo;, &ldquo;stays in draft&rdquo; or &ldquo;delete&rdquo;.</li>
              <li>Open each live-at-launch workflow and check the trigger and its filters, each action, every wait step, each If/Else branch and any goal or exit condition.</li>
              <li>Check that email actions still point to their templates, and that tags, calendars, pipelines and users referenced in actions exist in this account.</li>
              <li>Trigger the workflow for real with a test contact (for example, by submitting the form that starts it), or use HighLevel&rsquo;s Test Workflow feature, described later.</li>
              <li>Open the workflow&rsquo;s execution history and read the result of each step.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">Pass:</strong> every live-at-launch workflow starts from its intended trigger, every step shows the expected result in the execution history, branches send each test contact down the correct path, and nothing runs twice. If a workflow contains long waits, test the logic around the wait and record that the full timing was not tested end to end.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Calendars, booking flows and notifications</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What to check:</strong> availability, time zone, assigned users, round-robin distribution, buffers, minimum notice, and every confirmation, reminder, cancellation and reschedule message.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">How to test it:</strong> book test appointments through the actual booking widget or funnel page, not from inside the CRM. Book at the edge of availability, try to double-book the same slot, then cancel and reschedule using the links in the confirmation message. If the calendar syncs with Google or Outlook, reconnect it and check that busy times block availability. Our{' '}
              <Link href="/blog/gohighlevel-calendar-booking" className="text-[#0E9BF0] hover:underline">GoHighLevel calendar setup</Link>{' '}
              guide covers the settings themselves.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">Pass:</strong> slots match the intended hours in the client&rsquo;s time zone; bookings go to the correct user; a booked slot cannot be booked twice; confirmation and reminder messages arrive at the expected times with correct details; cancel and reschedule links work and trigger the expected workflow.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Email and SMS sending</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What to check:</strong> messages send from the right sender, display correctly and arrive.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">How to test it:</strong> send test emails to internal inboxes at several providers (for example Gmail and Outlook). Check the sender name and domain, subject, merge fields, links, images and unsubscribe link. Send test SMS to team phones on more than one carrier if you can. Reply STOP from a test phone to confirm opt-out handling, and reply to a message to confirm it lands in Conversations.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">Pass:</strong> emails arrive from the client&rsquo;s verified sending domain with working links and unsubscribe; SMS arrive from the correct number; replies appear in Conversations; STOP marks the contact as opted out. If SMS to US numbers depends on A2P approval that is still pending, record SMS as &ldquo;blocked&rdquo; rather than &ldquo;pass&rdquo;. If emails land in spam or the domain fails verification, see our guides on{' '}
              <Link href="/blog/gohighlevel-email-deliverability" className="text-[#0E9BF0] hover:underline">GoHighLevel email deliverability</Link>{' '}
              and{' '}
              <Link href="/blog/gohighlevel-email-domain-verification-failed" className="text-[#0E9BF0] hover:underline">what to do when domain verification fails</Link>.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Integrations and connected accounts</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What to check:</strong> every integration the snapshot relies on is connected in this sub-account, to the right account, and works.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">How to test it:</strong> reconnect each integration with test credentials where possible. For workflow steps that use external apps, HighLevel&rsquo;s Test Action for Integrations feature (29 May 2026) runs the action &ldquo;against the connected app as a real API call&rdquo;. Its confirmation message warns that the test &ldquo;may create or modify data in the connected app&rdquo;, and a test cannot run with a disconnected account. For webhooks, send a test payload and check that the receiving system accepts it. For payments, run a test product or test-mode transaction rather than a live charge.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">Pass:</strong> every integration shows connected to the intended account (not the builder&rsquo;s personal account); each integration step completes and the record appears in the other app; test records created in external apps are listed so they can be deleted.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">AI agents: Conversation AI, Voice AI and Agent Studio</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What to check:</strong> AI agents loaded with their supporting assets and behave correctly in this account.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">How to test it:</strong> Voice AI agents lose their assigned phone numbers in a snapshot, so assign a number first. For Agent Studio agents, HighLevel&rsquo;s guide to cloning agents with snapshots (26 June 2026) says the knowledge base must be selected when the snapshot is created, otherwise &ldquo;the agent may load without its reference material&rdquo;, and that for API steps &ldquo;account-specific tokens may need updating&rdquo;. Then run scripted test conversations: common questions, a question the agent should not answer, a booking request and a request to speak to a person. Our{' '}
              <Link href="/blog/gohighlevel-ai-employee" className="text-[#0E9BF0] hover:underline">GoHighLevel AI Employee</Link>{' '}
              guide explains the agent types.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">Pass:</strong> each agent answers from the client&rsquo;s information (not the source account&rsquo;s), books into the correct calendar, hands off to a human when it should and does not invent prices or policies.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Users, permissions and account settings</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What to check:</strong> the right people can see and do the right things.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">How to test it:</strong> log in as (or impersonate) each role, such as admin, sales user and front desk. Check what each can see in contacts, conversations, opportunities and settings. Check notification settings, business hours, call routing and{' '}
              <Link href="/blog/gohighlevel-missed-call-text-back" className="text-[#0E9BF0] hover:underline">missed-call text-back</Link>{' '}
              if it is used.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">Pass:</strong> each role sees only what it should; internal notifications reach the intended people; calls route correctly in and out of business hours.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Copyable snapshot testing checklist</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Copy this table into a spreadsheet, add one row per asset where you need more detail, and fill in the last three columns as you test. Status should be Pass, Fail, Blocked or Not applicable.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Area</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What to check</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Pass criterion</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Evidence or result</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Owner</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {checklistRows.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.area}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.what}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.pass}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.evidence}</td>
                      <td className="p-3 text-[#5C6880] align-top"></td>
                      <td className="p-3 text-[#5C6880] align-top"></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="end-to-end" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Run end-to-end tests with safe test data
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Area-by-area tests prove that each part works on its own. Your client, however, experiences journeys: a lead fills in a form, gets a text, books a call, receives reminders and becomes an opportunity. Bugs often hide in the hand-offs between areas, such as a form that applies a tag with slightly different spelling from the one the next workflow listens for.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Build test contacts and scenarios</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Create a small set of internal test contacts, one per scenario, using your team&rsquo;s real phones and inboxes. Email aliases such as name+newlead@yourdomain.com let one inbox receive many test contacts. Tag every one of them with a clear label such as qa-test so they are easy to find and remove later.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">Typical scenarios:</p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              {testScenarios.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Example journey: form submission to booked appointment</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Here is a worked example for a typical lead-to-appointment snapshot. Write down the expected result for each step before you test, then record what actually happened. Any step where the two differ is a failure, even if the journey eventually finishes.
            </p>
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-4">
              <p className="text-sm text-[#1A2236]">
                <strong>Flow:</strong> Form submission &rarr; Contact created &rarr; Tags and fields applied &rarr; SMS and email sent &rarr; Appointment booked &rarr; Reminders sent &rarr; Pipeline stage updated &rarr; Internal notification received.
              </p>
            </div>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Step</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Expected result</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Where to check the actual result</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Actual result</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Pass/Fail</th>
                  </tr>
                </thead>
                <tbody>
                  {journeySteps.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.step}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.expected}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.where}</td>
                      <td className="p-3 text-[#5C6880] align-top"></td>
                      <td className="p-3 text-[#5C6880] align-top"></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="my-6 rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/blog/snapshot-test-journey-form-to-appointment.png"
                alt="Flow diagram of a GoHighLevel snapshot test journey from form submission to booked appointment and internal notification"
                width={1200}
                height={675}
                className="w-full h-auto object-cover"
                sizes="(max-width: 768px) 100vw, 800px"
              />
            </div>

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
              Test it once, properly, before every client sees it
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A GoHighLevel snapshot saves hours of building, but only if it works when the first real lead arrives. Load it into a clean test sub-account, fill in what the snapshot cannot carry, test each area and full journeys with safe test data, fix problems at their source, and sign off against clear criteria. Then repeat that routine for every new snapshot version before you push it to clients.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If you want help reviewing a snapshot or fixing what testing uncovers,{' '}
              <Link href="/services/hire-gohighlevel-experts" className="text-[#0E9BF0] hover:underline">GHL Scale Up&rsquo;s GoHighLevel experts</Link>{' '}
              can take a look.
            </p>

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
                <strong className="text-white">Still have questions about testing a GoHighLevel snapshot?</strong>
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
                <Link href="/blog/how-to-create-gohighlevel-snapshot" className="text-sm text-[#0E9BF0] hover:underline">How to Create a GoHighLevel Snapshot &rarr;</Link>
                <Link href="/blog/how-to-transfer-ghl-sub-account" className="text-sm text-[#0E9BF0] hover:underline">How to Transfer a GHL Sub-Account &rarr;</Link>
                <Link href="/blog/gohighlevel-workflow-not-triggering" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Workflow Not Triggering &rarr;</Link>
                <Link href="/blog/gohighlevel-email-deliverability" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Email Deliverability &rarr;</Link>
                <Link href="/blog/a2p-registration-for-agencies" className="text-sm text-[#0E9BF0] hover:underline">A2P Registration for Agencies &rarr;</Link>
                <Link href="/blog/gohighlevel-calendar-booking" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Calendar Setup &rarr;</Link>
                <Link href="/blog/gohighlevel-ai-employee" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel AI Employee &rarr;</Link>
                <Link href="/blog/gohighlevel-saas-mode-setup" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel SaaS Mode Setup &rarr;</Link>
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
                GoHighLevel product details in this article were checked against HighLevel&rsquo;s help centre on 2 December 2026. HighLevel updates its features and documentation often, so check the linked articles for the latest details. This article is general information, not legal advice.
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