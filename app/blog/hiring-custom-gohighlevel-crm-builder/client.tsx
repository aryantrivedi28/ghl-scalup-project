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
    q: 'How long does it take to build a custom GoHighLevel CRM?',
    a: "It depends on scope. A build with one pipeline, a booking calendar and a handful of follow-up workflows takes far less time than one with several pipelines, integrations and a data migration. Ask for a timeline broken into phases (discovery, build, testing, training and launch) and allow for your own team's time to answer questions and review the work. A2P 10DLC approval can also affect when SMS goes live.",
  },
  {
    q: "Should my CRM be built in my account or the builder's agency account?",
    a: "Ideally, in an account or sub-account your business owns and pays for. If it must sit under the builder's agency account, get a written agreement covering how and when it will be transferred to you and what happens if the relationship ends.",
  },
  {
    q: 'Is a GoHighLevel snapshot the same as a custom CRM?',
    a: 'No. A snapshot copies configuration such as pipelines, workflows and templates, but not your contacts or customer history. It can be a useful starting point, but it still needs to be adapted to your process before it becomes a properly built CRM.',
  },
  {
    q: 'Do I need a HighLevel-certified admin?',
    a: "Not necessarily. Certification shows that someone has studied and been tested on the platform, which is a helpful signal. It doesn't show that they understand your type of business, so check their discovery process and past work as well.",
  },
  {
    q: 'What should I receive when the build is finished?',
    a: 'Admin access for your team, an architecture summary, a list of workflows, SOPs, recorded walkthroughs, an integration list with account owners, a test log, a list of known issues and written support terms. The handover checklist above lists each item.',
  },
  {
    q: 'Should I get a GoHighLevel CRM audit before hiring someone to rebuild?',
    a: 'If you already have a GoHighLevel account, yes. An audit shows what is working, what is broken and what can be kept, so you only pay to rebuild what genuinely needs it.',
  },
  {
    q: 'How much does it cost to hire someone to build a GoHighLevel CRM?',
    a: 'Cost depends on the number of processes, workflows and integrations, whether data migration is needed and whether custom development is involved. Ask for a proposal that lists deliverables and keeps platform costs separate. The proposal section above explains what to compare, and our pricing guide linked there covers common pricing models.',
  },
];

