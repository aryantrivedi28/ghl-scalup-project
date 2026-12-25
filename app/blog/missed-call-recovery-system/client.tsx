'use client';

import Link from 'next/link';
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

import Image from 'next/image';

export default function MissedCallRecoveryClient() {
  const [activeId, setActiveId] = useState<string>('');
  const [showFloatingProjectHelp, setShowFloatingProjectHelp] = useState(false);

  useEffect(() => {
    const sections = [
      'short-answer',
      'missed-call-not-always-lost',
      'what-is',
      'system-at-a-glance',
      'ten-components',
      'example-journey',
      'can-ghl-handle',
      'native-vs-custom',
      'cost',
      'common-mistakes',
      'when-to-hire',
      'ghl-scale-up',
      'conclusion',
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

      const heroSection = document.querySelector('section.bg-\\[\\#0B1628\\]');
      if (heroSection) {
        const heroBottom = heroSection.getBoundingClientRect().bottom;
        setShowFloatingProjectHelp(heroBottom < 0);
      }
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

  const faqs = [
    {
      q: 'Does GoHighLevel text every missed call?',
      a: "According to HighLevel's documentation, its native Missed Call Text Back triggers a text for every missed call, even if the same caller tries several times in a short period. HighLevel suggests a wait step of about 20 minutes, or tags such as 1st call and 2nd call, to control repeats. (HighLevel)"
    },
    {
      q: 'Is an automatic text enough to recover a missed call?',
      a: "Sometimes. It works when a person reliably picks up replies and you don't need follow-up or tracking. Otherwise the text is only the first step. Without a handoff, a record and a way to measure results, you can't tell whether calls are actually being recovered."
    },
    {
      q: 'Can the text come from a different number than the one called?',
      a: 'Yes. HighLevel says that if the number the caller dialled can\'t send texts, it chooses another eligible number to send from. Test what your caller will see.'
    },
    {
      q: 'Do I need A2P 10DLC for missed call text back?',
      a: 'For US messaging, HighLevel says the sending number must be eligible, which means A2P 10DLC registration for local numbers or verification for toll-free numbers. See our guide to A2P 10DLC registration.'
    },
    {
      q: 'What should the first text say?',
      a: 'Keep it short and human. Say who you are, acknowledge the missed call and ask one simple question. Only promise what your team can deliver, and write it so it reads well without a first name.'
    },
    {
      q: 'Does missed call text back work for WhatsApp?',
      a: 'The native text-back is SMS only. HighLevel has a separate feature for WhatsApp, called Missed Call WhatsApp Back.'
    },
    {
      q: "How do I know whether it's working?",
      a: "Check HighLevel's Call Reporting for missed call counts, then track replies, bookings and opportunities with pipeline stages, tags or a spreadsheet. The Call Reporting article doesn't say the report shows texts sent or recovery outcomes."
    },
    {
      q: 'When is the native feature enough?',
      a: "When you have one number, low call volume and someone who replies quickly, and you don't need follow-up or pipeline automation. If you need more, a workflow built around the feature can add it."
    }
  ];



  const tocItems = [
    { id: 'short-answer', title: 'Short Answer' },
    { id: 'missed-call-not-always-lost', title: 'A missed call is not always a lost lead' },
    { id: 'what-is', title: 'What is a missed call recovery system?' },
    { id: 'system-at-a-glance', title: 'The system at a glance' },
    { id: 'ten-components', title: 'The 10 components of a complete missed call recovery system' },
    { id: 'example-journey', title: 'An example recovery journey' },
    { id: 'can-ghl-handle', title: 'Can GoHighLevel handle a complete system?' },
    { id: 'native-vs-custom', title: 'Native text-back vs a custom recovery system' },
    { id: 'cost', title: 'What does a missed call recovery system cost to implement?' },
    { id: 'common-mistakes', title: 'Common mistakes when building a missed call recovery system' },
    { id: 'when-to-hire', title: 'When should you hire a GoHighLevel expert?' },
    { id: 'ghl-scale-up', title: 'How GHL Scale Up can help' },
    { id: 'conclusion', title: 'Conclusion' },
    { id: 'faq', title: 'Frequently asked questions' },
  ];

  const fourLevels = [
    { level: 'Missed call notification', does: 'Tells your team a call was missed.', leaves: 'The caller hears nothing from you.' },
    { level: 'Native text-back', does: 'Sends the caller a text when a call goes unanswered.', leaves: 'Follow-up, routing and tracking come from somewhere else.' },
    { level: 'Automated follow-up', does: 'Adds timed messages and team alerts through a workflow.', leaves: 'Still needs an owner, a booking step and a way to measure results.' },
    { level: 'Complete recovery system', does: 'Joins detection, reply, record, follow-up, handoff, booking, tracking and messaging rules.', leaves: 'Takes planning, because the pieces have to work together.' },
  ];

  const canHandleTable = [
    { component: '1 Detection', native: 'Yes', workflow: 'For finer rules', extra: 'No', business: 'Yes', test: 'Business-hours behaviour' },
    { component: '2 Immediate response', native: 'Yes', workflow: 'No', extra: 'No', business: 'Yes (wording)', test: 'None' },
    { component: '3 Contact record', native: 'Not documented', workflow: 'Possible', extra: 'No', business: 'Yes', test: 'Contact creation for unknown callers' },
    { component: '4 Follow-up', native: 'No', workflow: 'Yes', extra: 'No', business: 'Yes', test: 'Stop rules' },
    { component: '5 Two-way chat', native: 'Yes (inbox)', workflow: 'Yes', extra: 'Optional AI', business: 'Yes', test: 'Reply handling for native text-back' },
    { component: '6 Handoff', native: 'No', workflow: 'Yes', extra: 'No', business: 'Yes', test: 'Escalation timing' },
    { component: '7 Booking', native: 'Yes (calendars)', workflow: 'Yes', extra: 'No', business: 'Yes', test: 'None' },
    { component: '8 Pipeline', native: 'Yes (CRM)', workflow: 'Yes', extra: 'No', business: 'Yes', test: 'Exact workflow action' },
    { component: '9 Compliance', native: 'Partly', workflow: 'No', extra: 'No', business: 'Yes', test: 'Your consent process' },
    { component: '10 Reporting', native: 'Partly (calls)', workflow: 'No', extra: 'Often', business: 'Yes', test: 'Plan access; recovery outcomes' },
  ];

  const nativeVsCustom = [
    { question: 'What it is', native: 'A built-in feature you switch on in your phone settings.', custom: 'A workflow and CRM design built around missed calls.' },
    { question: 'Messages', native: 'One text for every missed call, including repeat calls.', custom: "You choose what's sent and when, including repeat controls." },
    { question: 'Follow-up', native: 'Not part of the feature as documented.', custom: 'Timed, conditional follow-up with stopping rules.' },
    { question: 'Contact handling', native: "Name merge fields need a known contact. New-contact creation isn't documented.", custom: 'Steps for records, tags and duplicates.' },
    { question: 'Team alerts and handoff', native: 'Not described in the text-back article.', custom: 'Notifications and escalation you design.' },
    { question: 'Pipeline and booking', native: 'Not part of the feature.', custom: 'Places leads in stages and offers booking.' },
    { question: 'Setup effort', native: 'Low: a few settings and a verified number.', custom: 'Higher: design, build, test and maintain.' },
    { question: 'Best for', native: 'One number, quick replies from a person, simple needs.', custom: 'Several numbers or teams, follow-up needs, tracking needs.' },
  ];

  const costTable = [
    { category: 'HighLevel subscription', drives: "The plan you're on and how many accounts you run.", check: 'Our guide to GoHighLevel\'s plan pricing', href: '/blog/gohighlevel-pricing' },
    { category: 'Phone and SMS usage', drives: 'Calls and texts sent, billed from a wallet on top of the plan.', check: "HighLevel's pricing guide", href: '/blog/gohighlevel-pricing' },
    { category: 'A2P registration', drives: 'Registration and carrier fees for US messaging.', check: 'Our guide to A2P 10DLC fees', href: '/blog/a2p-10dlc-fees-explained' },
    { category: 'AI features', drives: 'Priced separately and need setup.', check: "HighLevel's pricing pages", href: '/blog/gohighlevel-pricing' },
    { category: 'Other tools', drives: 'Outside reporting or connections to other systems.', check: "The tool's own pricing", href: '' },
    { category: 'Implementation', drives: 'Number of locations, phone numbers, pipelines, teams and integrations.', check: 'A scope-based quote', href: '/services/hire-gohighlevel-experts' },
    { category: 'Maintenance', drives: 'Testing, changes and monitoring over time.', check: 'Whoever manages your account', href: '' },
  ];

  const exampleJourney = [
    { n: 1, what: 'The call rings past the timeout and nobody answers.', label: 'Native', takes: 'Text-back switched on with a sensible timeout.' },
    { n: 2, what: 'The system treats it as a missed call.', label: 'Native', takes: 'Number set up to receive the call.' },
    { n: 3, what: 'The caller gets a text from the business.', label: 'Native', takes: 'Eligible sending number and a clear message.' },
    { n: 4, what: 'The caller replies: "My AC stopped cooling. Can someone come today?"', label: 'Native, to test', takes: 'Test where replies to the native text land.' },
    { n: 5, what: 'The team is told, and the conversation is assigned.', label: 'Workflow, Business-dependent', takes: 'A notification workflow and a named owner.' },
    { n: 6, what: 'A dispatcher replies, asks for the address and offers a time.', label: 'Business-dependent', takes: 'Someone available and a response standard.' },
    { n: 7, what: 'An appointment is booked.', label: 'Native, Workflow', takes: 'A calendar, set up for the service area.' },
    { n: 8, what: 'The enquiry moves to "Booked" in the pipeline.', label: 'Native, Workflow', takes: 'A pipeline and a rule for moving stages.' },
    { n: 9, what: 'At month end, the owner compares missed calls with bookings.', label: 'Native, Extra tool', takes: 'Call Reporting plus pipeline or spreadsheet tracking.' },
  ];

  const mistakes = [
    "Sending the same text after every missed call. HighLevel's native feature texts every missed call, even repeats. Add a wait step or tags so one caller doesn't get several identical messages.",
    'Not checking whether the caller is already a contact. Duplicates split the history. Test what happens with known and unknown numbers.',
    'No clear human handoff. If nobody owns replies, the system just starts conversations nobody finishes. Name an owner and a response standard.',
    "No stopping rule after a reply. A caller who has replied shouldn't keep getting automated follow-ups. Build the stop in, and test it.",
    "Messaging too often. More messages don't recover more calls. Set a firm limit and make each message useful.",
    'Ignoring consent and opt-outs. Honour every opt-out, keep service replies separate from promotions, and get legal advice for your situation.',
    "Not tracking bookings and recovered leads. Call counts alone don't show recovery. Use pipeline stages or tags so you can see outcomes.",
    'Building a complex workflow when native text-back is enough. If one number and one fast responder cover your needs, keep it simple.',
  ];

  const hireTriggers = [
    'several locations or phone numbers',
    'complicated call routing',
    'more than one pipeline or team',
    'custom follow-up logic',
    'connections to other systems',
    'reporting or attribution needs',
    'existing automations that conflict with each other',
    'compliance-sensitive messaging',
  ];

  const ProjectHelpCard = () => (
    <div className="bg-[#0B1628] rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#2A3F5F]">
      <div className="text-xl font-bold text-white mb-2 flex justify-center">Project Help</div>
      <p className="text-[15px] text-white/60 leading-relaxed mb-4">Get quick guidance for your migration.</p>
      <Link
        href="/book-a-call"
        className="flex items-center justify-center gap-2 w-full bg-[#F8D000] text-[#0B1421] font-bold py-2.5 rounded-lg text-sm hover:bg-[#FFE44D] hover:shadow-lg transition-all duration-200">
        Book a 30 min Free Call
        <ArrowRight className="w-3 h-3" />
      </Link>
    </div>
  );

  return (
    <>
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 h-1 bg-[#0E9BF0] z-50 transition-all duration-100" id="progress-bar" />

      {/* Breadcrumb */}
      <nav className="bg-[#F8F9FB] border-b border-[#DDE1E9] py-3 px-4 md:px-6">
        <div className="max-w-[1080px] mx-auto flex items-center gap-2 text-xs md:text-sm text-[#5C6880] overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-[#0E9BF0] transition-colors">Home</Link>
          <ArrowRight className="w-3 h-3 text-[#96A0B5]" />
          <Link href="/blog" className="hover:text-[#0E9BF0] transition-colors">Blog</Link>
          <ArrowRight className="w-3 h-3 text-[#96A0B5]" />
          <span className="text-[#1A2236] font-medium">Missed Call Recovery System</span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-[#0B1628] py-12 md:py-[72px] px-4 md:px-6 relative overflow-hidden">
        <div className="absolute -top-[120px] -right-[120px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(14,155,240,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute -bottom-[80px] -left-[80px] w-[360px] h-[360px] bg-[radial-gradient(circle,rgba(37,201,125,0.08)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Post Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">Missed Calls</span>
            <span className="bg-[rgba(37,201,125,0.15)] text-[#25C97D] text-[11px] font-semibold px-2.5 py-1 rounded-full">Lead Recovery</span>
            <span className="bg-[rgba(248,208,0,0.15)] text-[#F8D000] text-[11px] font-semibold px-2.5 py-1 rounded-full">Workflow</span>
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">2026</span>
          </div>

          {/* H1 */}
          <h1 className="text-[clamp(28px,6vw,46px)] font-extrabold leading-[1.2] md:leading-[1.15] text-white mb-4 md:mb-5 tracking-[-0.02em]">
            What Should a Complete Missed Call Recovery System Include?
          </h1>

          {/* Author */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
              <img
                src="/web-app-manifest-192x192.png"
                alt="GHL Scale Up"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="text-sm font-medium text-white">GHL Scale Up Team</div>
              <div className="text-xs text-white/50">GoHighLevel Specialists · Facts from HighLevel documentation and FCC rules, checked November 2026</div>
            </div>
          </div>

          {/* Quick Answer Box */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 md:p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-[#F8D000]" />
              <span className="text-xs font-bold uppercase tracking-wider text-white/60">Short Answer</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              A complete missed call recovery system does more than send one text. It spots the missed call, replies quickly, saves the caller as a proper contact, follows up if they stay quiet, lets your team take over when they reply, offers a sensible next step such as a booking, tracks what happens and follows messaging rules. It also shows you whether any of it works. GoHighLevel handles some of this natively. The rest needs workflow setup, extra tools or decisions only your business can make.
            </p>
          </div>

          {/* CTA Buttons */}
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
              href="#ten-components"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20"
            >
              See the 10 Components
              <ChevronDown className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* MAIN LAYOUT */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-10 md:py-10">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8 md:gap-12 items-start">

          {/* LEFT COLUMN: SIDEBAR */}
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
                  <img
                    src="/web-app-manifest-192x192.png"
                    alt="GHL Scale Up"
                    className="w-full h-full object-cover"
                  />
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

          {/* RIGHT COLUMN: BLOG CONTENT */}
          <main className="min-w-0 order-2">

            {/* Mobile TOC */}
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-5 md:p-6 mb-8 lg:hidden">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-4 h-4 text-[#0E9BF0]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#5C6880]">What's in this guide</span>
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

            {/* Mobile Project Help Card */}
            <div className="lg:hidden mb-8">
              <ProjectHelpCard />
            </div>

            {/* Full-width Image Block */}
            <div className="my-8 md:my-10 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <div className="relative w-full bg-[#F8F9FB]">
                <Image
                  src="/blog/missed-call-recovery-system.png"
                  alt="What Should a Complete Missed Call Recovery System Include?"
                  width={1600}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
              </div>
              <div className="bg-[#F8F9FB] px-4 py-2.5 text-xs text-[#5C6880] border-t border-[#DDE1E9] flex items-center gap-2">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Missed call recovery system: the 10 components and what GoHighLevel handles natively vs with setup.</span>
              </div>
            </div>

            {/* Section: A missed call is not always a lost lead */}
            <h2 id="missed-call-not-always-lost" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              A missed call is not always a lost lead
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Someone calls your business. Your team is with a customer, out on a job or closed for the night. The phone rings out. What happens next decides whether that call becomes an enquiry you can still win or one that goes to a competitor.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Many businesses answer that with one automatic text. It's a good start, and for some businesses it's enough. But a single text leaves a lot of questions open. Who sees the reply? Is the caller saved anywhere? What if they don't answer? How do you know whether any of it worked?
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              This guide walks through what a complete missed call recovery system can include, using GoHighLevel as the example. For each part you'll see what it does, whether you really need it, and what it takes to set up. It's written for business owners and for agencies setting this up for clients, so you don't need a technical background.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              One boundary first. This article is about the whole system. If you only want to switch on GoHighLevel's built-in feature, start with our guide to <Link href="/blog/gohighlevel-missed-call-text-back" className="text-[#0E9BF0] hover:underline">how GoHighLevel's native missed call text back works and is set up</Link>. Then come back here to decide whether you need more.
            </p>

            {/* Section: What is */}
            <h2 id="what-is" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What is a missed call recovery system?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A missed call recovery system is the set of steps your business follows, automatically or by hand, to turn an unanswered call into a conversation and, where it fits, a booked job or appointment. The text message is one step. The rest is everything that happens around it.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              It helps to separate four levels that people often mix up.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Level</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What it does</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What it leaves out</th>
                  </tr>
                </thead>
                <tbody>
                  {fourLevels.map((item, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{item.level}</td>
                      <td className="p-3 text-[#5C6880] align-top">{item.does}</td>
                      <td className="p-3 text-[#5C6880] align-top">{item.leaves}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Picture a plumber who misses a call. With a notification, the office sees a missed call on a screen. With native text-back, the caller also gets a text. With automated follow-up, the caller gets a nudge if they go quiet and the office gets a task. With a complete system, the reply reaches the right person, the caller's details are saved, the job is booked and the monthly report shows how many missed calls turned into work.
            </p>

            {/* Section: System at a glance */}
            <h2 id="system-at-a-glance" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              The system at a glance
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Think of the system as a chain. If one link is missing, the caller falls out of it. The ten components below sit in this order, with messaging rules applying to every stage.
            </p>
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-4">
              <p className="text-sm text-[#1A2236]">
                Missed call → 1 Detect → 2 Reply → 3 Record → 4 Follow up → 5 Two-way chat → 6 Hand off → 7 Book or route → 8 Track → 10 Measure
              </p>
              <p className="text-xs text-[#5C6880] mt-2 italic">
                9 Compliance and messaging rules apply at every stage
              </p>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Each component carries one or more of four labels, so you can see what you get out of the box and what you have to build or decide.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Label</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What it means</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#DDE1E9]"><td className="p-3 text-[#1A2236] font-medium align-top">Native</td><td className="p-3 text-[#5C6880] align-top">GoHighLevel provides it. You switch it on and set it up in your settings.</td></tr>
                  <tr className="border-b border-[#DDE1E9]"><td className="p-3 text-[#1A2236] font-medium align-top">Workflow</td><td className="p-3 text-[#5C6880] align-top">You build it in GoHighLevel's workflow builder, using triggers and actions.</td></tr>
                  <tr className="border-b border-[#DDE1E9]"><td className="p-3 text-[#1A2236] font-medium align-top">Extra tool</td><td className="p-3 text-[#5C6880] align-top">It needs a paid feature or another tool beyond the basics, such as AI replies or outside reporting.</td></tr>
                  <tr className="last:border-b-0"><td className="p-3 text-[#1A2236] font-medium align-top">Business-dependent</td><td className="p-3 text-[#5C6880] align-top">It's a decision or habit only your business can supply, such as who replies and how fast.</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              One more note on honesty. We use HighLevel's own documentation for what the product does. Where that documentation is silent, we say so and suggest you test the behaviour in your own account before you rely on it.
            </p>

            {/* Section: Ten components */}
            <h2 id="ten-components" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              The 10 components of a complete missed call recovery system
            </h2>

            {/* 1 */}
            <h3 className="text-xl md:text-2xl font-bold text-[#1C2E4A] mt-8 mb-3">1. Missed call detection</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Label:</strong> Native, Workflow (for finer rules), Business-dependent
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">What it does.</strong> It decides which unanswered calls count as missed and should start the process. In HighLevel's native feature, a call counts as missed only after it goes unanswered past the incoming call timeout. Answered calls never trigger a text. (HighLevel documentation)
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Why it matters.</strong> The timeout sets how quickly the caller hears from you. A long timeout delays the text. A very short one can send the text while someone is still reaching for the phone. HighLevel suggests 10 to 20 seconds.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Essential or optional.</strong> Essential. Every other step depends on it.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What you need.</strong> A HighLevel number that receives the calls, so check how calls reach that number before you rely on anything else. Then decide what counts: after-hours calls, repeat callers, calls from suppliers or your own staff. In a workflow, the Call Details trigger can react to call statuses such as not answered, busy and voicemail. One limit: HighLevel's text-back article says the feature is useful after hours, but it describes no business-hours setting. Don't assume you can set different behaviour for open and closed hours until you've tested it.
            </p>

            {/* 2 */}
            <h3 className="text-xl md:text-2xl font-bold text-[#1C2E4A] mt-8 mb-3">2. Immediate automated response</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Label:</strong> Native, Business-dependent
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">What it does.</strong> It sends the caller a text soon after the missed call. This is the part most people think of as missed call automation, and it's the native text-back feature. HighLevel can pick an eligible sending number if the number the caller dialled can't send texts, so the text may come from a different number.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Why it matters.</strong> The caller learns you noticed the call, and they get an easy way to answer. Most people would rather reply to a text than call twice.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Essential or optional.</strong> Essential for most businesses.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What you need.</strong> The text needs an eligible sending number: A2P 10DLC registration for local US numbers, or verification for toll-free numbers. It's SMS only; WhatsApp is a separate feature. It respects Do Not Disturb and communication preferences, so contacts who opted out won't get it. HighLevel's compliance settings also add sender identification and opt-out wording to the first message in a conversation. Then comes your wording. Here's an example, for illustration only: "Hi, this is [Business name]. Sorry we missed your call. What can we help you with? Reply here and a member of the team will pick it up." Only promise what your team will actually do. Also write it so it reads well without a first name, because name merge fields only work when HighLevel already recognises the caller. For the registration side, see our guide to <Link href="/blog/what-is-a2p-10dlc" className="text-[#0E9BF0] hover:underline">A2P 10DLC registration</Link>.
            </p>

            {/* 3 */}
            <h3 className="text-xl md:text-2xl font-bold text-[#1C2E4A] mt-8 mb-3">3. Contact identification and CRM record</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Label:</strong> Workflow, Business-dependent
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">What it does.</strong> It makes sure the caller exists as a contact, with their number, source, notes and conversation history in one place.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Why it matters.</strong> A lone text is easy to lose. It can't be assigned, searched or reported on. A proper record lets the next person see what happened and what to say.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Essential or optional.</strong> Essential.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What you need.</strong> Be careful here, because the documentation leaves gaps. HighLevel's text-back article says name merge fields only work if the system already recognises the contact from an earlier interaction. It doesn't say whether a new contact is created for an unknown number. So test it: miss a call from a number that isn't in your CRM and see what appears. If no record is created, a workflow may be able to fill the gap. Workflows include a Create Contact action, which HighLevel documents as identifying or creating a contact by phone number in another call-logging setup. Check how it behaves with your trigger before relying on it. On your side, decide which details you need (name, service wanted, address), how to avoid duplicates and how to tag where the call came from. If your CRM isn't set up for that yet, <Link href="/services/crm-setup" className="text-[#0E9BF0] hover:underline">GoHighLevel CRM setup</Link> is the place to start.
            </p>

            {/* 4 */}
            <h3 className="text-xl md:text-2xl font-bold text-[#1C2E4A] mt-8 mb-3">4. Follow-up sequence</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Label:</strong> Workflow, Business-dependent
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">What it does.</strong> It sends timed follow-ups if the caller stays quiet, and it stops when it should.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Why it matters.</strong> Not everyone replies to the first text. But messaging too often annoys people and raises the chance they opt out. Note that HighLevel's native feature sends a text for every missed call, even when the same person calls several times in a short period. HighLevel suggests using a wait step of about 20 minutes, or tags such as 1st call and 2nd call, to control repeats.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Essential or optional.</strong> Optional for a very simple business. Worth having for most others.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What you need.</strong> A workflow that starts from a missed call, waits, then sends the next message. The important part is the stopping rules. The sequence should stop when the caller replies, books, opts out or a team member takes over, and it should have a firm limit on how many messages go out in total. Each message should add something, such as offering a callback time, instead of repeating the same text. HighLevel's workflow tools include a Wait action and a Customer Replied trigger, which are the pieces you'd use to pause and to react to replies. Exact options can vary by account, so build the stop rule and test it before going live. Also make sure the native text and your workflow aren't both sending, or callers may get two texts. For help designing this, see our <Link href="/services/workflow-automation" className="text-[#0E9BF0] hover:underline">workflow automation</Link> service and our guide to <Link href="/blog/gohighlevel-automation" className="text-[#0E9BF0] hover:underline">workflows worth building first</Link>. For longer sequences, there are <Link href="/services/campaign-automation" className="text-[#0E9BF0] hover:underline">SMS follow-up campaigns</Link>.
            </p>

            {/* 5 */}
            <h3 className="text-xl md:text-2xl font-bold text-[#1C2E4A] mt-8 mb-3">5. Two-way communication</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Label:</strong> Native, Workflow, Extra tool (optional AI), Business-dependent
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">What it does.</strong> It handles what happens when the caller replies. In HighLevel, inbound texts appear in the Conversations tab in the web and mobile apps, and a Customer Replied workflow trigger can react to replies, for example by channel such as SMS.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Why it matters.</strong> The whole point of the text is to start a conversation. A reply that nobody sees leaves the caller waiting for nothing.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Essential or optional.</strong> Essential. Someone, or something, has to read and answer replies.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What you need.</strong> Decide who watches Conversations and during which hours. Test the native feature too: HighLevel's text-back article doesn't describe how replies to that text are handled, so reply to your own text and check where it lands and who is notified. If you want automatic replies, HighLevel says its Conversation AI can continue the thread. That is an extra feature with its own pricing, and HighLevel says AI features need setup, configuration and ongoing human oversight. Treat it as an optional add-on, not part of the basic system.
            </p>

            {/* 6 */}
            <h3 className="text-xl md:text-2xl font-bold text-[#1C2E4A] mt-8 mb-3">6. Human handoff and team notifications</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Label:</strong> Workflow, Business-dependent
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">What it does.</strong> It alerts the right person when a caller replies or needs help, and gives them the conversation. A good handoff also escalates if nobody acts.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Why it matters.</strong> Automation can start a chat. A person still has to diagnose the problem, quote the job or reassure a nervous patient.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Essential or optional.</strong> Essential.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What you need.</strong> This is mostly a decision about people. Who owns replies in the day, in the evening and at weekends? What counts as urgent, such as a no-heat call in winter? How fast should someone respond? Write the answers down. Then a workflow can notify the owner and, if the message sits too long, alert someone else. Without a named owner, handoff is where most systems quietly fail.
            </p>

            {/* 7 */}
            <h3 className="text-xl md:text-2xl font-bold text-[#1C2E4A] mt-8 mb-3">7. Appointment booking or next-step routing</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Label:</strong> Native, Workflow, Business-dependent
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">What it does.</strong> It offers the caller the most useful next step. That might be a booking link, a callback request, a short enquiry form or simply a reply from a person.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Why it matters.</strong> Different calls need different next steps. A new dental patient may be happy to pick a slot. Someone with a burst pipe wants a human right now. Not every missed call should get a booking link.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Essential or optional.</strong> Having at least one clear next step is essential. The booking link itself is optional.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What you need.</strong> HighLevel's calendars handle bookings and can be shared in a text. Your job is to set the rules: who gets a link, who gets a callback, and who goes straight to a person. If you need help setting up calendars and availability, see our <Link href="/services/calendar-booking" className="text-[#0E9BF0] hover:underline">booking and calendar setup</Link> service.
            </p>

            {/* 8 */}
            <h3 className="text-xl md:text-2xl font-bold text-[#1C2E4A] mt-8 mb-3">8. CRM pipeline and opportunity tracking</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Label:</strong> Native, Workflow, Business-dependent
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">What it does.</strong> It puts each recovered enquiry in the right stage of your sales process, so it doesn't sit in an inbox. For example: missed call, contacted, booked, won, lost. (Those stage names are only an illustration.)
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Why it matters.</strong> Without stages, follow-up depends on someone's memory, and you can't see how many recovered calls become real work.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Essential or optional.</strong> Essential if you quote or book jobs. Optional if you're tiny and track by hand.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What you need.</strong> A pipeline built in HighLevel's CRM, plus a workflow or a manual step that places new enquiries in the first stage. Check the exact workflow action in your own account before you plan around it. Decide who owns each stage and when a lead moves forward. This is where <Link href="/services/crm-setup" className="text-[#0E9BF0] hover:underline">GoHighLevel CRM setup</Link> and the system design meet.
            </p>

            {/* 9 */}
            <h3 className="text-xl md:text-2xl font-bold text-[#1C2E4A] mt-8 mb-3">9. Compliance and messaging controls</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Label:</strong> Native, Business-dependent
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">What it does.</strong> It keeps your texts within consent, opt-out and carrier rules.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Why it matters.</strong> Mistakes can lead to blocked messages, complaints or legal trouble, and they can damage trust with callers.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Essential or optional.</strong> Essential.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">What you need.</strong> The platform side is partly handled for you: registration for US numbers, opt-out respect and sender identification, as covered in component 2. The rest is yours to decide: what consent you have, what kind of messages you send, how often, and how you record it. The next section covers the US rules in plain terms.
            </p>

            <h3 className="text-xl md:text-2xl font-bold text-[#1C2E4A] mt-8 mb-3">A note on text message rules (United States only)</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              This is general information, not legal advice, and it covers US rules only. Other countries have different rules, so check local requirements if you operate elsewhere.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              In the US, automated texts fall under the Telephone Consumer Protection Act. The FCC describes it as generally requiring prior express consent for robocalls and robotexts, unless an exception applies. Whether a particular missed-call reply needs consent, and what kind, depends on the facts and on the message. A missed call alone does not automatically allow every future text, and it certainly doesn't cover promotions. Keep service-style replies and promotional messages separate.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Updated FCC rules on opting out took effect on 25 November 2026. In plain terms, according to the FCC's rule filing in the Federal Register:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>For informational messages, a business may treat an opt-out as covering only that kind of message. An opt-out sent in response to a marketing text still covers all future marketing from that sender.</li>
              <li>A business may designate an exclusive way to opt out, such as replying with a standard word, if it states that clearly in each message. If it doesn't, it must honour any reasonable way.</li>
              <li>The standard reply words are stop, quit, end, revoke, opt out, cancel and unsubscribe.</li>
              <li>A single text that only confirms an opt-out, with no marketing, is allowed. If it goes out within five minutes, it's presumed to fall within the person's consent.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              What this means for your system: honour every opt-out across all your follow-ups and campaigns, keep your missed-call replies informational, and ask a lawyer before relying on any of this. Carriers and the industry body CTIA also expect clear consent and opt-out handling.
            </p>

            {/* 10 */}
            <h3 className="text-xl md:text-2xl font-bold text-[#1C2E4A] mt-8 mb-3">10. Reporting and performance optimisation</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Label:</strong> Native, Extra tool, Business-dependent
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">What it does.</strong> It shows how many calls were missed, what happened next and what's worth changing.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Why it matters.</strong> Without it, you can't tell whether the system recovers anything or just sends texts.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">Essential or optional.</strong> Basic tracking is essential. Detailed attribution is optional.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">What you need.</strong> HighLevel's Call Reporting shows incoming calls by status (answered, missed, busy), first-time calls, call sources and a call history with recordings, and it can export to CSV. Its article lists a plan requirement, so check that your plan includes it. The article doesn't say the report shows texts sent, replies or bookings. For recovery numbers you'll likely rely on pipeline stages, tags or a simple spreadsheet. HighLevel does log failed text-back attempts in the contact's conversation, with a reason. Useful measures: missed calls, replies, how fast staff responded, bookings and opportunities. Treat them carefully. A reply isn't a booking, a booking may have happened anyway, and small numbers swing a lot. Decide up front what "recovered" means, for example a caller who later books within a set number of days, and review it monthly.
            </p>

            {/* Section: Example journey */}
            <h2 id="example-journey" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              An example recovery journey
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Here's one illustrative scenario, not a client result. A homeowner calls an HVAC company in the afternoon while the office team is busy. Each step is labelled so you can see what's built in and what needs setup. For a wider look at this kind of business, see <Link href="/blog/gohighlevel-for-home-services" className="text-[#0E9BF0] hover:underline">GoHighLevel for HVAC, plumbers and roofers</Link>.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">#</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What happens</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Label</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What it takes</th>
                  </tr>
                </thead>
                <tbody>
                  {exampleJourney.map((item, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{item.n}</td>
                      <td className="p-3 text-[#5C6880] align-top">{item.what}</td>
                      <td className="p-3 text-[#5C6880] align-top">{item.label}</td>
                      <td className="p-3 text-[#5C6880] align-top">{item.takes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If the caller doesn't reply, the follow-up rules from component 4 take over, up to the message limit you set, and then stop. The same journey works for <Link href="/blog/gohighlevel-for-dentists" className="text-[#0E9BF0] hover:underline">dental practices</Link> and <Link href="/blog/gohighlevel-for-real-estate" className="text-[#0E9BF0] hover:underline">real estate agents</Link>. What changes is how urgent the enquiry is and what the next step looks like.
            </p>

            {/* Section: Can GHL handle */}
            <h2 id="can-ghl-handle" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Can GoHighLevel handle a complete missed call recovery system?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Mostly yes, with setup. GoHighLevel covers detection, the first text, the inbox, calendars, pipelines and basic call reporting. Follow-up, handoff and pipeline placement need workflows. AI replies and recovery reporting often need extra tools. And several parts depend on decisions only you can make. A few behaviours aren't documented, so test them first.
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Component</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Native</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Workflow</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Extra tool</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Business-dependent</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Test first</th>
                  </tr>
                </thead>
                <tbody>
                  {canHandleTable.map((item, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{item.component}</td>
                      <td className="p-3 text-[#5C6880] align-top">{item.native}</td>
                      <td className="p-3 text-[#5C6880] align-top">{item.workflow}</td>
                      <td className="p-3 text-[#5C6880] align-top">{item.extra}</td>
                      <td className="p-3 text-[#5C6880] align-top">{item.business}</td>
                      <td className="p-3 text-[#5C6880] align-top">{item.test}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Section: Native vs Custom */}
            <h2 id="native-vs-custom" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Native text-back vs a custom recovery system
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              This is the choice most businesses actually face. The native feature is built to do one job: text a caller when a call goes unanswered. A custom recovery system is a workflow and CRM design built around that text. Neither is always better.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Question</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Native text-back</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Custom recovery system</th>
                  </tr>
                </thead>
                <tbody>
                  {nativeVsCustom.map((item, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{item.question}</td>
                      <td className="p-3 text-[#5C6880] align-top">{item.native}</td>
                      <td className="p-3 text-[#5C6880] align-top">{item.custom}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              When native is enough: you have one number, call volume is low, someone reliably replies within minutes, and you don't need pipeline automation or reporting beyond call counts. When a custom system is justified: you need repeat controls, follow-up, routing to different people, or numbers you can report on. HighLevel's own text-back article points the same way, suggesting a workflow recipe when you want to control repeat messages.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Avoid over-building. Every extra step is something to test and maintain. Start with what you actually need, and add parts when a real gap shows up. If what you want is calls answered rather than only recovered, an <Link href="/services/ai-voice-agent" className="text-[#0E9BF0] hover:underline">AI voice agent</Link> is a separate option worth weighing.
            </p>

            {/* Section: Cost */}
            <h2 id="cost" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What does a missed call recovery system cost to implement?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              We haven't listed prices, because they change and depend on your setup. Here's what drives the cost, and where to check each part.
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Cost category</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What drives it</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Where to check</th>
                  </tr>
                </thead>
                <tbody>
                  {costTable.map((item, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{item.category}</td>
                      <td className="p-3 text-[#5C6880] align-top">{item.drives}</td>
                      <td className="p-3 text-[#5C6880] align-top">
                        {item.href ? (
                          <Link href={item.href} className="text-[#0E9BF0] hover:underline">{item.check}</Link>
                        ) : (
                          item.check
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Section: Common mistakes */}
            <h2 id="common-mistakes" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Common mistakes when building a missed call recovery system
            </h2>
            <ol className="space-y-2 mb-6 text-sm text-[#5C6880] list-decimal list-inside">
              {mistakes.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>

            {/* Section: When to hire */}
            <h2 id="when-to-hire" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              When should you hire a GoHighLevel expert?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Many businesses don't need one. If you have one number and want a single text, you can follow the native setup guide yourself. Expert help starts to make sense when the setup gets harder than a few settings. That usually means:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {hireTriggers.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If that sounds like you, it may be worth having a <Link href="/services/hire-gohighlevel-experts" className="text-[#0E9BF0] hover:underline">GoHighLevel expert to review your setup</Link> before you build more on top of it.
            </p>

            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If you're not sure whether you need the full recovery system or just the native text-back, our <Link href="/missed-call-text-back-setup" className="text-[#0E9BF0] hover:underline">missed call text back setup service</Link> covers both: native text-back configuration, conditional call forwarding to keep your existing number, and the workflow version if you need more.
            </p>

            {/* Section: GHL Scale Up */}
            <h2 id="ghl-scale-up" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How GHL Scale Up can help
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              We set up GoHighLevel for businesses and agencies. For missed call recovery, we start with your call-handling process, not with software settings. Who answers calls now? What happens after hours? Who should take over a reply? What counts as a recovered lead for you?
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Depending on your answers, the work may include CRM configuration, missed call automation, workflow design, SMS follow-up, contact and pipeline management, appointment booking, team notifications, integrations where needed, and testing. We scope each project to your process and give a scope-based quote after a conversation. You can read <Link href="/services/hire-gohighlevel-experts" className="text-[#0E9BF0] hover:underline">how we scope GoHighLevel projects</Link>, or <Link href="/book-a-call" className="text-[#0E9BF0] hover:underline">book a call</Link> to talk through your current setup.
            </p>

            {/* Section: Conclusion */}
            <h2 id="conclusion" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Conclusion
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A complete missed call recovery system isn't defined by how many automatic messages it sends. It's defined by whether missed enquiries are noticed, answered sensibly, saved, followed up, handled by a person and measured. Start by checking which of the ten components you already have, and where a caller could currently slip through. If the gaps are small, fix them yourself. If the setup is bigger, <Link href="/services/hire-gohighlevel-experts" className="text-[#0E9BF0] hover:underline">have your setup reviewed</Link> before you build more.
            </p>

            {/* Section: FAQ */}
            <h2 id="faq" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-6">
              Frequently asked questions
            </h2>
            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <details key={index} className="group border-b border-[rgba(28,35,33,0.08)]">
                  <summary className="flex justify-between items-center cursor-pointer list-none py-4 text-[0.92rem] font-semibold text-[#1A2236] hover:text-[#0E9BF0] transition-colors">
                    {faq.q}
                    <ChevronDown className="w-4 h-4 text-[#8A9BB0] transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="text-sm text-[#5C6880] leading-relaxed pb-4">{faq.a}</p>
                </details>
              ))}
            </div>

            {/* Sources */}
            <div className="mt-8 pt-6 border-t border-[#DDE1E9]">
              <h3 className="text-base font-bold text-[#1A2236] mb-4">Sources</h3>
              <ul className="space-y-2 text-sm text-[#5C6880] list-disc list-inside">
                <li>HighLevel: Missed Call Text Back, configuration and behaviour</li>
                <li>HighLevel: Workflow trigger, Call Details</li>
                <li>HighLevel: Workflow action, Log External Call</li>
                <li>HighLevel: Call Reporting</li>
                <li>HighLevel: Pricing guide</li>
                <li>HighLevel: Turn missed calls into booked appointments</li>
                <li>HighLevel: Subscription plans and features</li>
                <li>FCC: Rules and Regulations Implementing the TCPA, final rule in the Federal Register (document 2026-21821)</li>
                <li>FCC: Order DA 25-312 on TCPA consent revocation</li>
                <li>Holland &amp; Knight: Beyond TCPA compliance: CTIA messaging principles (May 2026)</li>
              </ul>
              <p className="text-xs text-[#5C6880] leading-relaxed mt-4">
                This article is general information, not legal advice. It covers US text-message rules only.
              </p>
            </div>

            {/* CTA - After FAQ */}
            <div className="bg-gradient-to-br from-[#0B1628] to-[#1C2E4A] rounded-xl p-6 text-center my-6">
              <p className="text-white/80 text-sm mb-4 max-w-lg mx-auto">
                <strong className="text-white">Still have questions about building a missed call recovery system?</strong>
              </p>
              <p className="text-white/60 text-sm mb-4 max-w-lg mx-auto">
                Talk to our GHL experts directly. We're here to help.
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

            {/* Related Articles */}
            <div className="mt-8 pt-6 border-t border-[#DDE1E9]">
              <h3 className="text-base font-bold text-[#1A2236] mb-4">Related Articles in This Series</h3>
              <div className="flex flex-wrap gap-3">
                <Link href="/blog/gohighlevel-missed-call-text-back" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Missed Call Text Back →</Link>
                <Link href="/blog/gohighlevel-automation" className="text-sm text-[#0E9BF0] hover:underline">Workflows Worth Building First →</Link>
                <Link href="/blog/what-is-a2p-10dlc" className="text-sm text-[#0E9BF0] hover:underline">What Is A2P 10DLC? →</Link>
                <Link href="/blog/a2p-10dlc-fees-explained" className="text-sm text-[#0E9BF0] hover:underline">A2P 10DLC Fees →</Link>
                <Link href="/blog/gohighlevel-pricing" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Pricing →</Link>
                <Link href="/blog/gohighlevel-for-home-services" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel for Home Services →</Link>
                <Link href="/blog/gohighlevel-for-dentists" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel for Dentists →</Link>
                <Link href="/blog/gohighlevel-for-real-estate" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel for Real Estate →</Link>
              </div>
            </div>

            {/* Final CTA */}
            <div className="bg-gradient-to-br from-[#0B1628] to-[#1C2E4A] rounded-2xl p-8 text-center relative overflow-hidden my-12">
              <div className="relative z-10">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3">Check which of the ten components you already have.</h3>
                <p className="text-white/60 text-sm mb-6 max-w-md mx-auto">
                  If the gaps are small, fix them yourself. If the setup is bigger, have your setup reviewed before you build more.
                </p>
                <Link href="/services/hire-gohighlevel-experts" className="inline-flex items-center gap-2 bg-[#F8D000] text-[#0B1421] font-bold px-6 py-3 rounded-lg hover:bg-[#FFE44D] transition-all hover:shadow-lg hover:scale-105">
                  Hire GoHighLevel Experts
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Author / Verification Section */}
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-5 my-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
                  <img
                    src="/web-app-manifest-192x192.png"
                    alt="GHL Scale Up"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#1A2236]">GHL Scale Up Team</div>
                  <div className="text-xs text-[#5C6880]">GoHighLevel expert agency · 5+ years GHL experience · 200+ systems built globally</div>
                </div>
              </div>
              <p className="text-xs text-[#5C6880] leading-relaxed">
                Facts from HighLevel documentation and FCC rules, checked November 2026. HighLevel changes features and default settings from time to time, so confirm current details in your account before committing. This article is general information, not legal advice.
              </p>
              <Link href="/" className="text-[#0E9BF0] text-xs hover:underline mt-2 inline-block">ghlscaleup.com</Link>
            </div>
          </main>
        </div>
      </div>

      {/* Progress Bar Script */}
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