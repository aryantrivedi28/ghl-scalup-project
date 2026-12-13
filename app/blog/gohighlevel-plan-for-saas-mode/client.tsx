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
    q: 'Can I use SaaS Mode on the GoHighLevel $297 plan?',
    a: 'No. SaaS Mode is only available on the $497/month Founder plan. The $297 Unlimited plan includes unlimited sub-accounts, a white-label desktop app, basic API access and at-cost usage rebilling, but not SaaS Configurator plans, self-service checkout or automated provisioning.',
  },
  {
    q: 'What is the cheapest GoHighLevel plan that lets me sell SaaS accounts?',
    a: 'The Founder plan at $497/month is the lowest self-serve plan that includes SaaS Mode. HighLevel offers a 14-day free trial on any plan, which you can use to test the SaaS Configurator before paying.',
  },
  {
    q: 'Is GoHighLevel SaaS Pro the same as Agency Pro and Founder?',
    a: 'Yes. They are names for the same $497/month plan. HighLevel renamed Agency Pro to Founder in November 2026, and some official HighLevel pages still say "SaaS Pro" or "Pro Plan". Existing Agency Pro customers moved to Founder automatically.',
  },
  {
    q: 'Can I start on Unlimited and upgrade to Founder later without losing client accounts?',
    a: 'You can upgrade from Unlimited to Founder at any time, and HighLevel prorates the charge. Founder includes everything in Unlimited, and HighLevel does not describe any change to existing sub-accounts on upgrade. Your existing clients will not be placed on SaaS plans automatically; you would move them yourself or with bulk SaaS activation.',
  },
  {
    q: 'What happens to SaaS clients if I downgrade from Founder?',
    a: 'HighLevel says you lose access to Founder-exclusive features, and that add-ons and phone numbers are not cancelled automatically. It does not document what happens to active SaaS subscriptions, payment-provider subscriptions or marked-up rebilling. Confirm with HighLevel support in writing before downgrading.',
  },
  {
    q: 'Can I mark up SMS and calls on the Unlimited plan?',
    a: 'No. Unlimited lets you rebill usage at cost. LC Phone and LC Email rebilling on Unlimited use a 1.05x multiplier that you cannot change, which HighLevel says is there to cover Stripe charges. Setting your own markup requires the Founder plan.',
  },
  {
    q: 'Do I need Stripe for GoHighLevel SaaS Mode?',
    a: "Not necessarily. SaaS V1 uses your agency's Stripe connection. SaaS V2 uses an Agency Sub-Account with a supported payment provider; HighLevel's SaaS FAQs list Stripe, NMI, Authorize.net and Square. Check HighLevel's current documentation for the provider you want to use.",
  },
  {
    q: 'How many sub-accounts does each GoHighLevel plan include?',
    a: "Unlimited and Founder include unlimited sub-accounts. Starter is limited: HighLevel's pricing page says three, while another HighLevel page says two, so confirm with HighLevel if the limit matters to you.",
  },
  {
    q: 'Is the white-label mobile app included in the $497 plan?',
    a: 'No. The white-label mobile app is a $497/month add-on on every self-serve plan, and is listed as included on Enterprise. The $49/month figure often quoted refers to the Branded Client Portal App, charged per sub-account.',
  },
];

