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
    q: 'Is GoHighLevel Voice AI free with my HighLevel plan?',
    a: "No. Voice AI is not included in HighLevel's $97, $297 or $497 platform plans. A sub-account pays for it per minute or through an AI Employee plan (Growth at $50 or Unlimited at $97 a month), and phone charges are billed separately on top.",
  },
  {
    q: 'How much does GoHighLevel Voice AI cost per minute?',
    a: 'The AI side costs $0.06 to $0.215 a minute for traditional voices, plus language-model tokens, or $0.10 to $0.20 a minute for speech-to-speech models. Phone minutes are added on top: $0.01165 a minute for inbound calls to a US local number and $0.0166 a minute for outbound calls.',
  },
  {
    q: 'Does AI Employee Unlimited cover outbound calls?',
    a: "Yes, according to HighLevel's most recent documents (November 2026), which say Unlimited covers inbound, outbound and widget Voice AI, subject to fair use. One older pricing guide line mentions only inbound, so confirm in your AI Suite if outbound volume is a large part of your plan.",
  },
  {
    q: 'Are phone charges included in AI Employee Unlimited?',
    a: 'No. Unlimited covers the AI portion of the call only. Phone numbers and call minutes are billed separately on every plan.',
  },
  {
    q: 'Do I pay for unanswered calls?',
    a: 'On the phone side, HighLevel says that if nobody picks up and no voicemail is left, "you are generally not charged for this call", with some restrictions depending on the call outcome and type. HighLevel does not publish how the AI side bills very short or unanswered calls.',
  },
  {
    q: 'How are Voice AI calls rounded?',
    a: 'Phone charges are billed in full minutes, with any partial minute rounded up, so a 70-second call is billed as two phone minutes. HighLevel does not publish the billing increment for AI minutes.',
  },
  {
    q: 'Can agencies mark up Voice AI for clients?',
    a: "Yes, if the agency is on the $497-a-month plan. That plan is required to rebill AI Employee usage, and agencies can charge either a fixed rate per Voice AI minute or a markup on HighLevel's cost. On the $297 plan, phone usage can be rebilled without markup.",
  },
  {
    q: 'Is there a setup fee for Voice AI?',
    a: 'HighLevel does not list a setup fee for Voice AI. The setup cost is the time to plan, build and test the agent, done by your own team or a partner you hire.',
  },
];