export default function HiringCustomGHLCRMBuilderClient() {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = [
      'six-signals',
      'standard-vs-custom',
      'snapshot',
      'custom-development',
      'properly-built',
      'contact-fields',
      'pipelines',
      'workflows',
      'calendars',
      'sms-email',
      'integrations',
      'reporting',
      'migration',
      'evaluate',
      'certification',
      'questions',
      'ownership',
      'handover',
      'proposal',
      'red-flags',
      'half-built',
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
    { id: 'six-signals', title: 'The short answer: six things that separate a good GoHighLevel CRM builder' },
    { id: 'standard-vs-custom', title: 'Do you need a custom GoHighLevel CRM or a standard setup?' },
    { id: 'snapshot', title: 'What a snapshot can and can\u2019t do for your build' },
    { id: 'custom-development', title: 'When custom development is genuinely needed' },
    { id: 'properly-built', title: 'What does a properly built GoHighLevel CRM look like for a service business?' },
    { id: 'contact-fields', title: 'Contact records, custom fields and tags' },
    { id: 'pipelines', title: 'Pipelines and stages that match how you sell' },
    { id: 'workflows', title: 'Follow-up workflows and automation' },
    { id: 'calendars', title: 'Calendars and appointment booking' },
    { id: 'sms-email', title: 'Phone, SMS and email setup (including A2P 10DLC)' },
    { id: 'integrations', title: 'Integrations with the tools you already use' },
    { id: 'reporting', title: 'Reporting you will actually use' },
    { id: 'migration', title: 'Data migration from your old CRM (if needed)' },
    { id: 'evaluate', title: 'How to evaluate a GoHighLevel CRM builder before you hire' },
    { id: 'certification', title: 'Does HighLevel certification matter?' },
    { id: 'questions', title: 'Questions to ask before you sign' },
    { id: 'ownership', title: 'Ownership, access and handover: what you should insist on' },
    { id: 'handover', title: 'Handover checklist' },
    { id: 'proposal', title: 'Scope, timeline and price: what a good proposal includes' },
    { id: 'red-flags', title: 'Red flags when hiring someone to build your GoHighLevel CRM' },
    { id: 'half-built', title: 'Already have a half-built or messy GoHighLevel CRM?' },
    { id: 'faq', title: 'Frequently asked questions' },
  ];

  const sixSignals = [
    {
      lead: 'Discovery comes first.',
      body: ' They learn how enquiries arrive, how you qualify, book, deliver and follow up before they quote or build.',
    },
    {
      lead: 'They can explain the architecture.',
      body: ' They can tell you, in plain language, which custom fields, pipelines, workflows and calendars they will create and why.',
    },
    {
      lead: 'They understand service businesses.',
      body: ' They know that booked appointments, show rates, completed jobs and reviews matter as much as closed deals.',
    },
    {
      lead: 'They test with a plan.',
      body: ' They test with test contacts and written scenarios before real customers ever receive a message.',
    },
    {
      lead: 'They document and train.',
      body: ' You receive a written handover package, recordings and training, not just a login.',
    },
    {
      lead: 'You own the account, and the scope is in writing.',
      body: ' The build lives in an account you control, the builder works through their own user login, and the proposal lists deliverables, exclusions and support terms.',
    },
  ];

  const standardVsCustom = [
    {
      level: '1. Standard configuration.',
      body:
        ' The builder sets up native HighLevel features, such as custom fields, pipelines, calendars, forms, conversations and workflows, to fit your business. This is where most of the value lies, and it is genuinely tailored work when it is based on your process.',
    },
    {
      level: '2. A snapshot or template, then adjusted.',
      body:
        ' The builder installs a pre-built package of assets (pipelines, workflows, funnels and so on) and edits it for you. This can save time, but only if the template is close to how you operate.',
    },
    {
      level: '3. Custom development.',
      body:
        " The builder goes beyond native features, using HighLevel's API, webhooks, custom objects, marketplace apps or external services to handle data or logic the platform cannot handle out of the box.",
    },
  ];

  const levelsTable = [
    {
      need: 'Lead capture and fast follow-up',
      standard: 'Yes: forms, conversations, workflows',
      custom: 'Leads arrive from a source with no native connector',
      ask: 'Where will every lead source enter the CRM, and how is the source recorded?',
    },
    {
      need: 'Online booking and reminders',
      standard: 'Yes: calendars, confirmations and reminder workflows',
      custom: 'You must sync with external scheduling or dispatch software',
      ask: 'Which calendar type will you use, and why?',
    },
    {
      need: 'Tracking jobs, visits, properties or cases separately from contacts',
      standard: 'Sometimes: pipelines and custom fields may be enough',
      custom: 'Data with its own records and relationships may need custom objects',
      ask: 'Can this be done with fields and pipelines, or does it need custom objects? What are the trade-offs?',
    },
    {
      need: 'Syncing with accounting, field-service or practice-management software',
      standard: 'Sometimes: native integrations or Zapier/Make',
      custom: 'Two-way sync or complex rules may need API or webhook work',
      ask: 'Is this native, a third-party connector or custom code? Who maintains it?',
    },
    {
      need: 'Multiple locations or brands',
      standard: 'Yes: separate sub-accounts or shared structure, depending on the case',
      custom: 'Consolidated reporting across locations may need extra work',
      ask: "How will each location's data and users be separated?",
    },
    {
      need: 'Moving data from an existing CRM',
      standard: 'Partly: CSV import of contacts and opportunities',
      custom: 'Large or complex histories may need scripted migration',
      ask: "What data moves, what doesn't, and how will you check it?",
    },
  ];

  const customSignals = [
    {
      lead: "Data that doesn't fit contacts and opportunities.",
      body:
        " A property manager tracking units, or a clinic tracking treatment plans, may need records with their own fields and relationships. HighLevel's custom objects exist for this. According to HighLevel's custom objects update, all plans can now create up to 10 custom objects per sub-account, with up to 1,000,000 records per object. HighLevel's custom objects guide also lists areas that do not yet support custom-object data, including calendars and scheduling, payments and invoicing, bulk email and SMS, and funnels and websites. If your booking or billing depends on that data, a builder needs to plan around these limits.",
    },
    {
      lead: 'Two-way sync with other software.',
      body:
        " When records must stay consistent between GoHighLevel and another system, the work often involves HighLevel's API and webhooks or a dedicated connector, plus error handling for when a sync fails.",
    },
    {
      lead: "Logic that native workflows can't express.",
      body: ' Complex calculations, external look-ups or multi-system routing may need an external service.',
    },
  ];

  const journeyTable = [
    {
      type: 'Home services (for example plumbing or HVAC)',
      journey:
        'New enquiry → Contacted → Quote sent → Job booked → Job completed → Review requested',
      automations:
        'Instant reply to new enquiries, missed-call text back, quote follow-up, appointment reminders, review request after completion',
      numbers: 'Leads by source, quotes sent, jobs booked, jobs won, reviews received',
    },
    {
      type: 'Coaching or consulting',
      journey:
        'New enquiry → Discovery call booked → Call held → Proposal sent → Client → Renewal due',
      automations:
        'Booking confirmation and reminders, no-show recovery, proposal follow-up, onboarding sequence, renewal reminder',
      numbers: 'Calls booked, show rate, proposals sent, clients won, renewals',
    },
    {
      type: 'Legal or professional services',
      journey:
        'New enquiry → Intake completed → Consultation booked → Engaged → Matter closed',
      automations:
        'Intake form routing, conflict-check task, consultation reminders, document-request follow-up',
      numbers: 'Enquiries by practice area, consultations booked, engagement rate',
    },
  ];

  const workflowItems = [
    'Fast first response to new enquiries.',
    "Missed-call text back, so a call you can't answer still gets a reply.",
    'Appointment confirmations and reminders.',
    'No-show recovery and rebooking.',
    'Quote or proposal follow-up that stops when the customer replies or books.',
    'Review requests after the work is complete.',
  ];

  const integrationItems = [
    'Native, built into HighLevel;',
    'Through a third-party connector such as Zapier or Make, which has its own account and costs; or',
    'Custom, using the API or webhooks.',
  ];

  const evaluationChecks = [
    {
      lead: 'Ask for a recorded walkthrough of a past build',
      body:
        ', with client data hidden. Listen for whether they explain why things are built the way they are.',
    },
    {
      lead: 'Ask for a sample scope document or proposal',
      body: ' from a similar project, with client details removed.',
    },
    {
      lead: 'After a short discovery call, ask how they would structure your pipeline.',
      body:
        ' A capable GoHighLevel implementation partner can sketch a sensible first draft and tell you what they still need to learn.',
    },
  ];

  const scorecard = [
    {
      criterion: 'Discovery process',
      q: 'What happens before you quote or build?',
      good:
        'A defined discovery step with questions about your sales, booking and delivery process',
      warn: "We'll send a quote once you tell us the features you want",
    },
    {
      criterion: 'Service-business experience',
      q: 'What similar businesses have you built for, and what was different about them?',
      good: 'Specific examples of service workflows, such as booking, no-shows and reviews',
      warn: 'Only generic marketing-agency or funnel examples',
    },
    {
      criterion: 'Explaining the architecture',
      q: 'How would you structure our fields, pipeline and workflows?',
      good: 'Clear reasoning in plain language',
      warn: 'Jargon, or "we\'ll use our standard setup" with no explanation',
    },
    {
      criterion: 'Testing approach',
      q: 'How do you test without messaging real customers?',
      good: 'Test contacts, written scenarios and a sign-off step',
      warn: 'No defined test plan, or testing by messaging real customers',
    },
    {
      criterion: 'Documentation and training',
      q: 'What will we receive at handover?',
      good: 'A written list of documents, recordings and training sessions',
      warn: '"You can always message us"',
    },
    {
      criterion: 'Who does the work',
      q: 'Who will actually build our CRM?',
      good: 'Named people and roles, with any subcontracting disclosed',
      warn: "Vague answers, or a salesperson who can't answer technical questions",
    },
    {
      criterion: 'Communication and change control',
      q: 'How do you handle changes to the scope?',
      good: 'Regular updates and a written change-request process',
      warn: '"We\'ll sort it out as we go"',
    },
  ];

  const preSign = [
    {
      stage: 'Discovery',
      q: 'What information and access will you need from us, and who on our team must be involved?',
      why: 'Builds fail when the people who know the process are not consulted',
    },
    {
      stage: 'Discovery',
      q: 'Will you document our current process before building?',
      why: 'Gives you something to check the build against',
    },
    {
      stage: 'Build',
      q: 'Which parts are standard configuration, and which are custom development?',
      why: 'Tells you what you are paying for and what needs maintenance',
    },
    {
      stage: 'Build',
      q: 'Will you use a snapshot or template? If so, what will you change?',
      why: 'Separates a tailored build from a template install',
    },
    {
      stage: 'Testing',
      q: 'How do you test workflows without messaging real customers?',
      why: 'Testing in HighLevel can trigger real messages',
    },
    {
      stage: 'Testing',
      q: 'Will we review and sign off each part before launch?',
      why: 'Gives you a clear acceptance point',
    },
    {
      stage: 'Handover',
      q: 'Exactly which documents, recordings and training sessions do we receive?',
      why: 'Prevents dependence on the builder for basic changes',
    },
    {
      stage: 'Ownership',
      q: 'In whose account or sub-account will the CRM be built?',
      why: 'Determines who controls your data and configuration',
    },
    {
      stage: 'Ownership',
      q: 'What access level do you need, and when will it be removed or reduced?',
      why: 'Limits risk after the project ends',
    },
    {
      stage: 'Support',
      q: 'What is covered after launch, for how long, and how are changes priced?',
      why: 'Avoids surprises when you need adjustments',
    },
  ];

  const handoverChecklist = [
    'Confirmation that you own the account or sub-account and billing, or a signed transfer agreement',
    'Admin access for your own team, with builder access reduced or removed after handover',
    'An architecture summary: custom fields, tags, pipelines and stages, calendars and forms',
    'A list of every workflow with its trigger, main actions and exit conditions',
    'Standard operating procedures (SOPs) for everyday tasks your team performs',
    'Recorded walkthroughs of the main parts of the system',
    'A list of integrations, how each connects, and whose account owns each login',
    'A test log showing what was tested and the result',
    'A list of known issues or items deliberately left out of scope',
    'Written post-launch support terms',
  ];

  const proposalItems = [
    'Deliverables with counts, such as the number of pipelines, workflows, calendars, forms and integrations.',
    'What is excluded.',
    'Acceptance criteria: how you will both agree each part is finished.',
    'A timeline broken into phases, such as discovery, build, testing, training and launch.',
    'Who will do the work.',
    'The post-launch support window and what it covers.',
    'How change requests are handled and priced.',
    'Platform and usage costs listed separately from the build fee, so you know what you will pay HighLevel and other providers directly.',
  ];

  const proposalCompare = [
    { item: 'Discovery', look: 'A defined step before building, with a written output' },
    { item: 'Deliverables (with counts)', look: 'Specific numbers, not "full setup"' },
    { item: 'Standard vs custom work', look: 'Clear labelling of anything that needs ongoing maintenance' },
    { item: 'Snapshot or template use', look: 'Disclosed, with planned changes described' },
    { item: 'Testing and sign-off', look: 'Test contacts, scenarios and an acceptance step' },
    { item: 'Documentation and training', look: 'A named list of handover items' },
    { item: 'Account ownership', look: 'Built in your account, or a written transfer plan' },
    { item: 'Timeline by phase', look: "Realistic phases, including your team's time" },
    { item: 'Post-launch support', look: 'Defined period and scope' },
    { item: 'Change requests', look: 'A written process and pricing method' },
    { item: 'Platform costs', look: 'Listed separately from the build fee' },
  ];

  const redFlags = [
    'Quotes a fixed price for a "custom" GHL CRM setup without asking how your business works.',
    'Delivers a "custom" build that is a snapshot with your logo and colours.',
    "Can't explain how a workflow decides what to send and when to stop.",
    'Asks for your password instead of a user login.',
    'Builds in their own agency account with no written plan for transferring it to you.',
    'Has no testing plan, or tests by sending messages to real customers.',
    'Offers no documentation or recordings at handover.',
    'Promises "unlimited revisions" with no defined scope.',
    'Promises revenue or conversion outcomes instead of describing deliverables.',
  ];

  const ProjectHelpCard = () => (
    <div className="bg-[#0B1628] rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#2A3F5F]">
      <div className="text-xl font-bold text-white mb-2 flex justify-center">Project Help</div>
      <p className="text-[15px] text-white/60 leading-relaxed mb-4">Get quick guidance for your CRM build.</p>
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
          <span className="text-[#1A2236] font-medium">Hiring a Custom GoHighLevel CRM Builder</span>
        </div>
      </nav>

      <section className="bg-[#0B1628] py-12 md:py-[72px] px-4 md:px-6 relative overflow-hidden">
        <div className="absolute -top-[120px] -right-[120px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(14,155,240,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute -bottom-[80px] -left-[80px] w-[360px] h-[360px] bg-[radial-gradient(circle,rgba(37,201,125,0.08)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">Hire Guide</span>
            <span className="bg-[rgba(37,201,125,0.15)] text-[#25C97D] text-[11px] font-semibold px-2.5 py-1 rounded-full">GoHighLevel</span>
            <span className="bg-[rgba(248,208,0,0.15)] text-[#F8D000] text-[11px] font-semibold px-2.5 py-1 rounded-full">CRM</span>
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">2026</span>
          </div>

          <h1 className="text-[clamp(28px,6vw,46px)] font-extrabold leading-[1.2] md:leading-[1.15] text-white mb-4 md:mb-5 tracking-[-0.02em]">
            What to Look for When Hiring Someone to Build a Custom GoHighLevel CRM for Your Service Business
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
              <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-sm font-medium text-white">GHL Scale Up Team</div>
              <div className="text-xs text-white/50">GoHighLevel Specialists · Product details checked against HighLevel documentation, December 2026</div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 md:p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-[#F8D000]" />
              <span className="text-xs font-bold uppercase tracking-wider text-white/60">Short Answer</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Look for a builder who starts by mapping your sales and service process, can explain the CRM&rsquo;s structure in plain English, tests everything before launch, documents and trains your team, and builds in an account you own, with the scope agreed in writing. Those habits matter more than a long feature list.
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
              href="#six-signals"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20"
            >
              Read the Six Signals
              <ChevronDown className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-10 md:py-10">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8 md:gap-12 items-start">

          <aside className="hidden lg:block lg:sticky lg:top-20 h-fit transition-all duration-300 ease-out order-1">
            <div className="mb-6">
              <ProjectHelpCard />
            </div>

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

            <div className="bg-[#0B1628] rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-300 mt-4">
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
                5+ years GHL experience · 200+ systems built globally. We implement GoHighLevel for agencies and service businesses.
              </p>
              <Link href="https://www.ghlscaleup.com" className="text-[#0E9BF0] text-xs hover:underline">ghlscaleup.com</Link>
            </div>

            <div className="bg-white border border-[#DDE1E9] rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 mt-4">
              <div className="text-xs font-semibold text-[#5C6880] mb-3 uppercase tracking-wide">Share this guide</div>
              <div className="flex gap-2 flex-wrap">
                <a href="https://www.linkedin.com/company/ghl-scale-up" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-semibold bg-[#0A66C2] text-white px-3 py-1.5 rounded-md hover:opacity-85 hover:shadow-md transition-all">
                  <Linkedin className="w-3 h-3" />
                  LinkedIn
                </a>
                <a href="https://x.com/GHLScaleUp" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-semibold bg-black text-white px-3 py-1.5 rounded-md hover:opacity-85 hover:shadow-md transition-all">
                  <Twitter className="w-3 h-3" />
                  X
                </a>
                <button
                  onClick={() => navigator.clipboard.writeText(window.location.href)}
                  className="flex items-center gap-1.5 text-xs font-semibold bg-[#F0F2F5] text-[#1A2236] px-3 py-1.5 rounded-md hover:bg-[#DDE1E9] transition-colors"
                >
                  <Copy className="w-3 h-3" />
                  Copy link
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

            <div className="lg:hidden mb-8">
              <ProjectHelpCard />
            </div>

            <div className="my-8 md:my-10 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <div className="relative w-full bg-[#F8F9FB]">
                <Image
                  src="/blog/hiring-custom-gohighlevel-crm-builder.png"
                  alt="Checklist for evaluating a custom GoHighLevel CRM build for a service business"
                  width={1600}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
              </div>
              <div className="bg-[#F8F9FB] px-4 py-2.5 text-xs text-[#5C6880] border-t border-[#DDE1E9] flex items-center gap-2">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Checklist for evaluating a custom GoHighLevel CRM build for a service business</span>
              </div>
            </div>

            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Finding someone to build a custom GoHighLevel CRM is easy. Finding someone who builds it properly is harder. Plenty of GoHighLevel accounts are technically &ldquo;set up&rdquo; yet still don&rsquo;t match how the business actually wins and serves customers. Leads land with no source recorded, pipeline stages don&rsquo;t reflect real sales steps, and reminder messages go out at the wrong time or not at all.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The short answer: look for a builder who starts by mapping your sales and service process, can explain the CRM&rsquo;s structure in plain English, tests everything before launch, documents and trains your team, and builds in an account you own, with the scope agreed in writing. Those habits matter more than a long feature list.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              This guide is for owners and operations leads of service businesses, such as home services, coaching and consulting, legal, dental and health clinics, and real estate. It explains what a properly built custom GoHighLevel CRM should contain, how to tell standard configuration from genuine custom development, what to ask before signing, and what you should receive and own at handover.
            </p>

            <h2 id="six-signals" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              The short answer: six things that separate a good GoHighLevel CRM builder
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A good GoHighLevel CRM builder is defined less by what they can click together and more by how they plan, prove and hand over the work. Use these six signals as your shortlist test:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {sixSignals.map((item, idx) => (
                <li key={idx}>
                  <strong className="text-[#1A2236]">{item.lead}</strong>
                  {item.body}
                </li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The rest of this article explains each point in detail, so you can check a builder against it.
            </p>

            <h2 id="standard-vs-custom" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Do you need a custom GoHighLevel CRM or a standard setup?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Most service businesses need a solid GoHighLevel CRM setup, meaning standard features configured properly around their process, not custom code. Knowing the difference helps you understand what you are paying for and what skills the builder actually needs.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              &ldquo;Custom&rdquo; can mean three very different kinds of work:
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              {standardVsCustom.map((item, idx) => (
                <li key={idx}>
                  <strong className="text-[#1A2236]">{item.level}</strong>
                  {item.body}
                </li>
              ))}
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A builder who calls everything &ldquo;custom&rdquo; may be doing any of the three. Ask which parts of your build fall into each category. A capable GoHighLevel CRM specialist will answer this clearly, and a good GoHighLevel developer will tell you when you don&rsquo;t need development.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              If you are working with a limited budget, spend it on standard configuration done well (clean data structure, a pipeline that matches your process, reliable follow-up and booking) before paying for custom development. Custom work can be added later once the foundations are proven.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The table below shows how common service-business needs usually map to these levels. It is a general guide; your requirements may differ.
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What you need</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Usually handled by standard configuration?</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">When custom work may be needed</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What to ask the builder</th>
                  </tr>
                </thead>
                <tbody>
                  {levelsTable.map((item, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{item.need}</td>
                      <td className="p-3 text-[#5C6880] align-top">{item.standard}</td>
                      <td className="p-3 text-[#5C6880] align-top">{item.custom}</td>
                      <td className="p-3 text-[#5C6880] align-top">&ldquo;{item.ask}&rdquo;</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* <div className="my-8 rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/blog/gohighlevel-standard-setup-vs-snapshot-vs-custom-development.png"
                alt="Diagram comparing standard GoHighLevel configuration, snapshots and custom development"
                width={1200}
                height={675}
                className="w-full h-auto object-cover"
                sizes="(max-width: 768px) 100vw, 800px"
              />
            </div> */}

            <h2 id="snapshot" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What a snapshot can and can&rsquo;t do for your build
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A snapshot is HighLevel&rsquo;s way of packaging an account&rsquo;s configuration so it can be copied into another account. HighLevel&rsquo;s Snapshots overview describes snapshots as reusable templates that capture selected configuration assets. They copy set-up, not live activity or customer records. According to that page, items that do not transfer include contacts, appointments, conversations and message history, Stripe connections, and integrations and other third-party account connections.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              That has two practical consequences for a buyer:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>A snapshot is not a migration. If you are moving from another CRM, your contacts and history still need a separate, planned import.</li>
              <li>A snapshot is not a tailored build. It is a starting point. If a builder installs a snapshot, adds your logo and calls it a custom CRM, you have bought a template.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Snapshots are not bad. A well-made snapshot can speed up a project, and some builders use their own tested templates as a foundation. What matters is that the builder tells you a snapshot is being used and explains what will be changed to fit your process. If you want to understand how they are made, see our guide on{' '}
              <Link href="/blog/how-to-create-gohighlevel-snapshot" className="text-[#0E9BF0] hover:underline">how GoHighLevel snapshots work</Link>.
            </p>

            <h2 id="custom-development" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              When custom development is genuinely needed
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Custom development is worth paying for when the platform&rsquo;s native features cannot represent your data or your logic. Common signals include:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {customSignals.map((item, idx) => (
                <li key={idx}>
                  <strong className="text-[#1A2236]">{item.lead}</strong>
                  {item.body}
                </li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Custom development brings maintenance responsibilities. Before you agree to it, ask who will maintain the code or connection, where it is hosted, who owns the developer account or API keys, and what happens when HighLevel or the other platform changes its API. A good GoHighLevel API or integration consultant will raise these questions before you do. If your build depends on connecting other platforms, our{' '}
              <Link href="/services/integrations" className="text-[#0E9BF0] hover:underline">GoHighLevel integration services</Link>{' '}
              page explains the kinds of connections we handle.
            </p>

            <h2 id="properly-built" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What does a properly built GoHighLevel CRM look like for a service business?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A properly built GoHighLevel CRM mirrors how your business actually takes an enquiry from first contact to completed work, review and repeat business, and it records the data you need to manage that process. A good CRM for service businesses tracks appointments, completed work and reviews, not just sales. The same principles apply whether you run a coaching or consulting practice, a home-services company or a clinic.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Before any building starts, a good builder should be able to show you a simple map of your customer journey. The example below shows what that might look like for three types of service business. It is illustrative only, not client data, and your stages should reflect your own process.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Business type</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Example customer journey (pipeline stages)</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Key automations to expect</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Numbers worth reporting</th>
                  </tr>
                </thead>
                <tbody>
                  {journeyTable.map((item, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{item.type}</td>
                      <td className="p-3 text-[#5C6880] align-top">{item.journey}</td>
                      <td className="p-3 text-[#5C6880] align-top">{item.automations}</td>
                      <td className="p-3 text-[#5C6880] align-top">{item.numbers}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Each of the components below should be designed, built and explained to you. For each one, this section describes what it is, what &ldquo;good&rdquo; looks like and what to ask.
            </p>

            {/* <div className="my-8 rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/blog/gohighlevel-service-business-crm-pipeline-example.png"
                alt="Example GoHighLevel pipeline stages for a home-services business from enquiry to review request"
                width={1200}
                height={675}
                className="w-full h-auto object-cover"
                sizes="(max-width: 768px) 100vw, 800px"
              />
            </div> */}

            <h2 id="contact-fields" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Contact records, custom fields and tags
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Contact records hold information about each person or business you deal with. <strong className="text-[#1A2236]">Custom fields</strong> store specific values, such as service type, property address or preferred appointment day. <strong className="text-[#1A2236]">Tags</strong> are labels used to group contacts or trigger automations, such as &ldquo;VIP&rdquo; or &ldquo;Newsletter&rdquo;.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Good looks like a data structure planned before building: an agreed list of fields, a small set of meaningful tags, and consistent naming conventions. A common problem in messy accounts is using dozens of tags to store information that belongs in fields, which makes reporting and filtering unreliable.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Two details from HighLevel&rsquo;s documentation are worth knowing. First, custom fields meant for deals or jobs must be created for the Opportunity object. HighLevel&rsquo;s guide to opportunity custom fields notes that a field assigned to the Contact object will not show in pipeline opportunities. Second, the same guide states that deleting an opportunity custom field permanently removes the field and the data stored in it, and that this cannot be undone. A builder should plan the field structure carefully rather than create and delete fields as they go.
            </p>
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-6">
              <p className="text-sm text-[#1A2236] italic">
                Ask: &ldquo;Can you show me the list of fields and tags you plan to create, and explain when each will be used?&rdquo;
              </p>
            </div>

            <h2 id="pipelines" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Pipelines and stages that match how you sell
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A pipeline is a visual sequence of stages that tracks each opportunity, such as a quote or a discovery call, from enquiry to outcome. Good pipelines reflect real steps in your process, not generic labels such as &ldquo;Stage 1&rdquo; or &ldquo;Hot lead&rdquo;. Use one pipeline per genuinely different process. For example, a business that sells one-off jobs and annual maintenance plans may need two.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Stage movement can be automated (for example, moving an opportunity to &ldquo;Job booked&rdquo; when an appointment is scheduled), but only if each stage has a clear definition everyone agrees on. A strong pipeline specialist will ask what must be true for an opportunity to move from one stage to the next. Our guide to{' '}
              <Link href="/blog/ghl-pipeline-management" className="text-[#0E9BF0] hover:underline">setting up pipeline stages in GoHighLevel</Link>{' '}
              explains this in more depth.
            </p>
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-6">
              <p className="text-sm text-[#1A2236] italic">
                Ask: &ldquo;What does each stage mean, and what moves an opportunity into it?&rdquo;
              </p>
            </div>

            <h2 id="workflows" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Follow-up workflows and automation
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Workflows are HighLevel&rsquo;s automation tool. Each workflow starts from a trigger (such as a form submission or a missed call), follows conditions and actions, and should have a clear exit. For service businesses, lead follow-up and appointment booking are usually where automation earns its keep:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {workflowItems.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Good workflow design is not about the number of workflows. It is about clarity: what starts each workflow, which conditions change its path, and what makes a contact leave it. Poorly designed automation sends duplicate messages, keeps messaging customers who have already booked, or fires on the wrong contacts. To understand what is possible, read our overview of{' '}
              <Link href="/blog/gohighlevel-automation" className="text-[#0E9BF0] hover:underline">GoHighLevel automation</Link>. If you want this designed and built for you, our{' '}
              <Link href="/services/workflow-automation" className="text-[#0E9BF0] hover:underline">workflow automation service</Link>{' '}
              covers it.
            </p>
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-4">
              <p className="text-sm text-[#1A2236] italic">
                Ask: &ldquo;For each workflow, what triggers it, what conditions does it check, and when does a contact exit?&rdquo;
              </p>
            </div>

            {/* <div className="my-8 rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/blog/gohighlevel-workflow-trigger-condition-exit-example.png"
                alt="Example GoHighLevel follow-up workflow showing trigger, conditions, actions and exit"
                width={1200}
                height={675}
                className="w-full h-auto object-cover"
                sizes="(max-width: 768px) 100vw, 800px"
              />
            </div> */}

            <h2 id="calendars" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Calendars and appointment booking
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Booking is central for most service businesses. HighLevel supports different calendar types for different situations, for example a calendar for one person, a round-robin calendar that shares bookings across a team, or calendars tied to specific services. A good builder chooses the calendar type based on how you actually allocate appointments, then sets availability, buffer times, booking windows, confirmations and reminders.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <span className="italic">Ask: &ldquo;Who can be booked, for what, and how will the system decide who gets each appointment?&rdquo;</span>{' '}
              Our guide to{' '}
              <Link href="/blog/gohighlevel-calendar-booking" className="text-[#0E9BF0] hover:underline">GoHighLevel calendar booking</Link>{' '}
              covers the set-up options.
            </p>

            <h2 id="sms-email" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Phone, SMS and email setup (including A2P 10DLC)
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              If you plan to send text messages to customers in the United States from a standard local phone number, A2P 10DLC registration matters. HighLevel&rsquo;s A2P 10DLC overview describes it as the carrier registration framework for business text messages sent to US recipients from standard 10-digit local numbers. It requires both a registered Brand (who is sending) and a registered Campaign (what is being sent and why), and US carriers and their partners make the approval decision. Registration asks for exact legal business details, a live website that matches the business, and a description of how customers opt in. A competent builder plans this at the start of the project, because registration needs accurate business details and approval can take time. Leaving it until launch is a common cause of delays. Our{' '}
              <Link href="/blog/a2p-campaign-registration-guide" className="text-[#0E9BF0] hover:underline">A2P 10DLC campaign registration guide</Link>{' '}
              walks through the process.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Email needs similar attention. A builder should set up a dedicated sending domain or subdomain with the DNS records your email provider requires, so messages are authenticated and less likely to be filtered as spam.
            </p>
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-6">
              <p className="text-sm text-[#1A2236] italic">
                Ask: &ldquo;Who will complete A2P registration and email domain set-up, and what information do you need from us?&rdquo;
              </p>
            </div>

            <h2 id="integrations" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Integrations with the tools you already use
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Most service businesses already use other software, such as accounting, payments, field-service, practice-management or forms tools. A good builder lists each connection and explains whether it is:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {integrationItems.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              For each connection, you should know whose login it uses and what happens if it stops working. An integration built on the builder&rsquo;s personal Zapier account, for instance, can break the day the relationship ends.
            </p>
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-6">
              <p className="text-sm text-[#1A2236] italic">
                Ask: &ldquo;Can you give us a list of every integration, how it connects, and whose account owns it?&rdquo;
              </p>
            </div>

            <h2 id="reporting" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Reporting you will actually use
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Dashboards are only useful if they answer questions you ask every week. Before the build, agree three to five numbers that matter, such as leads by source, appointments booked, show rate, jobs or clients won, and reviews received. Then make sure the CRM captures the data needed to calculate them. Reporting fails most often because the underlying data was never recorded consistently, not because the dashboard was poorly designed.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6 italic">
              Ask: &ldquo;Which numbers will our dashboard show, and where does each one come from?&rdquo;
            </p>

            <h2 id="migration" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Data migration from your old CRM (if needed)
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              If you are moving from another CRM or spreadsheets, migration should be planned as its own phase so you can move your contacts and history without losing data. Good practice includes cleaning and de-duplicating data before import, mapping old fields to new ones, rebuilding automations in HighLevel rather than trying to copy old logic, and checking the imported data before switching over. Running both systems briefly in parallel can reduce the risk of losing enquiries. Our{' '}
              <Link href="/blog/gohighlevel-migration-checklist" className="text-[#0E9BF0] hover:underline">GoHighLevel migration checklist</Link>{' '}
              covers each step.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6 italic">
              Ask: &ldquo;What data will move, what won&rsquo;t, and how will you prove nothing was lost?&rdquo;
            </p>

            <h2 id="evaluate" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to evaluate a GoHighLevel CRM builder before you hire
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The most reliable way to evaluate a GoHighLevel CRM builder is to check how they work, not just what they claim. Ask to see evidence of their process, then compare it with what a properly built CRM needs.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Three practical checks reveal a lot:
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              {evaluationChecks.map((item, idx) => (
                <li key={idx}>
                  <strong className="text-[#1A2236]">{item.lead}</strong>
                  {item.body}
                </li>
              ))}
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Use this scorecard to compare candidates:
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Criterion</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Question to ask</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Good answer</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Warning answer</th>
                  </tr>
                </thead>
                <tbody>
                  {scorecard.map((item, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{item.criterion}</td>
                      <td className="p-3 text-[#5C6880] align-top">&ldquo;{item.q}&rdquo;</td>
                      <td className="p-3 text-[#5C6880] align-top">{item.good}</td>
                      <td className="p-3 text-[#5C6880] align-top">{item.warn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Industry fit matters but should not be overrated. A builder with home-services experience will already understand quotes, dispatch and reviews, but a builder from another sector can still do excellent work if their discovery process is thorough.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If you are still deciding where to find candidates, our guide on{' '}
              <Link href="/blog/where-to-hire-gohighlevel-experts" className="text-[#0E9BF0] hover:underline">where to find GoHighLevel experts</Link>{' '}
              covers the main options.
            </p>

            <h2 id="certification" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Does HighLevel certification matter?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Certification is a useful signal of platform knowledge, but it does not prove that a builder can design a CRM around your business. HighLevel runs a Certified Admin Program, which it describes in a November 2025 announcement as its official training and accreditation pathway. Candidates complete coursework and pass a live practical exam, and certified admins are listed in HighLevel&rsquo;s Certified Admin Directory. If someone presents themselves as a certified GoHighLevel expert, check the directory listing or ask how you can verify it.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Treat certification as one input alongside the evidence above: past build walkthroughs, discovery quality and documentation. For a broader look at how certification fits into provider evaluation, see our article on{' '}
              <Link href="/blog/best-ghl-expert-agency" className="text-[#0E9BF0] hover:underline">choosing a GoHighLevel expert agency</Link>.
            </p>

            <h2 id="questions" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Questions to ask before you sign
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The best questions to ask before signing are specific to the CRM build itself: how it will be discovered, built, tested, handed over, owned and supported. Use the checklist below in your final conversations with any builder.
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Stage</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Question</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Why it matters</th>
                  </tr>
                </thead>
                <tbody>
                  {preSign.map((item, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{item.stage}</td>
                      <td className="p-3 text-[#5C6880] align-top">{item.q}</td>
                      <td className="p-3 text-[#5C6880] align-top">{item.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="ownership" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Ownership, access and handover: what you should insist on
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Your business should own the GoHighLevel account or sub-account that holds your CRM, or have a written agreement covering how it will be transferred to you. Your customer data and the system that runs your sales process should not depend on one supplier.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Ownership questions often arise when a business&rsquo;s sub-account sits under an agency&rsquo;s HighLevel account. If that agency stops trading or the relationship ends, the business can lose access. Read{' '}
              <Link href="/blog/what-happens-ghl-sub-account-agency-closes" className="text-[#0E9BF0] hover:underline">what happens if your agency closes</Link>{' '}
              and our guide to{' '}
              <Link href="/blog/ghl-sub-account-to-own-agency-account" className="text-[#0E9BF0] hover:underline">moving a sub-account to your own account</Link>{' '}
              before you agree where your CRM will live.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Access should be given, not shared. Give your builder their own user login. Never give them your password. HighLevel&rsquo;s user roles let you control what each person can see and do. HighLevel&rsquo;s guide to agency user roles recommends using the least amount of access required for each user&rsquo;s responsibilities. An agency &ldquo;Account&rdquo; user can access only the sub-accounts assigned to them, and inside a sub-account a person can be an Admin or a User with specific permissions (sub-account roles guide). HighLevel also notes that permissions stack, with broader agency-level permissions taking precedence over sub-account settings (admin vs user roles). So if your sub-account sits under someone else&rsquo;s agency account, the agency&rsquo;s settings can override yours.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              After handover, remove the builder&rsquo;s access or reduce it to what any ongoing support agreement needs.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Testing deserves its own mention. HighLevel includes a feature for testing workflows, but as HighLevel&rsquo;s Test Workflow guide warns, tests execute real actions: emails and messages are actually sent, and records are created or changed. That is why builders should use dedicated test contacts and a written test plan. HighLevel also keeps a workflow version history, which keeps up to 10 versions or 30 days of changes and lets a previous version be restored as a draft (version history guide). This helps when a change goes wrong, but it is not a full backup of your account, so the handover documentation still matters.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Before you sign off the project, check that you have received everything on this handover checklist:
            </p>

            <h2 id="handover" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Handover checklist
            </h2>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880]">
              {handoverChecklist.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#0E9BF0] mt-0.5">☐</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* <div className="my-8 rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/blog/gohighlevel-crm-handover-checklist.png"
                alt="Handover checklist of documents and access to receive after a GoHighLevel CRM build"
                width={1200}
                height={675}
                className="w-full h-auto object-cover"
                sizes="(max-width: 768px) 100vw, 800px"
              />
            </div> */}

            <h2 id="proposal" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Scope, timeline and price: what a good proposal includes
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A good proposal for a custom GoHighLevel CRM build describes deliverables precisely enough that two different builders could price the same work. If a proposal only says &ldquo;full CRM setup&rdquo;, you have no way of checking what you will receive.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              A strong proposal states:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {proposalItems.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Price depends mainly on the number of processes, workflows and integrations, whether data migration is needed, and whether any custom development is involved. We don&rsquo;t give a single figure here because builds vary widely. For typical pricing models and what affects a quote, read our guide on{' '}
              <Link href="/blog/how-much-does-it-cost-to-hire-a-gohighlevel-expert" className="text-[#0E9BF0] hover:underline">what it costs to hire a GoHighLevel expert</Link>.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              When you have more than one proposal, compare them line by line:
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Item</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Proposal A</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Proposal B</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What to look for</th>
                  </tr>
                </thead>
                <tbody>
                  {proposalCompare.map((item, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{item.item}</td>
                      <td className="p-3 text-[#5C6880] align-top"></td>
                      <td className="p-3 text-[#5C6880] align-top"></td>
                      <td className="p-3 text-[#5C6880] align-top">{item.look}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The cheapest proposal is not always the lowest-cost choice. A proposal that omits testing, documentation or ownership terms may cost more later in repairs and lost enquiries.
            </p>

            <h2 id="red-flags" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Red flags when hiring someone to build your GoHighLevel CRM
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Some warning signs are specific to CRM builds. Be cautious if a builder:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {redFlags.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              None of these alone guarantees a bad build, but several together suggest you will end up dependent on the builder or paying for repairs later.
            </p>

            <h2 id="half-built" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Already have a half-built or messy GoHighLevel CRM?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              If your GoHighLevel CRM is half-built or broken, you don&rsquo;t necessarily need to rebuild it from zero. Start with an audit that shows what works, what is broken and what is unused, then decide whether to repair or rebuild.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If you would like to discuss your build, see{' '}
              <Link href="/how-we-work" className="text-[#0E9BF0] hover:underline">how we scope and deliver projects</Link>.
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
                <li>HighLevel: Snapshots &ndash; Overview (modified 9 Oct 2026)</li>
                <li>HighLevel: Custom Objects in All Plans + Higher Limit (modified 27 Nov 2026)</li>
                <li>HighLevel: Creating and Editing Custom Objects (modified 4 Mar 2026)</li>
                <li>HighLevel: How to Use Custom Fields for Opportunities (modified 23 Sep 2025)</li>
                <li>HighLevel: What is A2P 10DLC: Brand and Campaign Registration (modified 19 Nov 2026)</li>
                <li>HighLevel: Manage Agency User Roles and Permissions (modified 10 Nov 2026)</li>
                <li>HighLevel: Sub-account User Roles, Permissions and Assigned Data (modified 10 Nov 2026)</li>
                <li>HighLevel: Admin vs User Roles and Permission Scopes (modified 6 May 2026)</li>
                <li>HighLevel: Test Workflow (modified 9 Nov 2026)</li>
                <li>HighLevel: Workflows &ndash; Version History &amp; Restore (modified 10 Sep 2026)</li>
                <li>HighLevel blog: Get Certified to Earn Clients as a HighLevel Expert (published 14 Nov 2025)</li>
                <li>HighLevel API Documentation (Developer Portal)</li>
              </ul>
              <p className="text-xs text-[#5C6880] leading-relaxed mt-4">
                Product details checked against HighLevel documentation, December 2026. This article is general information, not legal advice.
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#0B1628] to-[#1C2E4A] rounded-xl p-6 text-center my-6">
              <p className="text-white/80 text-sm mb-4 max-w-lg mx-auto">
                <strong className="text-white">Still have questions about building a custom GoHighLevel CRM?</strong>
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
                <Link href="/blog/where-to-hire-gohighlevel-experts" className="text-sm text-[#0E9BF0] hover:underline">Where to Hire GoHighLevel Experts &rarr;</Link>
                <Link href="/blog/best-ghl-expert-agency" className="text-sm text-[#0E9BF0] hover:underline">Best GHL Expert Agency &rarr;</Link>
                <Link href="/blog/gohighlevel-agency-vs-freelancer" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Agency vs Freelancer &rarr;</Link>
                <Link href="/blog/how-much-does-it-cost-to-hire-a-gohighlevel-expert" className="text-sm text-[#0E9BF0] hover:underline">Cost to Hire a GoHighLevel Expert &rarr;</Link>
                <Link href="/blog/what-happens-ghl-sub-account-agency-closes" className="text-sm text-[#0E9BF0] hover:underline">What Happens If Your Agency Closes &rarr;</Link>
                <Link href="/blog/ghl-sub-account-to-own-agency-account" className="text-sm text-[#0E9BF0] hover:underline">Move a Sub-Account to Your Own Account &rarr;</Link>
                <Link href="/blog/gohighlevel-migration-checklist" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Migration Checklist &rarr;</Link>
                <Link href="/blog/how-to-create-gohighlevel-snapshot" className="text-sm text-[#0E9BF0] hover:underline">How GoHighLevel Snapshots Work &rarr;</Link>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#0B1628] to-[#1C2E4A] rounded-2xl p-8 text-center relative overflow-hidden my-12">
              <div className="relative z-10">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3">Ready to build a CRM you understand and own?</h3>
                <p className="text-white/60 text-sm mb-6 max-w-md mx-auto">
                  If the gaps are small, fix them yourself. If the setup is bigger, have your setup reviewed before you build more.
                </p>
                <Link href="/services/hire-gohighlevel-experts" className="inline-flex items-center gap-2 bg-[#F8D000] text-[#0B1421] font-bold px-6 py-3 rounded-lg hover:bg-[#FFE44D] transition-all hover:shadow-lg hover:scale-105">
                  Hire GoHighLevel Experts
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
                Product details checked against HighLevel documentation, December 2026. HighLevel changes features and default settings from time to time, so confirm current details in your account before committing. This article is general information, not legal advice.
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