export default function GHLPlanForSaaSModeClient() {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = [
      'short-answer',
      'names',
      'founder-launch',
      'what-is-saas-mode',
      'sub-accounts-vs-saas',
      'white-label-vs-saas',
      'configurator',
      'plans-compared',
      'prices',
      'unlimited',
      'rebilling-unlimited',
      'manual-selling',
      'founder-adds',
      'scenarios',
      'extra-200',
      'cost-beyond',
      'upgrade-downgrade',
      'readiness',
      'faq',
      'closing',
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
    { id: 'names', title: 'SaaS Pro, Agency Pro, Pro or Founder: Are These the Same Plan?' },
    { id: 'founder-launch', title: 'What Changed When HighLevel Launched the Founder Plan' },
    { id: 'what-is-saas-mode', title: 'What Is GoHighLevel SaaS Mode, and What Does It Actually Do?' },
    { id: 'sub-accounts-vs-saas', title: 'Client Sub-Accounts vs SaaS Accounts' },
    { id: 'white-label-vs-saas', title: 'White-Labelling vs SaaS Mode' },
    { id: 'configurator', title: 'SaaS Configurator and Automated Provisioning' },
    { id: 'plans-compared', title: 'Plans Compared for SaaS: Starter vs Unlimited vs Founder' },
    { id: 'prices', title: 'Current Monthly Prices and the Annual Pricing Conflict' },
    { id: 'unlimited', title: 'What Can You Do on the $297 Unlimited Plan Without SaaS Mode?' },
    { id: 'rebilling-unlimited', title: 'How Rebilling Works on Unlimited' },
    { id: 'manual-selling', title: 'Can You Sell GoHighLevel Access Manually on Unlimited?' },
    { id: 'founder-adds', title: 'What Does the $497 Founder Plan Add for SaaS Agencies?' },
    { id: 'scenarios', title: 'Which Plan Should You Choose? Four Practical Scenarios' },
    { id: 'extra-200', title: 'When Does the Extra $200 per Month Pay for Itself?' },
    { id: 'cost-beyond', title: 'What Does It Cost to Run SaaS Mode Beyond the $497 Plan?' },
    { id: 'upgrade-downgrade', title: 'Upgrading and Downgrading: What Happens to Your Clients?' },
    { id: 'readiness', title: 'Before You Upgrade: A SaaS Readiness Checklist' },
    { id: 'faq', title: 'Frequently Asked Questions' },
  ];

  const nameRows = [
    { name: 'Founder', where: 'The plan card on HighLevel\u2019s pricing page and HighLevel\u2019s help centre', status: 'Current name since November 2026' },
    { name: 'Agency Pro', where: 'Older HighLevel material, many third-party articles and the add-ons note on the pricing page', status: 'Former name' },
    { name: 'SaaS Pro', where: 'HighLevel\u2019s "How much is GoHighLevel?" page', status: 'Older marketing name, still live' },
    { name: 'Pro Plan', where: 'The FAQ on HighLevel\u2019s pricing page ("What is \u2018SaaS Mode\u2019 on the Pro Plan ($497/mo)?")', status: 'Informal name, still live' },
  ];

  const subAccountsVsSaasRows = [
    { aspect: 'Who creates it', regular: 'You, manually, inside your agency account', saas: 'HighLevel, automatically after the client pays (or you, by assigning a SaaS plan)' },
    { aspect: 'How the client pays you', regular: 'Through your own invoices, retainers or payment links', saas: 'Through a recurring SaaS plan connected to your payment provider' },
    { aspect: 'What features the client sees', regular: 'Whatever you switch on manually', saas: 'The features included in the plan they bought' },
    { aspect: 'Usage charges (calls, SMS, email)', regular: 'Paid from your agency wallet, or rebilled at cost if you set that up (Unlimited and Founder)', saas: 'Can be rebilled with your own markup (Founder only)' },
    { aspect: 'Available on', regular: 'Starter (limited number), Unlimited, Founder', saas: 'Founder only' },
  ];

  const plansRows = [
    { feature: 'SaaS Mode', starter: 'No', unlimited: 'No', founder: 'Yes ("SaaS mode with unlimited reselling")', source: 'Pricing page' },
    { feature: 'SaaS Configurator plans', starter: 'No', unlimited: 'No', founder: 'Yes', source: 'Rebilling and wallets guide ("$497 Plan Only")' },
    { feature: 'Automated sub-account provisioning after payment', starter: 'No', unlimited: 'No', founder: 'Yes', source: 'SaaS Configurator guide' },
    { feature: 'Bulk SaaS activation for existing sub-accounts', starter: 'No', unlimited: 'No', founder: 'Yes', source: 'Bulk SaaS Mode guide' },
    { feature: 'Client sub-accounts', starter: '3 (pricing page FAQ). Unconfirmed: another HighLevel page says 2', unlimited: 'Unlimited', founder: 'Unlimited', source: 'Pricing page; Founder plan help' },
    { feature: 'Users and contacts', starter: 'Unlimited', unlimited: 'Unlimited', founder: 'Unlimited', source: 'Pricing page' },
    { feature: 'White-label desktop app', starter: 'Not listed', unlimited: 'Yes', founder: 'Yes', source: 'Pricing page' },
    { feature: 'White-label mobile app', starter: 'Add-on, $497/mo', unlimited: 'Add-on, $497/mo', founder: 'Add-on, $497/mo (not included)', source: 'Pricing page (included on Enterprise)' },
    { feature: 'Usage rebilling at cost', starter: 'No', unlimited: 'Yes', founder: 'Yes', source: 'Rebilling and wallets guide' },
    { feature: 'Adjustable markup on rebilled usage', starter: 'No', unlimited: 'No (LC Phone and LC Email use a 1.05x multiplier you cannot change)', founder: 'Yes', source: 'Phone rebilling; Email rebilling' },
    { feature: 'AI Employee rebilling', starter: 'No', unlimited: 'No', founder: 'Yes', source: 'AI Product Pricing' },
    { feature: '$20 AI Employee Starter tier for sub-accounts', starter: 'No', unlimited: 'No', founder: 'Yes', source: 'AI Product Pricing' },
    { feature: 'API access', starter: 'Not stated', unlimited: 'Basic', founder: 'Advanced (includes Create Sub-Account)', source: 'Pricing page; How much is GoHighLevel?' },
    { feature: 'Usage charges (calls, SMS, email, AI)', starter: 'Apply', unlimited: 'Apply', founder: 'Apply', source: 'Pricing page' },
    { feature: '14-day free trial', starter: 'Yes', unlimited: 'Yes', founder: 'Yes', source: 'Pricing page' },
  ];

  const costRows = [
    { item: 'Founder subscription', price: '$497/month', included: 'n/a', usage: 'No', who: 'Agency (recovered through your SaaS plan prices)', setup: 'No' },
    { item: 'LC Phone numbers', price: 'US local $1.15/month; toll-free $2.15/month (source)', included: 'No', usage: 'Per number', who: 'Agency wallet, or client if rebilling is on', setup: 'Yes: LC Phone and rebilling settings' },
    { item: 'Calls', price: 'US outbound $0.0166/min; inbound $0.01165/min (source)', included: 'No', usage: 'Yes', who: 'Agency wallet, or client with your markup', setup: 'Yes: rebilling settings' },
    { item: 'SMS', price: '$0.00747 per segment, inbound or outbound (US) (source)', included: 'No', usage: 'Yes', who: 'Agency wallet, or client with your markup', setup: 'Yes: rebilling settings and A2P registration' },
    { item: 'LC Email', price: '$0.675 per 1,000 emails; domain warm-up free until 31 Dec 2026, then $0.59 per 1,000 warm-up emails from 1 Jan 2027 (source)', included: 'No', usage: 'Yes', who: 'Agency wallet, or client with your markup', setup: 'Yes: email rebilling settings' },
    { item: 'AI Employee and AI usage', price: 'AI Employee plans $20 (Founder agencies only), $50 or $97 per sub-account/month; Voice AI and other AI features also have pay-per-use rates (source)', included: 'No', usage: 'Yes (or per plan)', who: 'Agency, or client if AI Employee rebilling is on (Founder only)', setup: 'Yes' },
    { item: 'A2P 10DLC registration (US SMS)', price: 'One-time $22.50 (Sole Proprietor or Low Volume Standard) or $64 (High Volume Standard); $15 per additional campaign; monthly campaign fees $1.50 to $10 (source)', included: 'No', usage: 'Per client brand and campaign', who: 'Usually per client sub-account; HighLevel says these are pass-through charges with no HighLevel markup', setup: 'Yes: registration for each client that texts in the US' },
    { item: 'Payment processing (Stripe example)', price: '2.9% + $0.30 per successful US card charge; Stripe Billing lists 0.7% of subscription volume (source)', included: 'No', usage: 'Yes', who: 'Agency (comes out of what clients pay you)', setup: 'Yes: payment provider connection' },
    { item: 'White-label mobile app', price: '$497/month add-on; included on Enterprise (source)', included: 'No', usage: 'No', who: 'Agency', setup: 'Yes' },
    { item: 'Branded Client Portal App', price: '$49/month per sub-account (source)', included: 'No', usage: 'Per sub-account', who: 'Agency, or built into your plan price', setup: 'Yes' },
    { item: 'WhatsApp', price: '$10/month per sub-account plus conversation charges (source)', included: 'No', usage: 'Partly', who: 'Agency, or resold to client', setup: 'Yes' },
  ];

  const readinessItems = [
    'Confirm you need SaaS Mode. If you only need unlimited client accounts and branding, Unlimited may be enough.',
    'Choose your payment setup. HighLevel\u2019s SaaS Configurator guide describes two architectures: V1 uses your agency\u2019s Stripe connection; V2 uses an Agency Sub-Account with a supported payment provider (HighLevel\u2019s SaaS FAQs list Stripe, NMI, Authorize.net and Square). HighLevel describes them as separate billing architectures, and V1 subscriptions are not converted to V2 automatically, so choose deliberately.',
    'Plan your pricing tiers. Decide what each plan includes, its monthly (and, if offered, annual) price, any trial, and which features each tier unlocks.',
    'Prepare and test your snapshot. Every new SaaS account receives it automatically, so errors spread to every customer. Test it in a fresh sub-account first; our guide on how to test a GoHighLevel snapshot in a new sub-account explains how.',
    'Decide which usage costs clients will pay. Phone, SMS, email and AI: included in the plan price, passed through at cost, or rebilled with a markup.',
    'Configure rebilling and wallets. Clients need a valid payment method on file, or rebilling stays on hold. Set wallet auto-recharge thresholds.',
    'Set your failed-payment and suspension policy. The SaaS Configurator has an optional setting, "Suspend Sub-Accounts when their SAAS subscription fails", which pauses accounts whose subscription is cancelled, past due or incomplete (HighLevel guide). Decide whether to use it and what clients are told. Our guide to reducing churn in a GoHighLevel SaaS covers the retention side.',
    'Plan A2P registration for each client that will send SMS in the US.',
    'Plan onboarding and support. Who answers new customers, how they get trained, and how cancellations and data exports are handled.',
  ];

  const ProjectHelpCard = () => (
    <div className="bg-[#0B1628] rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#2A3F5F]">
      <div className="text-xl font-bold text-white mb-2 flex justify-center">Project Help</div>
      <p className="text-[15px] text-white/60 leading-relaxed mb-4">Get quick guidance on your SaaS Mode setup.</p>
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
          <span className="text-[#1A2236] font-medium">Plan for SaaS Mode</span>
        </div>
      </nav>

      <section className="bg-[#0B1628] py-12 md:py-[72px] px-4 md:px-6 relative overflow-hidden">
        <div className="absolute -top-[120px] -right-[120px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(14,155,240,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute -bottom-[80px] -left-[80px] w-[360px] h-[360px] bg-[radial-gradient(circle,rgba(37,201,125,0.08)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">SaaS Mode</span>
            <span className="bg-[rgba(37,201,125,0.15)] text-[#25C97D] text-[11px] font-semibold px-2.5 py-1 rounded-full">GoHighLevel</span>
            <span className="bg-[rgba(248,208,0,0.15)] text-[#F8D000] text-[11px] font-semibold px-2.5 py-1 rounded-full">Pricing</span>
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">2026</span>
          </div>

          <h1 className="text-[clamp(28px,6vw,46px)] font-extrabold leading-[1.2] md:leading-[1.15] text-white mb-4 md:mb-5 tracking-[-0.02em]">
            Which GoHighLevel Plan Do You Need for SaaS Mode? Unlimited ($297) vs Founder/SaaS Pro ($497)
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
              <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-sm font-medium text-white">Radhika Agrawal</div>
              <div className="text-xs text-white/50">VP Growth and Marketing, GHL Scale Up &middot; <span className="italic">Last updated: 12 December 2026</span></div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 md:p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-[#F8D000]" />
              <span className="text-xs font-bold uppercase tracking-wider text-white/60">Short Answer</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              To use GoHighLevel SaaS Mode, you need HighLevel&rsquo;s $497/month plan, now called Founder. It was previously called Agency Pro, and some HighLevel pages still call it SaaS Pro or the &ldquo;Pro Plan&rdquo;. The $297/month Unlimited plan lets you manage unlimited client sub-accounts, but it does not let you sell self-service subscriptions that create and set up client accounts automatically.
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
              href="#plans-compared"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20"
            >
              See the Plans Compared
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
                  src="/blog/gohighlevel-unlimited-vs-founder-saas-mode.png"
                  alt="Comparison of the GoHighLevel Unlimited plan for managing client accounts and the Founder plan required for SaaS Mode"
                  width={1600}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
              </div>
              <div className="bg-[#F8F9FB] px-4 py-2.5 text-xs text-[#5C6880] border-t border-[#DDE1E9] flex items-center gap-2">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Comparison of the GoHighLevel Unlimited plan for managing client accounts and the Founder plan required for SaaS Mode</span>
              </div>
            </div>

            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Prices and features last verified: 13 December 2026, against HighLevel&rsquo;s own pricing page and help articles (linked throughout). All prices are in US dollars.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              That is the whole difference in one sentence: Unlimited is built for managing client accounts; Founder adds the tools to sell those accounts as your own software.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The distinction matters because the extra $200 a month is not worth it for every agency. Plenty of agencies run profitable client work on Unlimited and never touch SaaS Mode. Others need SaaS Mode from day one. This guide explains what each plan actually includes for SaaS, what Unlimited can still do, what running SaaS Mode costs beyond the subscription, and which plan fits four common situations.
            </p>
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-6">
              <p className="text-sm text-[#1A2236]">
                <strong>Disclosure:</strong> GHL Scale Up configures SaaS Mode for agencies as a paid service. This article contains no affiliate links, and we have tried to be clear about when you do not need the more expensive plan.
              </p>
            </div>

            <h2 id="names" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              SaaS Pro, Agency Pro, Pro or Founder: Are These the Same Plan?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Yes. HighLevel&rsquo;s $497/month plan is called Founder. It was previously called Agency Pro, and some official HighLevel pages still call it SaaS Pro or the Pro Plan. These are not four plans. They are four names for the same $497 tier.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">Here is where each name comes from:</p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Name</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Where you will see it</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {nameRows.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.name}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.where}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="founder-launch" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What Changed When HighLevel Launched the Founder Plan in November 2026
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              On 7 November 2026, HighLevel announced the Founder plan and said it &ldquo;completely replaces the $497 Agency Pro tier&rdquo;. HighLevel&rsquo;s help article on the Founder plan describes it as &ldquo;the new name for the $497/month Agency Pro Plan&rdquo; and confirms that existing Agency Pro customers moved to Founder automatically, with no action required. The rename did not take SaaS Mode away from anyone or move it to a different tier. SaaS Mode, usage markup and the other $497 capabilities stayed on the same plan. What changed is that HighLevel added new features to that tier, some of which it says are rolling out &ldquo;in stages&rdquo;, and that some of its pages have not yet been updated with the new name. If you see &ldquo;SaaS Pro&rdquo; in one tab and &ldquo;Founder&rdquo; in another, you are looking at the same plan.
            </p>

            <h2 id="what-is-saas-mode" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What Is GoHighLevel SaaS Mode, and What Does It Actually Do?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              GoHighLevel SaaS Mode lets an agency sell access to HighLevel as its own branded software subscription. A client picks a plan, pays at checkout, and HighLevel automatically creates (or links) their sub-account, loads the agency&rsquo;s template, sets the features they paid for and keeps billing them each month. The agency sets the prices and keeps the difference between what the client pays and what HighLevel charges the agency.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Without SaaS Mode, an agency can still create client accounts and bill clients for its services. What it cannot do is let a client sign up and receive a working account without the agency setting it up by hand.
            </p>

            <h2 id="sub-accounts-vs-saas" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Client Sub-Accounts vs SaaS Accounts
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A common question is the difference between a &ldquo;SaaS account&rdquo; and a &ldquo;regular account&rdquo; in GHL. Technically, both are sub-accounts. The difference is how the account is created, paid for and controlled.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]"></th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Regular client sub-account</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">SaaS Mode sub-account</th>
                  </tr>
                </thead>
                <tbody>
                  {subAccountsVsSaasRows.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.aspect}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.regular}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.saas}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              <strong className="text-[#1A2236]">A simple example.</strong> A marketing agency serves dental clinics.
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Without SaaS Mode:</strong> a clinic signs a contract, the agency creates a sub-account, loads its dental template, adds the clinic&rsquo;s users and sends a monthly invoice from its accounting software. That works well for five or ten clinics the agency manages closely.</li>
              <li><strong className="text-[#1A2236]">With SaaS Mode:</strong> the agency publishes a &ldquo;Dental Growth&rdquo; plan at its chosen monthly price. A clinic clicks the sign-up link, pays, and receives a ready-made account with the dental template already loaded. The subscription renews automatically, and if the agency has switched it on, the account is paused when a payment fails.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The first is agency service delivery. The second is a software business.
            </p>

            <h2 id="white-label-vs-saas" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              White-Labelling vs SaaS Mode
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              White-labelling and SaaS Mode are often confused, but they solve different problems.
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">White-labelling changes what your clients see:</strong> your domain, your logo, your colours and a branded desktop app. On HighLevel&rsquo;s pricing page, the white-label desktop app is listed on Unlimited, so you do not need Founder to brand the platform.</li>
              <li><strong className="text-[#1A2236]">SaaS Mode changes how clients buy and receive access:</strong> plans, checkout, automatic account creation and usage billing.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              An agency on Unlimited can put its own brand on every client account and never run SaaS Mode. If branding is what you mainly need, read our guide to <Link href="/blog/gohighlevel-white-label" className="text-[#0E9BF0] hover:underline">how GoHighLevel white label works</Link> before upgrading.
            </p>

            <h2 id="configurator" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              SaaS Configurator and Automated Provisioning
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The SaaS Configurator is the part of HighLevel where you build the plans you sell. According to HighLevel&rsquo;s SaaS Configurator guide, each plan can include a price (monthly or annual), the features the client receives, a snapshot (your pre-built template), optional add-ons and Marketplace apps, a trial or credits, and usage billing.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Automated provisioning is what happens after a client buys. HighLevel&rsquo;s guide describes the sequence: payment is confirmed, the sub-account is created or linked, any attached snapshot is applied, the client&rsquo;s access is set up, and the subscription becomes active or trialing. This article does not cover setup steps. For those, follow our <Link href="/blog/gohighlevel-saas-mode-setup" className="text-[#0E9BF0] hover:underline">step-by-step SaaS Mode setup guide</Link>.
            </p>

            <h2 id="plans-compared" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              GoHighLevel Plans Compared for SaaS: Starter vs Unlimited vs Founder
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              On HighLevel&rsquo;s three published plans, SaaS Mode appears only on Founder. The table below compares the features that matter for a SaaS business. Each row is taken from an official HighLevel source, linked in the last column. Where HighLevel&rsquo;s own pages disagree or say nothing, the cell says so rather than guessing. For every plan feature and add-on price, see our <Link href="/blog/gohighlevel-pricing" className="text-[#0E9BF0] hover:underline">GoHighLevel pricing breakdown for all plans and add-ons</Link>.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">Last verified: 13 December 2026.</p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Feature</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Starter ($97/mo)</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Unlimited ($297/mo)</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Founder ($497/mo)</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Official source</th>
                  </tr>
                </thead>
                <tbody>
                  {plansRows.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.feature}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.starter}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.unlimited}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.founder}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Two limitations are worth knowing before you read too much into this table. First, HighLevel says some newer Founder features are rolling out in stages, so a feature listed on the pricing page may not yet be live in every account. Second, Enterprise (custom pricing, not published) is a sales-led option rather than a fourth self-serve tier; HighLevel lists it with extras such as the white-label mobile app, HIPAA compliance and higher API limits on request.
            </p>

            <h2 id="prices" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Current Monthly Prices and the Annual Pricing Conflict
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              The monthly prices are consistent across HighLevel&rsquo;s official sources:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Starter: $97/month</li>
              <li>Unlimited: $297/month</li>
              <li>Founder: $497/month</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Annual pricing is not consistent. When we checked on 13 December 2026, HighLevel&rsquo;s pricing page and one of HighLevel&rsquo;s own help articles listed the annual prices for Unlimited and Founder the other way round. Because we cannot tell which source is correct, we have not published annual figures here. If you are considering annual billing, check the price shown in your account under Settings &gt; Billing or on the official pricing page before you pay. Also note that HighLevel&rsquo;s billing FAQ says switching an existing yearly plan back to monthly is not available in the platform; you have to contact HighLevel Support.
            </p>

            <h2 id="unlimited" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What Can You Do on the $297 Unlimited Plan Without SaaS Mode?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              On the $297 Unlimited plan, you can run a full multi-client agency: unlimited client sub-accounts, a white-label desktop app, basic API access and at-cost rebilling of supported usage. What you cannot do is sell self-service subscriptions that provision accounts automatically.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">In practice, Unlimited covers:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Managing many clients.</strong> There is no cap on sub-accounts, so you can onboard as many clients as you can support.</li>
              <li><strong className="text-[#1A2236]">Branding.</strong> Clients log in through your domain and branded desktop app.</li>
              <li><strong className="text-[#1A2236]">Basic API access.</strong> Useful for standard integrations and reporting, though account-level actions such as creating sub-accounts through the API sit in the advanced API on Founder.</li>
              <li><strong className="text-[#1A2236]">Manual onboarding.</strong> You create each sub-account, load your snapshot and invite users yourself. Snapshots work on every agency plan; only automatic loading at checkout is part of SaaS Mode.</li>
              <li><strong className="text-[#1A2236]">Passing usage costs to clients.</strong> You can rebill supported usage, with the restrictions described below.</li>
            </ul>

            <h2 id="rebilling-unlimited" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How Rebilling Works on Unlimited
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Rebilling means charging a client&rsquo;s sub-account for the usage it generates (phone calls, SMS, email and similar services) instead of paying for it from your agency wallet. HighLevel&rsquo;s rebilling and wallets guide says rebilling is unlocked on both the $297 and $497 plans, but rebilling with markup is available on the $497 plan only. HighLevel&rsquo;s pricing guide describes Unlimited rebilling as &ldquo;without markup&rdquo;.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">There is one nuance that most comparisons miss. HighLevel&rsquo;s channel-specific rebilling articles describe a small fixed multiplier on Unlimited:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Phone (LC Phone):</strong> HighLevel&rsquo;s phone rebilling article says the default is 1.05x (&ldquo;a 5% markup&rdquo;) to cover Stripe charges, and that agencies on Unlimited &ldquo;can NOT mark the costs up&rdquo;. On Unlimited, phone rebilling works only for clients using LC Phone, not Twilio.</li>
              <li><strong className="text-[#1A2236]">Email (LC Email):</strong> HighLevel&rsquo;s email rebilling article says Unlimited agencies can rebill email only through LeadConnector SMTP, &ldquo;with a fixed markup of 1.05x&rdquo;.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              So the accurate summary is: Unlimited passes usage through at cost, with a fixed 1.05x multiplier on LC Phone and LC Email that you cannot change. Founder lets you set your own markup. That 5% is intended to cover payment-processing fees, not to create a profit margin.
            </p>

            <h2 id="manual-selling" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Can You Sell GoHighLevel Access Manually on Unlimited?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Some agencies start by charging clients a monthly fee that includes access to &ldquo;their&rdquo; CRM, while running everything on Unlimited. In practice that means creating each sub-account by hand, loading a snapshot, switching features on and off manually, and invoicing the client through your own billing system.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              This is a practical way some agencies work, not an official HighLevel SaaS Mode alternative. HighLevel&rsquo;s documentation does not describe it as a SaaS model, and we have not assessed whether every resale arrangement fits HighLevel&rsquo;s terms of service; review them, or ask HighLevel, before you market software access this way.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">Even where it suits you, the manual approach does not give you:</p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li>SaaS Configurator plans</li>
              <li>Native self-service checkout</li>
              <li>Automated sub-account creation and snapshot loading after payment</li>
              <li>Configurable markup on rebilled usage</li>
              <li>Automatic pausing of accounts when a SaaS subscription payment fails</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              It works at small scale, when you know every client personally. It becomes harder to manage as sign-ups, failed payments and plan changes increase, because every one of those becomes a manual task.
            </p>

            <h2 id="founder-adds" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What Does the $497 Founder Plan Add for SaaS Agencies?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The $497 Founder plan adds the SaaS engine: SaaS Configurator plans, self-service checkout with automated provisioning, configurable usage markup, AI Employee rebilling and advanced API access. These are the features that turn client accounts into a recurring software product.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Usage Markup and AI Employee Rebilling</h3>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Configurable usage markup.</strong> On Founder, you set your own multiplier on rebilled usage such as calls, SMS and email. HighLevel&rsquo;s pricing guide says &ldquo;Rebilling WITH Markup is only available on the $497/mo plan.&rdquo; HighLevel does not publish a maximum multiplier, so we do not state one here.</li>
              <li><strong className="text-[#1A2236]">AI Employee rebilling.</strong> HighLevel&rsquo;s AI Product Pricing article says agencies must be on the $497/month plan to rebill AI Employee usage. If you plan to sell AI features (such as Voice AI or Conversation AI) inside your SaaS plans, this matters.</li>
              <li><strong className="text-[#1A2236]">The $20 AI Employee Starter tier.</strong> As of 13 December 2026, the same article lists an AI Employee Starter plan at $20/month per sub-account, available only to agencies on the $497 Founder plan. The Growth ($50) and Unlimited ($97) AI Employee plans are available across agency plans. For how those AI costs add up, see our <Link href="/blog/gohighlevel-voice-ai-pricing" className="text-[#0E9BF0] hover:underline">GoHighLevel Voice AI pricing guide</Link>.</li>
            </ul>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Advanced API and Other Founder-Only Features</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">It helps to separate Founder features that directly support a SaaS business from general extras. Directly useful for SaaS operations:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Advanced API access.</strong> HighLevel&rsquo;s Founder plan help article confirms advanced API access is included. HighLevel&rsquo;s plan explainer lists endpoints such as Create Sub-Account and Update a Sub-Account, plus OAuth 2.0. These matter if you want an external website, app or billing system to create accounts automatically.</li>
              <li><strong className="text-[#1A2236]">Bulk SaaS activation.</strong> HighLevel&rsquo;s bulk activation guide lets Founder agencies move several existing sub-accounts onto SaaS plans at once. This is how an agency that started with manually managed clients can bring them into SaaS Mode later.</li>
              <li><strong className="text-[#1A2236]">Reselling add-ons with your own markup.</strong> The pricing page notes that add-ons such as WhatsApp, WordPress and Marketplace apps can be resold with your own markup on the $497 plan.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              General Founder benefits (not SaaS-specific): HighLevel&rsquo;s Founder announcement also lists ready-made industry solutions, project management, meeting rooms, events and other tools, with some marked as coming soon. HighLevel Partner Network eligibility also requires an active Founder subscription, and was marked &ldquo;Coming soon&rdquo; on the pricing page when we checked. These can be useful, but they are not reasons to buy Founder for SaaS on their own.
            </p>

            <h2 id="scenarios" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Which GoHighLevel Plan Should You Choose? Four Practical Scenarios
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The right plan depends on whether you are delivering a service to clients or selling software to customers. For each scenario below, we separate the minimum plan from the plan that makes practical sense.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Freelancer or Small Agency Managing Client Accounts</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Minimum plan: Starter ($97/month), if you manage three or fewer client sub-accounts. Plan that makes sense: Unlimited ($297/month) once you need more sub-accounts, the white-label desktop app or at-cost usage rebilling.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              If you build and manage CRMs, funnels and automations for clients and charge for your services, you do not need SaaS Mode. Starter vs Unlimited is the real decision here, and it mostly comes down to how many client accounts you need and whether you want your own branding. Do not buy Founder just to white-label the platform; branding is already on Unlimited.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Note that HighLevel&rsquo;s pages disagree on whether Starter allows three or two sub-accounts. If you are close to that limit, confirm with HighLevel before choosing Starter.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Agency Launching Its Own SaaS Business</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Minimum plan: Founder ($497/month). Plan that makes sense: Founder. If you want customers to sign up from a pricing page, pay automatically and receive a ready-to-use account without your team setting it up by hand, that is SaaS Mode, and it is only available on Founder. Before launching, decide which payment setup you will use (see the checklist below), build and test the snapshot every new account will receive, and choose a niche narrow enough that one template genuinely fits. Our guide on <Link href="/blog/how-to-choose-gohighlevel-saas-niche" className="text-[#0E9BF0] hover:underline">how to choose a GoHighLevel SaaS niche</Link> covers that decision.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Established SaaS Agency With Multiple Paying Customers</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Minimum plan: Founder ($497/month). Plan that makes sense: Founder, with Enterprise worth a conversation only if you have a specific need it covers. Once you have a meaningful number of paying SaaS customers, the Founder features that affect revenue and workload are usage markup, AI Employee rebilling, bulk SaaS activation and advanced API automation. Consider asking HighLevel about Enterprise only if you need something Founder does not include, such as HIPAA (which Enterprise lists as included), the white-label mobile app without paying the separate add-on, higher API limits, or a dedicated account manager. Enterprise pricing is not published, so compare a quote against the cost of the individual add-ons you would otherwise buy.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Testing the SaaS Business Model Before Upgrading</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Minimum plan: Unlimited ($297/month) for a manual test, or a Founder trial to test SaaS Mode itself. Plan that makes sense: It depends on what you are testing.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">There are two reasonable ways to test demand:</p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li>Start on Unlimited and sell manually. Create a few client accounts yourself, invoice them through your own billing and rebill usage at cost. This tests whether clients will pay for a software-style offer before you commit to the higher plan. The trade-off is that you are not testing the SaaS experience itself (self-service sign-up, provisioning, failed-payment handling), and you will have to move those clients into SaaS plans later (for example, with bulk SaaS activation on Founder).</li>
              <li>Use the free trial on Founder. HighLevel&rsquo;s pricing page offers a 14-day free trial on any plan, with billing starting automatically unless you cancel and usage-based fees possibly applying during the trial. This lets you build and test SaaS Configurator plans before committing, but 14 days is short if you are also building a snapshot from scratch.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Upgrading later is possible; see what happens when you upgrade or downgrade below. Do not assume that every SaaS setting, payment arrangement or rebilling configuration will carry over unchanged if you later move between plans.
            </p>

            <h2 id="extra-200" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              When Does the Extra $200 per Month Pay for Itself?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The price gap between Unlimited and Founder is $200/month. There are two separate ways Founder can earn that back, and they should not be mixed together.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">1. Usage markup (directly measurable).</strong> On Founder, you can add a margin to rebilled usage. On Unlimited, you can only pass usage through at cost (with the fixed 1.05x on LC Phone and LC Email). A simple way to estimate it:</p>
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-4">
              <p className="text-sm text-[#1A2236]">
                <strong>Monthly markup revenue</strong> = number of clients &times; each client&rsquo;s monthly rebilled usage at HighLevel cost &times; (your multiplier &minus; 1)
              </p>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Illustrative example only. These are assumptions, not HighLevel figures or GHL Scale Up client data. Suppose you have 15 clients, each generating $30 of rebilled usage per month at HighLevel&rsquo;s cost, and you set a 1.5x multiplier: 15 &times; $30 &times; 0.5 = $225/month of markup revenue, which is slightly more than the $200 difference. With 8 clients on the same assumptions: 8 &times; $30 &times; 0.5 = $120/month, which does not cover it.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              This simple calculation leaves out three things: the 5% that Unlimited already applies on LC Phone and LC Email; payment-processing fees on the marked-up amount; and the fact that real usage varies widely between clients and niches. Use your own clients&rsquo; actual usage from the agency wallet before relying on any number.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">2. Time saved and scalability (harder to measure).</strong> The bigger value of SaaS Mode is usually not markup. It is that customers can sign up, pay and receive a working account without anyone on your team creating it by hand, and that failed payments and plan changes are handled by the system. If manual onboarding and invoicing take several hours a month, value that time honestly and add it to the calculation.
            </p>

            <h2 id="cost-beyond" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What Does It Cost to Run GoHighLevel SaaS Mode Beyond the $497 Plan?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Running GoHighLevel SaaS Mode costs the $497/month Founder subscription plus usage-based charges (phone, SMS, email, AI), A2P registration fees for US texting, payment-processing fees and any add-ons you choose. Most of these are usage-based, so there is no honest single &ldquo;typical&rdquo; monthly total. What matters is knowing which costs exist, who pays them and whether you can pass them to clients.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The figures below are HighLevel&rsquo;s published US prices as of 13 December 2026 (Stripe&rsquo;s prices are from Stripe&rsquo;s own pricing page). This is not the full add-on list; for that, see our <Link href="/blog/gohighlevel-pricing" className="text-[#0E9BF0] hover:underline">GoHighLevel pricing breakdown</Link>.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Cost item</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Official price (USD)</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Included in Founder?</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Usage-based?</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Who can end up paying</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Separate setup needed?</th>
                  </tr>
                </thead>
                <tbody>
                  {costRows.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.item}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.price}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.included}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.usage}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.who}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.setup}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">A few points that affect budgeting:</strong></p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Wallets.</strong> Usage is drawn from your agency wallet. With rebilling, the client&rsquo;s sub-account wallet is charged through your payment setup. HighLevel&rsquo;s wallet guide warns that &ldquo;LC Services will be temporarily halted if the Wallet goes negative&rdquo;, so set sensible auto-recharge thresholds.</li>
              <li><strong className="text-[#1A2236]">A2P 10DLC.</strong> Every client that sends SMS to US numbers needs its own registration. Build that cost and the approval time into onboarding. Our article on <Link href="/blog/a2p-10dlc-fees-explained" className="text-[#0E9BF0] hover:underline">A2P 10DLC fees explained</Link> breaks down each fee.</li>
              <li><strong className="text-[#1A2236]">Payment processing.</strong> Fees come out of every subscription payment. Whether Stripe&rsquo;s Billing percentage applies depends on how subscriptions are created in your setup; check your own Stripe dashboard rather than assuming.</li>
              <li><strong className="text-[#1A2236]">The mobile app is not $49.</strong> You may see &ldquo;$49/month&rdquo; quoted for the white-label mobile app on older articles. That figure is the Branded Client Portal App per sub-account. The white-label mobile app itself is a $497/month add-on.</li>
            </ul>

            <h2 id="upgrade-downgrade" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Upgrading and Downgrading: What Happens to Your Clients?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Changing your agency plan affects which features your agency can use. The two directions are documented very differently by HighLevel, so treat them differently.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Upgrading From Unlimited to Founder</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              You upgrade from Settings &gt; Billing in your agency account, as described in HighLevel&rsquo;s Founder plan help article. HighLevel&rsquo;s billing FAQ explains that upgrades are prorated: using a $297-to-$497 example, you receive a credit for the unused time on your current plan and pay the remainder at the new rate. Founder includes everything in Unlimited, so upgrading adds features rather than replacing the ones your clients already use. HighLevel&rsquo;s help pages that we reviewed do not describe any change to existing sub-accounts on upgrade. Your existing clients do not become SaaS customers automatically, though: you still need to set up SaaS plans and either move clients onto them (individually or with bulk SaaS activation) or keep billing them as before.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Downgrading From Founder to Unlimited</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              HighLevel&rsquo;s official statement is brief: &ldquo;If you downgrade from the Founder Plan, you lose access to features exclusive to that plan.&rdquo; Its billing FAQ adds that downgrading &ldquo;does not automatically cancel add-ons, Marketplace apps, phone numbers, or other paid services&rdquo;.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">What HighLevel does not document, as of 13 December 2026, is what happens to:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Clients on active SaaS subscriptions</li>
              <li>Subscriptions running through your Stripe account or Agency Sub-Account payment provider</li>
              <li>Rebilling that currently includes your markup</li>
              <li>AI Employee rebilling and the $20 Starter tier for your sub-accounts</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Because these questions affect clients who are paying you, do not assume downgrading is risk-free. Before downgrading an agency with live SaaS customers, ask HighLevel support in writing what will happen to each of the items above, and plan how you will bill those clients afterwards. If you ever need to wind down SaaS for a client, export their transaction history first: HighLevel&rsquo;s SaaS Mode FAQs say disabling SaaS cancels the subscription and permanently deletes the sub-account&rsquo;s wallet.
            </p>

            <h2 id="readiness" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Before You Upgrade: A GoHighLevel SaaS Readiness Checklist
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Use this list to decide whether you are ready to pay for Founder and launch, not as setup instructions. The <Link href="/blog/gohighlevel-saas-mode-setup" className="text-[#0E9BF0] hover:underline">step-by-step SaaS Mode setup guide</Link> covers the configuration itself.
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880]">
              {readinessItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#0E9BF0] mt-0.5">&#9744;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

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

            <h2 id="closing" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Need Help Setting Up SaaS Mode?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Choosing the plan is the easy part. The work that decides whether a GoHighLevel SaaS business runs smoothly comes next: choosing between Stripe and an Agency Sub-Account payment setup, building SaaS Configurator plans and pricing tiers, preparing a snapshot that works for every new customer, configuring rebilling and wallets, and planning how clients are onboarded and offboarded.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If you have decided Founder is right for you and would like experienced help with that configuration, see our <Link href="/services/gohighlevel-saas-mode" className="text-[#0E9BF0] hover:underline">GoHighLevel SaaS Mode setup service</Link>. If you are still deciding between Unlimited and Founder, that conversation is a good place to start too.
            </p>

            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-6">
              <p className="text-xs text-[#5C6880] leading-relaxed">
                <strong>Sources:</strong> HighLevel pricing page, Founder plan announcement and help articles linked throughout this article. Prices and features last verified 13 December 2026; HighLevel changes plans and usage rates regularly, so check the linked official pages before buying.
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#0B1628] to-[#1C2E4A] rounded-xl p-6 text-center my-6">
              <p className="text-white/80 text-sm mb-4 max-w-lg mx-auto">
                <strong className="text-white">Still deciding between Unlimited and Founder?</strong>
              </p>
              <p className="text-white/60 text-sm mb-4 max-w-lg mx-auto">
                Talk to our GHL experts directly. We&rsquo;ll help you choose.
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
                <Link href="/blog/gohighlevel-saas-mode-setup" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel SaaS Mode Setup &rarr;</Link>
                <Link href="/blog/gohighlevel-pricing" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Pricing Breakdown &rarr;</Link>
                <Link href="/blog/gohighlevel-white-label" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel White Label &rarr;</Link>
                <Link href="/blog/how-to-choose-gohighlevel-saas-niche" className="text-sm text-[#0E9BF0] hover:underline">Choose a GoHighLevel SaaS Niche &rarr;</Link>
                <Link href="/blog/gohighlevel-voice-ai-pricing" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Voice AI Pricing &rarr;</Link>
                <Link href="/blog/a2p-10dlc-fees-explained" className="text-sm text-[#0E9BF0] hover:underline">A2P 10DLC Fees &rarr;</Link>
                <Link href="/blog/test-gohighlevel-snapshot-before-client-launch" className="text-sm text-[#0E9BF0] hover:underline">Test a GoHighLevel Snapshot &rarr;</Link>
                <Link href="/blog/reduce-churn-gohighlevel-saas" className="text-sm text-[#0E9BF0] hover:underline">Reduce Churn in GoHighLevel SaaS &rarr;</Link>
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
                Prices and features last verified 13 December 2026 against HighLevel&rsquo;s pricing page and help articles. HighLevel changes plans and usage rates regularly, so check the linked official pages before buying. This article is general information, not legal advice.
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