export default function GHLVoiceAIPricingClient() {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = [
      'four-parts',
      'platform-vs-plan',
      'per-minute-pricing',
      'traditional-voice',
      'speech-to-speech',
      'which-option',
      'not-published',
      'included-plans',
      'growth-run-out',
      'which-cheaper',
      'inbound-outbound',
      'phone-costs',
      'setup-cost',
      'real-examples',
      'budget-for-agencies',
      'what-affects-total',
      'worth-the-cost',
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
    { id: 'four-parts', title: 'The Four Parts of a GoHighLevel Voice AI Bill' },
    { id: 'platform-vs-plan', title: 'Platform subscription vs AI Employee plan' },
    { id: 'per-minute-pricing', title: 'GoHighLevel Voice AI Per-Minute Pricing Explained' },
    { id: 'traditional-voice', title: 'Traditional Voice AI' },
    { id: 'speech-to-speech', title: 'Speech-to-Speech Models' },
    { id: 'which-option', title: 'Which Voice AI Option Costs Less?' },
    { id: 'not-published', title: 'What HighLevel Does Not Publish About AI Billing' },
    { id: 'included-plans', title: 'Is Voice AI Included in Your HighLevel Subscription? AI Employee Plans Compared' },
    { id: 'growth-run-out', title: 'What Happens When Growth Plan Minutes Run Out?' },
    { id: 'which-cheaper', title: 'Pay-per-Use vs Growth vs Unlimited: Which Is Cheaper?' },
    { id: 'inbound-outbound', title: 'Inbound vs Outbound GoHighLevel Voice AI Costs' },
    { id: 'phone-costs', title: 'Phone and Other Costs Beyond the Per-Minute AI Rate' },
    { id: 'setup-cost', title: 'How Much Does It Cost to Set Up a GoHighLevel Voice AI Agent?' },
    { id: 'real-examples', title: 'Real Monthly Cost Examples at 100, 500, 1,000 and 5,000 Minutes' },
    { id: 'budget-for-agencies', title: 'What Should Agencies Budget and Charge for GoHighLevel Voice AI?' },
    { id: 'what-affects-total', title: 'What Affects Your Total GoHighLevel Voice AI Cost?' },
    { id: 'worth-the-cost', title: 'Is GoHighLevel Voice AI Worth the Cost?' },
    { id: 'faq', title: 'Frequently Asked Questions' },
  ];

  const fourLayersTable = [
    { layer: '1. HighLevel platform subscription', who: 'HighLevel charges the agency (or a business with its own account)', how: 'Fixed monthly plan: $97, $297 or $497 a month', included: 'No. Voice AI is a usage-based feature on every plan' },
    { layer: '2. AI usage or AI Employee plan', who: 'HighLevel, paid from the Agency Wallet; the agency may rebill the client', how: 'Pay-per-use per minute, or a monthly AI Employee plan per sub-account', included: 'Growth includes 100 Voice AI minutes; Unlimited includes Voice AI under fair use' },
    { layer: '3. Phone System charges', who: 'HighLevel for LC Phone (from the Agency Wallet), or Twilio if you use your own Twilio numbers', how: 'Monthly number fee plus per-minute call charges, billed in full minutes', included: 'No. Phone charges apply on every AI Employee plan' },
    { layer: '4. Setup and ongoing management', who: 'Your own team, or an agency or freelancer you hire', how: 'Time and expertise; HighLevel publishes no setup fee', included: 'No' },
  ];

  const traditionalVoiceTable = [
    { voice: 'OpenAI TTS-1, GPT-4o Mini TTS', tts: '$0.015', engine: '$0.045', rate: '$0.060' },
    { voice: 'Cartesia Sonic 3, Sonic 3 Latest', tts: '$0.015', engine: '$0.045', rate: '$0.060' },
    { voice: 'ElevenLabs Flash V2.5, Flash V2', tts: '$0.035', engine: '$0.045', rate: '$0.080' },
    { voice: 'ElevenLabs Multilingual V2', tts: '$0.050', engine: '$0.045', rate: '$0.095' },
    { voice: 'ElevenLabs V4 Turbo', tts: '$0.070', engine: '$0.045', rate: '$0.115' },
    { voice: 'ElevenLabs V3, V4', tts: '$0.170', engine: '$0.045', rate: '$0.215' },
  ];

  const speechTable = [
    { provider: 'Google', model: 'Gemini 3.8 Live', rate: '$0.10' },
    { provider: 'Google', model: 'Gemini 3.1 Flash Live Preview', rate: '$0.10' },
    { provider: 'OpenAI', model: 'GPT Live 1', rate: '$0.12' },
    { provider: 'OpenAI', model: 'GPT Realtime 2, GPT Realtime 2.1', rate: '$0.20' },
  ];

  const compareOptionsTable = [
    { option: 'Traditional, OpenAI or Cartesia voice', rate: '$0.060/min', thousand: '$60.00', tokens: 'Yes' },
    { option: 'Speech-to-speech, Gemini Live', rate: '$0.10/min', thousand: '$100.00', tokens: 'No' },
    { option: 'Traditional, ElevenLabs V3/V4 voice', rate: '$0.215/min', thousand: '$215.00', tokens: 'Yes' },
  ];

  const plansTable = [
    { option: 'Pay-per-use', price: 'No monthly fee', who: 'All sub-accounts', included: 'None. Every minute billed at the rates above', fairUse: 'Not applicable', phone: 'Extra' },
    { option: 'AI Employee Starter', price: '$20/month', who: 'Only agencies on the $497/month Founder plan', included: 'None. Voice AI billed at pay-per-use rates', fairUse: 'Not applicable', phone: 'Extra' },
    { option: 'AI Employee Growth', price: '$50/month', who: 'Eligible sub-accounts on any agency plan', included: '100 AI Agent minutes a month, shared by inbound, outbound and widget use', fairUse: 'Not applicable', phone: 'Extra' },
    { option: 'AI Employee Unlimited', price: '$97/month', who: 'Eligible sub-accounts on any agency plan', included: 'Unlimited inbound, outbound and widget Voice AI', fairUse: "Subject to fair use under HighLevel's Terms of Service", phone: 'Extra' },
  ];

  const ppuVsPlansTable = [
    { minutes: '100', ppu: '$6.00', growth: '$50.00', unlimited: '$97.00' },
    { minutes: '500', ppu: '$30.00', growth: '$74.00', unlimited: '$97.00' },
    { minutes: '1,000', ppu: '$60.00', growth: '$104.00', unlimited: '$97.00' },
    { minutes: '1,617', ppu: '$97.02', growth: '$141.02', unlimited: '$97.00' },
    { minutes: '5,000', ppu: '$300.00', growth: '$344.00', unlimited: '$97.00' },
  ];

  const breakEvenTable = [
    { voice: 'OpenAI or Cartesia voice', rate: '$0.060 + tokens', minutes: 'About 1,617 minutes' },
    { voice: 'ElevenLabs Flash', rate: '$0.080 + tokens', minutes: 'About 1,213 minutes' },
    { voice: 'Gemini Live (speech-to-speech)', rate: '$0.10', minutes: '970 minutes' },
    { voice: 'GPT Live 1 (speech-to-speech)', rate: '$0.12', minutes: 'About 808 minutes' },
    { voice: 'GPT Realtime 2 / 2.1 (speech-to-speech)', rate: '$0.20', minutes: '485 minutes' },
    { voice: 'ElevenLabs V3 / V4', rate: '$0.215 + tokens', minutes: 'About 451 minutes' },
  ];

  const inboundOutboundTable = [
    { charge: 'AI usage', inbound: 'Same per-minute rate, or plan allowance', outbound: 'Same per-minute rate, or plan allowance' },
    { charge: 'Phone minutes (LC Phone)', inbound: '$0.01165/min to a local number; $0.0198/min to a toll-free number', outbound: '$0.0166/min' },
    { charge: 'Phone billing increment', inbound: 'Full minutes, partial minutes rounded up', outbound: 'Full minutes, partial minutes rounded up' },
    { charge: 'Answering machine detection', inbound: 'Not normally used', outbound: '$0.0075 per call, if used' },
    { charge: 'Voicemail drops', inbound: 'Not applicable', outbound: '$0.0180/min, if used' },
    { charge: 'Unanswered calls', inbound: 'Not applicable', outbound: '"Generally not charged" on the phone side if no one answers and no voicemail is left; "some restrictions may apply"' },
    { charge: 'Transfer to a person', inbound: 'May add a forwarded or outgoing call leg (Voice AI transfer billing not published)', outbound: 'May add a call leg (not published)' },
  ];

  const lcPhoneTable = [
    { item: 'Local phone number', rate: '$1.15/month' },
    { item: 'Toll-free phone number', rate: '$2.15/month' },
    { item: 'Inbound call to a local number', rate: '$0.01165/min ($0.00765 incoming + $0.004 client minutes; both legs are billed)' },
    { item: 'Inbound call to a toll-free number', rate: '$0.0198/min' },
    { item: 'Outbound call', rate: '$0.0166/min ($0.0126 outbound + $0.004 client minutes)' },
    { item: 'Inbound call forwarded to a US number', rate: '$0.02/min' },
    { item: 'Billing increment', rate: '"Calls are billed in full minutes, any partial minute rounds up."' },
  ];

  const setupSteps = [
    'Discovery and call-flow planning: what the agent should handle, what it must never answer, when it should transfer and what counts as a successful call.',
    'Agent configuration: instructions, greeting, tone, guardrails and conversation goals.',
    'Knowledge base preparation: collecting and cleaning the services, prices, policies and FAQs the agent can quote. Poor source content is the most common cause of poor answers.',
    'Voice and model selection: testing options for quality, speed and cost, as covered above.',
    'Calendar and CRM actions: booking appointments, updating contacts, tagging and triggering workflows.',
    'Call transfers and routing: who gets transferred, when, and what happens out of hours.',
    'Outbound campaign requirements: contact lists, consent, compliance checks, calling windows, voicemail handling and retry logic.',
    'Testing and refinement: scripted test calls, edge cases and adjustments after the first real calls.',
    'Handover and ongoing monitoring: training the client’s team, reviewing transcripts, tuning prompts and watching usage costs.',
  ];

  const aiCostTable = [
    { minutes: '100', openai: '$6.00', flash: '$8.00', v3v4: '$21.50', gemini: '$10.00', gptLive1: '$12.00', gptRealtime: '$20.00' },
    { minutes: '500', openai: '$30.00', flash: '$40.00', v3v4: '$107.50', gemini: '$50.00', gptLive1: '$60.00', gptRealtime: '$100.00' },
    { minutes: '1,000', openai: '$60.00', flash: '$80.00', v3v4: '$215.00', gemini: '$100.00', gptLive1: '$120.00', gptRealtime: '$200.00' },
    { minutes: '5,000', openai: '$300.00', flash: '$400.00', v3v4: '$1,075.00', gemini: '$500.00', gptLive1: '$600.00', gptRealtime: '$1,000.00' },
  ];

  const phoneCostTable = [
    { minutes: '100', local: '$1.17', tollFree: '$1.98', outbound: '$1.66' },
    { minutes: '500', local: '$5.83', tollFree: '$9.90', outbound: '$8.30' },
    { minutes: '1,000', local: '$11.65', tollFree: '$19.80', outbound: '$16.60' },
    { minutes: '5,000', local: '$58.25', tollFree: '$99.00', outbound: '$83.00' },
  ];

  const scenariosTable = [
    { scenario: '1. Small business, one inbound AI receptionist', assumptions: '150 calls × 3 min = 450 min; OpenAI/Cartesia voice; pay-per-use; 1 local number', ai: '450 × $0.06 = $27.00', phone: '450 × $0.01165 = $5.24 + $1.15 = $6.39', total: '$33.39 + tokens' },
    { scenario: '2. Agency, Voice AI for one client', assumptions: '1,000 inbound min; Gemini Live; 1 local number', ai: 'Pay-per-use $100.00, or Unlimited $97.00', phone: '$11.65 + $1.15 = $12.80', total: '$112.80 pay-per-use or $109.80 on Unlimited' },
    { scenario: '3. Agency, ten client sub-accounts', assumptions: '10 × 500 inbound min; OpenAI/Cartesia voice; 1 local number each', ai: 'Pay-per-use 10 × $30 = $300.00 (Growth would be $740.00; Unlimited $970.00)', phone: '10 × ($5.83 + $1.15) = $69.80', total: '$369.80 + tokens on pay-per-use' },
    { scenario: '4. Business handling 5,000 inbound minutes', assumptions: '5,000 min; 1 local number', ai: 'Unlimited $97.00; pay-per-use $300.00 (OpenAI/Cartesia) or $1,075.00 (ElevenLabs V3/V4)', phone: '$58.25 + $1.15 = $59.40', total: '$156.40 on Unlimited; $359.40 + tokens or $1,134.40 + tokens on pay-per-use' },
  ];

  const totalCostFactors = [
    'Voice and model choice: the biggest lever on pay-per-use. The same 5,000 minutes cost $300 or $1,075 in AI usage depending on the voice (before tokens).',
    'Call volume and call length: every extra minute adds AI and phone cost. A rambling agent that takes four minutes to book what could take two doubles both.',
    'Inbound vs outbound mix: outbound phone minutes cost more ($0.0166 vs $0.01165 per minute) and come with optional extras such as answering machine detection.',
    'Number of outbound attempts: you pay for attempts that reach voicemail or are cut short, not only for conversations.',
    'Short calls and rounding: phone minutes always round up to the next full minute.',
    'Transfers and forwarding: a forwarded leg to a US number is billed at $0.02 a minute, and HighLevel does not publish how AI minutes behave after a Voice AI transfer.',
    'Recording and storage: small per-minute charges that grow with the size of your archive.',
    'LLM token usage: long instructions and large knowledge bases mean more tokens per call on traditional voices.',
    'Plan selection: a sub-account on the wrong plan can cost several times what it needs to (Table 6).',
    'Country and destination: non-US phone rates are different, and several international rates changed on 13 October 2026.',
  ];

  const worthCostChecklist = [
    'Monthly call volume: how many calls you receive or need to make, and how long they last. This sets the AI and phone cost.',
    'Missed calls: how many calls go unanswered today, and what one booked appointment is worth to you.',
    'After-hours enquiries: whether a meaningful share of calls arrive when nobody can answer.',
    'Existing staffing: what your current reception cover costs you and what it already handles well. Only you know that figure.',
    'Appointment booking: whether calls mostly end in a booking the agent can complete in your calendar.',
    'Budget predictability: whether a fixed cost (Unlimited plus a spending limit) matters more than the lowest possible cost.',
    'Inbound or outbound: outbound campaigns have more costs and more compliance work than an inbound receptionist.',
  ];

  const sources = [
    'HighLevel, AI Product Pricing, modified 23 November 2026.',
    'HighLevel, AI Employee: Access, Rebilling and Reselling, modified 14 November 2026.',
    'HighLevel, HighLevel Pricing Guide, modified 29 October 2026.',
    'HighLevel, Phone System (LC Phone) Pricing & Billing Guide, modified 12 October 2026.',
    'HighLevel, Voice Pricing Updates, effective 13 October 2026.',
    'HighLevel, AI Usage Limits, modified 22 September 2026.',
    'HighLevel, Overview of Voice AI Agents, modified 17 September 2026.',
    'HighLevel, Pricing, read 3 December 2026.',
  ];

  const ProjectHelpCard = () => (
    <div className="bg-[#0B1628] rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#2A3F5F]">
      <div className="text-xl font-bold text-white mb-2 flex justify-center">Project Help</div>
      <p className="text-[15px] text-white/60 leading-relaxed mb-4">Get quick guidance for your Voice AI setup.</p>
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
          <span className="text-[#1A2236] font-medium">GoHighLevel Voice AI Pricing</span>
        </div>
      </nav>

      <section className="bg-[#0B1628] py-12 md:py-[72px] px-4 md:px-6 relative overflow-hidden">
        <div className="absolute -top-[120px] -right-[120px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(14,155,240,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute -bottom-[80px] -left-[80px] w-[360px] h-[360px] bg-[radial-gradient(circle,rgba(37,201,125,0.08)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">AI</span>
            <span className="bg-[rgba(37,201,125,0.15)] text-[#25C97D] text-[11px] font-semibold px-2.5 py-1 rounded-full">Voice AI</span>
            <span className="bg-[rgba(248,208,0,0.15)] text-[#F8D000] text-[11px] font-semibold px-2.5 py-1 rounded-full">Pricing</span>
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">2026</span>
          </div>

          <h1 className="text-[clamp(28px,6vw,46px)] font-extrabold leading-[1.2] md:leading-[1.15] text-white mb-4 md:mb-5 tracking-[-0.02em]">
            How Much Does GoHighLevel Voice AI Cost? Per-Minute Pricing and Real Setup Costs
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
              GoHighLevel Voice AI is not included in a HighLevel subscription. Each sub-account pays for the AI side either per minute (from $0.06 a minute with the cheapest traditional voice plus language-model tokens, or $0.10 to $0.20 a minute with a speech-to-speech model) or through an AI Employee plan ($50 a month with 100 minutes, or $97 a month for unlimited Voice AI under fair use). Phone charges from LC Phone or Twilio are always billed on top, and the HighLevel platform subscription and any setup work are separate again.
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
              href="#four-parts"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20"
            >
              Jump to the Four Parts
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
                  src="/blog/gohighlevel-voice-ai-pricing.png"
                  alt="Diagram of the costs in a GoHighLevel Voice AI call: phone minutes, AI usage and optional transfer leg"
                  width={1600}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
              </div>
              <div className="bg-[#F8F9FB] px-4 py-2.5 text-xs text-[#5C6880] border-t border-[#DDE1E9] flex items-center gap-2">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Diagram of the costs in a GoHighLevel Voice AI call: phone minutes, AI usage and optional transfer leg</span>
              </div>
            </div>

            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Prices checked: 3 December 2026 against HighLevel&rsquo;s own help articles and pricing page (sources are linked throughout and listed at the end). All rates are in US dollars and the phone rates are for the US and Canada.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              GoHighLevel Voice AI is not included in a HighLevel subscription. Each sub-account pays for the AI side either per minute (from $0.06 a minute with the cheapest traditional voice plus language-model tokens, or $0.10 to $0.20 a minute with a speech-to-speech model) or through an AI Employee plan ($50 a month with 100 minutes, or $97 a month for unlimited Voice AI under fair use). Phone charges from LC Phone or Twilio are always billed on top, and the HighLevel platform subscription and any setup work are separate again.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Put simply, a monthly Voice AI budget has four parts:
            </p>
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-4">
              <p className="text-sm text-[#1A2236]">
                <strong>Monthly Voice AI cost</strong> = HighLevel platform subscription + AI usage (or AI Employee plan) + phone numbers and call minutes + setup and ongoing management
              </p>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              GoHighLevel (GHL) Voice AI pricing confuses people because those four parts are billed in different ways, by different units, and sometimes to different people. An agency pays the platform subscription. AI usage and phone usage are drawn from the Agency Wallet and may be rebilled to the client. Setup is professional time, whether that is your own team or an implementation partner. This guide breaks down each part, recalculates the numbers at 100, 500, 1,000 and 5,000 minutes, and shows agencies how to budget across several client sub-accounts.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If you want to know what Voice AI does and how to build an agent, read our guide on{' '}
              <Link href="/blog/gohighlevel-voice-ai" className="text-[#0E9BF0] hover:underline">how to set up GoHighLevel Voice AI</Link>.{' '}
              This article is only about cost.
            </p>

            <h2 id="four-parts" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              The Four Parts of a GoHighLevel Voice AI Bill
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Most budgeting mistakes come from treating &ldquo;Voice AI&rdquo; as one line item. It is four, and only one of them is set by the Voice AI feature itself.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 1: The four cost layers (what each layer is, not a total)
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Cost layer</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Who charges it</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">How it is calculated</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Included in another plan?</th>
                  </tr>
                </thead>
                <tbody>
                  {fourLayersTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.layer}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.who}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.how}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.included}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="platform-vs-plan" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Platform subscription vs AI Employee plan: they are not the same thing
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              HighLevel&rsquo;s pricing page lists three agency plans: Starter at $97 a month, Unlimited at $297 a month and the $497-a-month plan, shown on the plan cards as Founder (some FAQ text on the same page calls it Pro or Agency Pro). These plans give the agency access to the platform. The page marks Voice AI and inbound and outbound calling with &ldquo;Usage based charges apply&rdquo;, so no platform plan includes Voice AI minutes.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              AI Employee plans are different. They are bought per sub-account, and they are what can cover Voice AI minutes. That is why searches such as &ldquo;97 297 497 AI Employee&rdquo; mix two separate price lists: $97, $297 and $497 are agency platform plans, while $20, $50 and $97 are AI Employee plans for individual sub-accounts. The $97 figure appears in both lists for different products.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If you are a business owner whose HighLevel account is provided by an agency, you do not pay HighLevel directly. You pay whatever your agency charges, which may include a markup on these costs. The underlying layers below are still what drive that price. For an overview of the platform plans themselves, see our breakdown of{' '}
              <Link href="/blog/gohighlevel-pricing" className="text-[#0E9BF0] hover:underline">HighLevel&rsquo;s platform plans</Link>.
            </p>

            <h2 id="per-minute-pricing" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              GoHighLevel Voice AI Per-Minute Pricing Explained
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              HighLevel&rsquo;s AI Product Pricing article (last modified 23 November 2026) says Voice AI costs depend on &ldquo;the voice technology, selected AI model, and usage duration&rdquo;. There are two pricing models, and which one applies depends on how the agent is configured.
            </p>

            <h3 id="traditional-voice" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">
              Traditional Voice AI: Voice Engine, Text-to-Speech and Language Models
            </h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              A traditional Voice AI call combines three separately priced parts:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Voice Engine:</strong> HighLevel&rsquo;s voice-call processing, charged per minute. The rate is $0.045 a minute for usage from 20 May 2026 onward.</li>
              <li><strong className="text-[#1A2236]">Text-to-speech (TTS):</strong> the voice that speaks to the caller, charged per minute at a rate that depends on the voice provider.</li>
              <li><strong className="text-[#1A2236]">Language model (LLM) tokens:</strong> the AI model that decides what to say. Tokens are the small units of text a model reads and writes, and they are charged per million tokens, not per minute.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              HighLevel&rsquo;s formula for a pay-per-use call is: call minutes &times; (Voice Engine rate + TTS rate) + LLM token cost + any Phone System charges.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 2: Traditional Voice AI per-minute rates (AI usage only, before LLM tokens and phone charges)
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Voice (TTS) option</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">TTS rate</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">+ Voice Engine</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">AI rate per minute before tokens</th>
                  </tr>
                </thead>
                <tbody>
                  {traditionalVoiceTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.voice}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.tts}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.engine}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.rate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Source: HighLevel AI Product Pricing, modified 23 Nov 2026. Rates checked 3 Dec 2026.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              HighLevel&rsquo;s own worked example is a 10-minute call using OpenAI TTS: $0.45 for the Voice Engine (10 &times; $0.045) plus $0.15 for TTS (10 &times; $0.015) equals $0.60, &ldquo;before LLM token usage and Phone System charges.&rdquo;
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The language model is priced per million tokens. For example, GPT-5 Mini and Gemini 3.1 Flash are listed at $0.25 per million tokens and GPT-4.1 at $2.00 per million. These look tiny, but you cannot turn them into a reliable per-minute figure, because HighLevel does not publish how many tokens a typical minute of conversation uses. Token use depends on the length of your agent&rsquo;s instructions, the size of the knowledge base it draws on, how much the caller says and how many actions the agent takes. Treat tokens as an extra cost you measure during testing, not one you can predict from a rate card.
            </p>

            <h3 id="speech-to-speech" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">
              Speech-to-Speech Models and Their Per-Minute Rates
            </h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Speech-to-speech models listen and reply in audio directly, instead of converting speech to text, running a language model and converting the answer back to speech. HighLevel charges them a single per-minute rate, with no separate Voice Engine, TTS or token line.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 3: Speech-to-speech Voice AI rates (AI usage only, before phone charges)
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Provider</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Model</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">AI rate per minute</th>
                  </tr>
                </thead>
                <tbody>
                  {speechTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.provider}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.model}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.rate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Source: HighLevel AI Product Pricing, modified 23 Nov 2026. HighLevel notes that agent prompts are capped at 15K tokens on these models; the cap applies to the agent&rsquo;s instructions, not to call length.
            </p>

            <h3 id="which-option" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Which Voice AI Option Costs Less?</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              On AI usage alone, the cheapest option is a traditional agent using an OpenAI or Cartesia voice at $0.06 a minute, but that figure excludes LLM tokens. A Gemini speech-to-speech model costs $0.10 a minute with no separate token charge, so its cost is easier to predict. Premium ElevenLabs V3 or V4 voices are the most expensive at $0.215 a minute before tokens, more than three and a half times the cheapest traditional option.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 4: Cost of the same 1,000 minutes on three common choices (AI usage only, before phone charges)
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Option</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Rate</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">1,000 minutes</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Tokens extra?</th>
                  </tr>
                </thead>
                <tbody>
                  {compareOptionsTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.option}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.rate}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.thousand}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.tokens}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Price is only one factor. Voice quality, response speed, how natural interruptions feel, language support and how well the agent follows your instructions all matter, and they vary by use case. A booking line for a busy clinic and an outbound reactivation campaign may justify different choices. The practical approach is to test two or three options on real call scripts in a test sub-account and compare cost per call in the AI Usage dashboard, not just the rate card.
            </p>

            <h2 id="not-published" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What HighLevel Does Not Publish About AI Billing
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              When we checked HighLevel&rsquo;s AI pricing documentation on 3 December 2026, we found no published answer to several questions that affect your bill:
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Billing increment for AI minutes.</strong> The phone side is billed in full minutes, rounded up. HighLevel does not say whether AI minutes are billed per second or rounded, so do not assume they round the same way.</li>
              <li><strong className="text-[#1A2236]">Minimum charge per call</strong> and how very short or failed calls are billed on the AI side.</li>
              <li><strong className="text-[#1A2236]">What happens after a transfer.</strong> HighLevel does not state whether AI minutes stop when the agent transfers the caller to a person, or which extra phone legs a Voice AI transfer creates.</li>
              <li><strong className="text-[#1A2236]">Tokens per minute for traditional Voice AI,</strong> which is why token cost cannot be estimated per minute.</li>
              <li><strong className="text-[#1A2236]">Exact fair-use thresholds for the Unlimited plan.</strong></li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The reliable way to fill these gaps for your own setup is to measure. Run a batch of test calls of known length, including a short hang-up, a transfer and, for outbound, a voicemail, then compare the call lengths with the charges shown in the AI Usage dashboard and in the Agency Wallet&rsquo;s phone transactions.
            </p>

            <h2 id="included-plans" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Is Voice AI Included in Your HighLevel Subscription? AI Employee Plans Compared
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              No. AI Product Pricing states that Voice AI &ldquo;is not included for agency or sub-account users without an eligible AI Employee subscription&rdquo;, and that usage &ldquo;is billed at pay-per-use rates unless covered by an AI Employee plan&rdquo;. This is where GoHighLevel AI Employee pricing affects your Voice AI cost.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 5: AI Employee plans compared for Voice AI (per sub-account; phone charges are extra on every plan)
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Option</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Price</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Who can use it</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Voice AI included</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Fair use</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Phone charges</th>
                  </tr>
                </thead>
                <tbody>
                  {plansTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.option}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.price}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.who}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.included}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.fairUse}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Sources: AI Product Pricing (23 Nov 2026); AI Employee: Access, Rebilling and Reselling (14 Nov 2026); HighLevel Pricing Guide (29 Oct 2026).
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Growth and Unlimited also include allowances for other AI Employee features, such as Conversation AI and Reviews AI. We cover those in our guide to{' '}
              <Link href="/blog/gohighlevel-ai-employee" className="text-[#0E9BF0] hover:underline">what else the AI Employee plans include</Link>.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">Does Unlimited cover outbound calls?</strong> HighLevel&rsquo;s two most recent documents say yes: the AI Employee rebilling article (14 November 2026) says Unlimited &ldquo;includes unlimited Voice AI for inbound calls, outbound calls, and the Voice AI widget, subject to fair use&rdquo;, and AI Product Pricing measures minutes &ldquo;with inbound, outbound, and widget usage combined&rdquo;. An older line in the Pricing Guide (29 October 2026) refers only to &ldquo;Voice AI (Inbound)&rdquo; being covered. We follow the newer documents, but if outbound campaigns are central to your budget, confirm coverage in your own AI Suite before relying on it.
            </p>

            <h2 id="growth-run-out" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What Happens When Growth Plan Minutes Run Out?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              When a sub-account uses its 100 Growth minutes, &ldquo;additional usage is paused by default&rdquo;. In practice the Voice AI agent stops being covered until the next monthly allowance, unless the agency turns on Extra Usage in AI Suite. With Extra Usage enabled, further minutes are billed at the normal pay-per-use rates, subject to any spending limit set for that sub-account.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              This default protects budgets, but it can surprise a client whose receptionist goes quiet mid-month. Decide in advance which behaviour you want for each sub-account.
            </p>

            <h2 id="which-cheaper" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Pay-per-Use vs Growth vs Unlimited: Which Is Cheaper?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Whether usage-based or flat-rate Voice AI is cheaper depends on minutes per sub-account and the voice you choose. The maths is simple:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Pay-per-use:</strong> minutes &times; per-minute rate.</li>
              <li><strong className="text-[#1A2236]">Growth:</strong> $50 + (minutes above 100 &times; per-minute rate), with Extra Usage enabled.</li>
              <li><strong className="text-[#1A2236]">Unlimited:</strong> $97, regardless of minutes, within fair use.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 6: AI usage only, cheapest traditional voice at $0.06/min, per sub-account (excludes LLM tokens and all phone charges)
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Minutes a month</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Pay-per-use</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Growth ($50, 100 min included)</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Unlimited ($97)</th>
                  </tr>
                </thead>
                <tbody>
                  {ppuVsPlansTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.minutes}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.ppu}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.growth}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.unlimited}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 7: Break-even between pay-per-use and the $97 Unlimited plan (AI usage only, per sub-account)
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Voice or model</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Pay-per-use rate</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Break-even ($97 &divide; rate)</th>
                  </tr>
                </thead>
                <tbody>
                  {breakEvenTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.voice}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.rate}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.minutes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              For traditional voices, the true break-even is somewhat lower than shown, because pay-per-use also pays for LLM tokens and Unlimited covers them. Phone charges are the same under every option, so they do not change the break-even point.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3"><strong className="text-[#1A2236]">What the numbers show:</strong></p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Low volume (a few hundred minutes or less per sub-account): pay-per-use is the cheapest way to run Voice AI.</li>
              <li>High volume: Unlimited becomes cheaper once a sub-account passes the break-even point for its chosen voice, and it makes the AI line of the budget fixed.</li>
              <li>Growth, for Voice AI alone, never costs less than pay-per-use. Its 100 included minutes are worth $6.00 at the cheapest voice and $21.50 at the most expensive ElevenLabs voice, both well below the $50 fee. Above 100 minutes, overage is charged at the same pay-per-use rates, so Growth costs exactly $44.00 more than pay-per-use at the cheapest voice and $28.50 more at the ElevenLabs V3/V4 rate. Growth only beats pay-per-use when the per-minute rate is above $0.50, and no current Voice AI option is.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Growth can still be the right plan for reasons other than Voice AI minutes. If a sub-account also uses Conversation AI for chat and SMS, Reviews AI or other AI Employee features, the combined value of those allowances may justify $50. Growth is also cheaper than Unlimited below about 883 minutes a month at the cheapest voice (or about 570 minutes on Gemini Live). The decision should be made on the sub-account&rsquo;s whole AI use, not on voice minutes in isolation.
            </p>

            <h2 id="inbound-outbound" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Inbound vs Outbound GoHighLevel Voice AI Costs
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The AI side of a call is priced the same whether the agent answers or dials: HighLevel counts AI Agent minutes &ldquo;with inbound, outbound, and widget usage combined.&rdquo; What changes is the phone side, and outbound campaigns create extra costs that inbound calls do not.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 8: Inbound vs outbound charges per call (US/Canada; AI and phone charges shown separately)
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Charge</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Inbound Voice AI call</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Outbound Voice AI call</th>
                  </tr>
                </thead>
                <tbody>
                  {inboundOutboundTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.charge}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.inbound}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.outbound}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Sources: Phone System (LC Phone) Pricing &amp; Billing Guide, modified 12 Oct 2026; HighLevel Pricing Guide, modified 29 Oct 2026.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Full-minute rounding matters more for outbound. Every call is billed as at least one full phone minute. An outbound list produces many short calls: voicemail greetings, quick hang-ups and wrong numbers. A 20-second call costs the same phone minute as a 60-second one.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Budget outbound by attempts, not by conversations. Our team built a three-agent Voice AI system for a real estate client, including an outbound campaign agent. As published in the{' '}
              <Link href="/case-studies/real-estate-agent-rebuild" className="text-[#0E9BF0] hover:underline">real estate Voice AI case study</Link>, a 17-day reporting window showed 7,105 attempted calls, 5,471 connected calls, 1,339 answered by a person, 4,132 reaching voicemail, 466 with no answer and 1,168 failed for carrier or technical reasons. That case study does not report call minutes or costs, so we are not deriving a cost from it. The point it illustrates is structural: fewer than one in five attempts reached a person, so an outbound budget built only on expected conversations will understate the number of calls, phone minutes and AI minutes you pay for.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Compliance comes before cost. HighLevel runs compliance checks before Voice AI outbound calling can start, and outbound calling to consumers is regulated (for example, consent and calling-hour rules in the US). Budget time for consent records, calling windows and clear AI disclosure before the first campaign goes out. Callers should always be able to tell that they are speaking with an AI agent.
            </p>

            <h2 id="phone-costs" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Phone and Other Costs Beyond the Per-Minute AI Rate
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              These charges sit outside the AI rate card and outside AI Employee plans. They are where most &ldquo;surprise&rdquo; costs come from.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Phone Numbers and LC Phone Call Charges</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Voice AI &ldquo;only works on accounts using LC Phone or Twilio numbers&rdquo;, according to HighLevel&rsquo;s Overview of Voice AI Agents. With LC Phone, HighLevel bills phone usage from the Agency Wallet. HighLevel states that LC Phone &ldquo;pricing matches Twilio&rsquo;s rates&rdquo;; if you connect your own Twilio account, phone usage is billed under that Twilio account instead, at Twilio&rsquo;s rates, which this article does not cover.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 9: LC Phone rates relevant to Voice AI (phone costs only, US/Canada)
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">LC Phone item</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {lcPhoneTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.item}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.rate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Source: Phone System (LC Phone) Pricing &amp; Billing Guide, modified 12 Oct 2026. International rates are in country files on the same page; select international rates changed on 13 October 2026.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Phone charges still apply when AI usage is covered by a plan. HighLevel says &ldquo;Phone System charges are separate. A Voice AI call can therefore still create Phone System charges even when the Voice AI portion is covered by AI Employee Unlimited.&rdquo;
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">How rounding changes the phone bill.</strong> Suppose a receptionist agent takes 150 inbound calls a month that average 2 minutes 20 seconds. That is 350 minutes of actual talk time, but each call is billed as 3 phone minutes, so LC Phone bills 450 minutes: $5.24 instead of $4.08. The difference is small for inbound calls of normal length and larger for outbound lists with many short calls.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Call Recording, Storage and Transcription</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The Phone System guide lists call recording at $0.0025 a minute, recording storage at $0.0005 a minute per month for stored recordings, and call transcription at $0.024 a minute. Storage is charged on an ongoing basis for recordings you keep, so a long archive of recorded calls slowly adds to the monthly bill. HighLevel does not state whether a traditional Voice AI call also incurs the $0.024-a-minute phone transcription charge. Do not assume it does or does not; check the phone transactions for your test calls.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">SMS Follow-Ups and A2P 10DLC</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Voice calls on their own do not need A2P 10DLC registration. It becomes relevant when your Voice AI workflow sends text messages to US numbers, such as booking confirmations, follow-up links or missed-call texts. Then SMS charges and A2P registration fees apply. We explain those in detail in{' '}
              <Link href="/blog/a2p-10dlc-fees-explained" className="text-[#0E9BF0] hover:underline">A2P 10DLC fees for SMS follow-ups</Link>.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Workflow AI Actions and Other Add-Ons</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Workflows that run around a call can add small usage charges. HighLevel&rsquo;s premium Workflow AI actions (Decision Maker, Intent Detection, Summarize Text and Translate) cost $0.01 per execution and are &ldquo;billed separately at pay-per-use rates, regardless of the AI Employee subscription.&rdquo; If you work in healthcare, HighLevel lists a HIPAA compliance add-on at $297 a month on its pricing page. Whether you need it depends on whether your calls involve protected health information, which is a compliance decision to make with your own advisers, not a Voice AI setting.
            </p>

            <h2 id="setup-cost" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How Much Does It Cost to Set Up a GoHighLevel Voice AI Agent?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              HighLevel does not charge a separate setup fee for Voice AI; we found no setup fee in its pricing documentation. The real setup cost is the time and expertise needed to build an agent that answers correctly, books reliably and hands off cleanly. That is either your own team&rsquo;s time or a fee paid to an implementation partner, and it is separate from HighLevel&rsquo;s usage charges.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              We are not going to quote a &ldquo;typical&rdquo; setup price, because the range of work is wide and we have no reliable market data to publish. What we can do is show what drives the effort:
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              {setupSteps.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A single inbound receptionist with a small knowledge base and one calendar sits at the simple end. Multiple agents, outbound campaigns, custom actions and integrations sit at the complex end and take substantially more work.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If you would rather not build it yourself, GHL Scale Up offers a{' '}
              <Link href="/services/ai-voice-agent" className="text-[#0E9BF0] hover:underline">Voice AI setup service</Link>.{' '}
              For a broader view of how professional HighLevel work is priced, see{' '}
              <Link href="/blog/how-much-does-it-cost-to-hire-a-gohighlevel-expert" className="text-[#0E9BF0] hover:underline">what it costs to hire a GoHighLevel expert</Link>.
            </p>

            <h2 id="real-examples" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Real Monthly Cost Examples at 100, 500, 1,000 and 5,000 Minutes
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The tables below are illustrative calculations from HighLevel&rsquo;s published US/Canada rates, not HighLevel invoices. AI and phone charges are shown separately. They assume every call is a whole number of minutes, so real phone bills will be somewhat higher once each call is rounded up.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 10: Monthly AI usage cost on pay-per-use (AI only; excludes LLM tokens for traditional voices, phone charges, platform fees, tax and setup)
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Minutes a month</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">OpenAI/Cartesia ($0.06)</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">ElevenLabs Flash ($0.08)</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">ElevenLabs V3/V4 ($0.215)</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Gemini Live ($0.10)</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">GPT Live 1 ($0.12)</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">GPT Realtime ($0.20)</th>
                  </tr>
                </thead>
                <tbody>
                  {aiCostTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.minutes}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.openai}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.flash}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.v3v4}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.gemini}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.gptLive1}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.gptRealtime}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 11: Monthly LC Phone cost at the same volumes (phone only; excludes number fees, recording, transcription and tax)
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Minutes a month</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Inbound, local number ($0.01165)</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Inbound, toll-free ($0.0198)</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Outbound ($0.0166)</th>
                  </tr>
                </thead>
                <tbody>
                  {phoneCostTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.minutes}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.local}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.tollFree}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.outbound}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Add $1.15 a month for each local number or $2.15 for each toll-free number.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 font-bold text-[#1A2236]">Four illustrative scenarios</p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 12: Illustrative monthly usage totals (AI + phone + number fee only; excludes LLM tokens, platform subscription, recording, tax and setup unless stated)
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Scenario</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Assumptions</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">AI usage</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Phone (minutes + number)</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Illustrative monthly usage total</th>
                  </tr>
                </thead>
                <tbody>
                  {scenariosTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.scenario}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.assumptions}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.ai}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.phone}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3"><strong className="text-[#1A2236]">How to read these scenarios:</strong></p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li>Scenario 1 is the most affordable sensible setup for a small business: pay-per-use, the cheapest voice and one local number. Recording every call would add about $1.13 (450 &times; $0.0025), plus storage. If the business has its own HighLevel Starter plan, add $97 for the platform. If it is a client of an agency, it pays whatever the agency charges.</li>
              <li>Scenario 2 shows a client near the break-even point. At 1,000 minutes on Gemini Live, Unlimited saves $3 a month on AI usage and makes the cost predictable; at 900 minutes, pay-per-use would be cheaper.</li>
              <li>Scenario 3 answers a common agency question: at 500 minutes per client, pay-per-use is far cheaper than putting every client on a plan. Platform fees are shared across all clients, so they are not repeated per client here.</li>
              <li>Scenario 4 shows that at high volume, voice choice becomes the biggest cost lever on pay-per-use, and Unlimited caps the AI line. Unlimited is still subject to fair use, and the maximum AI spending limit HighLevel lets you set per sub-account is $1,000 a month, so a heavy pay-per-use sub-account can hit its limit.</li>
            </ul>

            <h2 id="budget-for-agencies" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What Should Agencies Budget and Charge for GoHighLevel Voice AI?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              For agencies, Voice AI is a per-client cost decision, not one account-wide setting. Each sub-account can be on pay-per-use or a different AI Employee plan, and each needs its own phone numbers.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">How billing flows from HighLevel to your clients</h3>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Plan selection is per sub-account.</strong> AI Employee plans are &ldquo;billed monthly per enabled location&rdquo; (HighLevel&rsquo;s term for a sub-account). Access and plans are managed from Agency View under AI Suite &rarr; Plans &amp; Limits.</li>
              <li><strong className="text-[#1A2236]">Usage is paid from the Agency Wallet.</strong> HighLevel says &ldquo;The Agency Wallet is used to pay for usage-based services,&rdquo; including the Phone System and AI usage. When the balance falls below your minimum, HighLevel automatically charges your card to refill it. Your agency carries these costs first, whether or not you rebill them.</li>
              <li><strong className="text-[#1A2236]">Which plans permit rebilling.</strong> Phone System rebilling without markup is available on the $297 and $497 plans; rebilling with markup is only on the $497 plan. To rebill AI Employee usage, the agency must be on the $497/month plan (called the Founder plan in HighLevel&rsquo;s pricing guide and the Founders Plan in the rebilling article).</li>
              <li><strong className="text-[#1A2236]">Fixed rate or markup.</strong> For Voice AI, agencies on an eligible plan can charge a fixed client-facing rate per Voice AI minute, or apply a multiplier or markup to HighLevel&rsquo;s underlying cost. HighLevel notes that &ldquo;fixed-rate rebilling does not change HighLevel&rsquo;s underlying agency charge&rdquo;: your agency still pays HighLevel&rsquo;s cost.</li>
              <li><strong className="text-[#1A2236]">SaaS Mode.</strong> When AI Employee is included in a SaaS plan, agencies can now choose an explicit Starter, Growth or Unlimited tier for that plan. See our guide to{' '}
                <Link href="/blog/gohighlevel-saas-mode-setup" className="text-[#0E9BF0] hover:underline">setting AI Employee tiers in SaaS Mode</Link>{' '}
                for the wider SaaS setup.
              </li>
            </ul>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Spending limits and alerts</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              HighLevel&rsquo;s AI Usage Limits article (modified 22 September 2026) lets agencies set AI spending limits of up to $1,000 a month per sub-account and $500 a month per user, with alerts at 70%, 80%, 90% and 100%. HighLevel states that &ldquo;a sub-account is never billed past its limit&rdquo;, and usage already included in a plan does not count toward the limit. By default no spending limit is set, so set one deliberately for every client running Voice AI on pay-per-use or with Extra Usage enabled.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">A method for pricing Voice AI to clients</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              How much should a marketing agency expect to pay for an AI voice agent? Use the four layers above for each client, then add your own costs and margin:
            </p>
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-4">
              <p className="text-sm text-[#1A2236]">
                <strong>Client price</strong> = underlying HighLevel costs (AI usage or plan + phone + share of platform) + your monthly management time + recovery of implementation effort + your chosen margin
              </p>
            </div>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li>Estimate the client&rsquo;s monthly minutes from their call history, split into inbound and outbound.</li>
              <li>Pick the voice or model, then calculate AI cost on pay-per-use and on Unlimited (Tables 7 and 10).</li>
              <li>Add phone minutes, number fees, and recording if used (Tables 9 and 11), allowing for rounding.</li>
              <li>Add the time you will spend each month reviewing calls, tuning prompts and reporting.</li>
              <li>Decide whether setup is charged up front or recovered over a minimum term.</li>
              <li>Add your margin, and set a spending limit that protects you if usage spikes.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              We are deliberately not recommending a selling price. The right price depends on your market, the service level you promise and how much of the management work you take on.
            </p>

            <h2 id="what-affects-total" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What Affects Your Total GoHighLevel Voice AI Cost?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Why can Voice AI become expensive? Usually not because of one large charge, but because several small per-minute charges multiply with volume. These are the factors that move the total most:
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              {totalCostFactors.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <h2 id="worth-the-cost" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Is GoHighLevel Voice AI Worth the Cost?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              That depends on your call pattern, not on a generic savings figure. Voice AI is not automatically cheaper than a human receptionist, and the right comparison uses your own numbers. Work through this checklist:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {worthCostChecklist.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If you receive only a handful of calls a month, a simpler option may be enough. A{' '}
              <Link href="/blog/gohighlevel-missed-call-text-back" className="text-[#0E9BF0] hover:underline">missed-call text-back</Link>{' '}
              automation replies by SMS when a call is missed, and costs only SMS usage. Voice AI makes more sense when call volume, after-hours demand or booking value is high enough that answering every call properly changes results.
            </p>

            <h2 id="faq" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-6">
              Frequently Asked Questions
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
              Next Steps: Test Voice AI on a Small Budget First
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The most reliable GoHighLevel Voice AI budget comes from your own call data. Start Voice AI in one sub-account, choose a voice from the tables above, set an AI spending limit with alerts, and review the AI Usage dashboard and phone transactions after the first 50 calls. Compare actual minutes per call, token use and phone charges with your estimate, then decide whether pay-per-use or an AI Employee plan fits that sub-account.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If you would like help planning or building it, our team offers a{' '}
              <Link href="/services/ai-voice-agent" className="text-[#0E9BF0] hover:underline">Voice AI setup service</Link>{' '}
              for agencies and businesses on HighLevel. GHL Scale Up is a HighLevel implementation agency, so we have a commercial interest in this topic; the pricing above comes from HighLevel&rsquo;s own documentation, not from us. You can{' '}
              <Link href="/book-a-call" className="text-[#0E9BF0] hover:underline">book a free call</Link>{' '}
              to talk through your call volumes and setup.
            </p>

            <div className="mt-8 pt-6 border-t border-[#DDE1E9]">
              <h3 className="text-base font-bold text-[#1A2236] mb-2">Sources</h3>
              <p className="text-xs text-[#5C6880] italic mb-3">All HighLevel sources were checked on 3 December 2026.</p>
              <ul className="space-y-2 text-sm text-[#5C6880] list-disc list-inside">
                {sources.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-[#0B1628] to-[#1C2E4A] rounded-xl p-6 text-center my-6">
              <p className="text-white/80 text-sm mb-4 max-w-lg mx-auto">
                <strong className="text-white">Still have questions about GoHighLevel Voice AI pricing?</strong>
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
                <Link href="/blog/gohighlevel-voice-ai" className="text-sm text-[#0E9BF0] hover:underline">How to Set Up GoHighLevel Voice AI &rarr;</Link>
                <Link href="/blog/gohighlevel-ai-employee" className="text-sm text-[#0E9BF0] hover:underline">What AI Employee Plans Include &rarr;</Link>
                <Link href="/blog/gohighlevel-pricing" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Platform Plans &rarr;</Link>
                <Link href="/blog/gohighlevel-saas-mode-setup" className="text-sm text-[#0E9BF0] hover:underline">Setting AI Employee Tiers in SaaS Mode &rarr;</Link>
                <Link href="/blog/a2p-10dlc-fees-explained" className="text-sm text-[#0E9BF0] hover:underline">A2P 10DLC Fees for SMS Follow-Ups &rarr;</Link>
                <Link href="/blog/how-much-does-it-cost-to-hire-a-gohighlevel-expert" className="text-sm text-[#0E9BF0] hover:underline">Cost to Hire a GoHighLevel Expert &rarr;</Link>
                <Link href="/blog/gohighlevel-missed-call-text-back" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Missed Call Text Back &rarr;</Link>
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
                All HighLevel sources were checked on 3 December 2026. HighLevel updates its features and documentation often, so check the linked articles for the latest details. This article is general information, not legal advice.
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