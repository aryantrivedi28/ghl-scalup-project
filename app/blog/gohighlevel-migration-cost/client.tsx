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
    q: 'How much does it cost to migrate to GoHighLevel?',
    a: "It depends on scope. Published GoHighLevel migration prices we checked in December 2026 range from $99 for a three-page funnel moved by HighLevel's Marketplace to starting prices of $5,000 for a full CRM rebuild. Data-only work is at the lower end; rebuilding workflows and reconnecting integrations, payments and phone numbers moves the price up.",
  },
  {
    q: 'Is a contact import the same as a GoHighLevel migration?',
    a: 'No. A contact import moves records. A migration also rebuilds your pipelines, workflows, funnels, forms and calendars, and reconnects integrations, payments, phone numbers and sending domains. A successful contact import does not mean your CRM has been migrated.',
  },
  {
    q: 'Can GoHighLevel import my HubSpot data automatically?',
    a: "Partly. HighLevel's native HubSpot importer can bring in contacts, companies, deals, tasks, notes and emails, with limits: emails are read-only, recurring tasks are not supported, opportunities need an associated contact, and calculated fields become text fields. Workflows are not part of the importer, and HighLevel's documentation is currently inconsistent on file attachments.",
  },
  {
    q: 'Will my conversation history move to GoHighLevel?',
    a: "Not through a standard CSV import, a snapshot or a phone number port. HighLevel's Conversations API can backfill historical inbound messages with their original timestamps, but that is development work. Many migrations keep key history as notes or an archive export instead.",
  },
  {
    q: 'Do my workflows transfer, or do they have to be rebuilt?',
    a: "Workflows from another platform have to be rebuilt using GoHighLevel's triggers and actions. Snapshots can copy workflows only between HighLevel accounts.",
  },
  {
    q: 'Does moving my phone number cost extra or cause downtime?',
    a: "HighLevel's porting guide does not list a porting fee, so check with HighLevel support and your carrier. HighLevel estimates about 2 to 4 weeks for fewer than 50 numbers once documents are submitted. Keep the number active with your current provider until the port completes, and check your A2P registration, because it does not move automatically.",
  },
  {
    q: 'Is the GoHighLevel subscription included in a migration price?',
    a: 'Usually not. Every provider page we reviewed that addresses it says the HighLevel subscription is billed separately.',
  },
  {
    q: 'Can I migrate to GoHighLevel myself?',
    a: "Yes, if your data is small and clean, your automations are simple and you have few integrations. HighLevel's CSV and HubSpot importers support a do-it-yourself move. Larger datasets, complex workflows, multiple sub-accounts or phone and email infrastructure usually justify specialist help.",
  },
];

export default function GHLMigrationCostClient() {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = [
      'no-single-price',
      'three-jobs',
      'data-vs-crm',
      'migration-vs-implementation',
      'contact-count',
      'published-prices',
      'how-to-read-prices',
      'subscription-included',
      'what-changes-cost',
      'source-crm',
      'data-condition',
      'records-beyond',
      'workflows',
      'funnels',
      'integrations',
      'agencies',
      'testing',
      'basic-standard-full',
      'outside-fee',
      'two-agencies',
      'diy-vs-specialist',
      'accurate-quote',
      'questions-before-sign',
      'ghl-scale-up-approach',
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
    { id: 'no-single-price', title: 'Why Is There No Single GoHighLevel Migration Price?' },
    { id: 'three-jobs', title: 'The three jobs inside every migration' },
    { id: 'data-vs-crm', title: 'Data migration versus a full CRM migration' },
    { id: 'migration-vs-implementation', title: 'Migration versus new CRM implementation' },
    { id: 'contact-count', title: 'Why contact count alone does not decide the price' },
    { id: 'published-prices', title: 'What Do Published GoHighLevel Migration Prices Look Like?' },
    { id: 'how-to-read-prices', title: 'How to read these prices' },
    { id: 'subscription-included', title: 'Is the subscription included in the migration price?' },
    { id: 'what-changes-cost', title: 'What Changes the Cost of a GoHighLevel Migration?' },
    { id: 'source-crm', title: 'Your source CRM and its export options' },
    { id: 'data-condition', title: 'The condition and complexity of your data' },
    { id: 'records-beyond', title: 'The records you need beyond contacts' },
    { id: 'workflows', title: 'The number and complexity of workflows' },
    { id: 'funnels', title: 'Funnels, websites, forms and calendars' },
    { id: 'integrations', title: 'Integrations, payments and communication infrastructure' },
    { id: 'agencies', title: 'Agencies migrating multiple client accounts' },
    { id: 'testing', title: 'Testing, parallel running, training and post-migration support' },
    { id: 'basic-standard-full', title: 'Basic, Standard and Full GoHighLevel Migrations' },
    { id: 'outside-fee', title: 'Costs That Are Often Outside the Migration Fee' },
    { id: 'two-agencies', title: 'Moving Between Two GoHighLevel Agencies Is a Different Job' },
    { id: 'diy-vs-specialist', title: 'Should You Migrate Yourself or Hire a Specialist?' },
    { id: 'accurate-quote', title: 'How to Get an Accurate GoHighLevel Migration Quote' },
    { id: 'questions-before-sign', title: 'Questions to Ask Before Accepting a Migration Quote' },
    { id: 'ghl-scale-up-approach', title: 'How GHL Scale Up Approaches Migration Scoping' },
    { id: 'faq', title: 'Frequently Asked Questions' },
  ];

  const threeJobs = [
    { job: '1. Moving data', what: 'Exporting, cleaning, mapping and importing contacts, companies, opportunities, notes, tags and custom fields', why: 'Mostly mechanical once the mapping is right. Effort jumps when data is messy, when records are linked to each other, or when you need history such as notes, tasks, files and conversations.' },
    { job: '2. Rebuilding the system', what: 'Recreating pipelines, workflows and automations, funnels and websites, forms, surveys, calendars, email templates and reporting', why: 'Automations from another platform cannot be imported into GoHighLevel. Each one has to be redesigned with HighLevel\u2019s own triggers and actions, then tested. This is usually the largest and least predictable part of a quote.' },
    { job: '3. Reconnecting infrastructure', what: 'Domains and DNS, email sending domains, phone numbers (ported or new), A2P 10DLC registration, payment gateways, calendar and ad-platform connections, Zapier and API integrations', why: 'Often limited by other people\u2019s timelines (carriers, registries, payment providers). Some steps carry third-party fees, and some need logins or documents only you can provide.' },
  ];

  const providerTable = [
    { provider: 'HighLevel Marketplace: Funnel Migration', price: '$99 (suggested retail $148); $49 per additional page', type: 'Fixed package', included: 'Standard funnel up to 3 pages; \u201cplatform or server migration\u201d', excluded: 'Funnel only. No CRM data, workflows or integrations. Turnaround not stated.' },
    { provider: 'HighLevel Marketplace: Website Migration', price: '$499 (suggested retail $748); $99 per additional page', type: 'Fixed package', included: 'Standard website up to 5 pages; \u201cplatform or server migration\u201d', excluded: 'Website only. No CRM data, workflows or integrations. Turnaround not stated.' },
    { provider: 'Software Sahayak', price: 'Basic $299; Full Platform $1,499; Custom \u201ccontact us\u201d; hourly from $20/hr', type: 'Fixed packages plus hourly', included: 'Basic: up to 5,000 contacts, up to 3 funnel pages rebuilt, simple automation, tags and lists, DNS. Full: no contact cap, all funnels and automations rebuilt, pipelines, domain and email setup, payment integration, 7 days of support', excluded: 'No exclusions listed. Basic caps contacts and funnel pages. Multi-platform, custom API and membership work sits in the custom tier.' },
    { provider: 'ClonePartner', price: '\u201cFixed-price migrations from $500\u201d', type: 'Starting price', included: 'Data migration: contacts, companies, deals, notes, tasks, activities, files, custom fields, pipelines and record relationships', excluded: 'Automations \u201care rebuilt rather than copied\u201d; \u201creconnecting integrations is not part of the migration\u201d; configuring HighLevel is left to your team or implementation partner.' },
    { provider: 'AutogenCRM', price: '\u201cStarts at $799\u201d (USD)', type: 'Starting price', included: 'Data import, pipelines rebuilt, \u201ctop 10 automations rebuilt and tested\u201d', excluded: 'Final price depends on record count and source platform. Pricing for automations beyond 10 is not stated. HighLevel fees billed separately.' },
    { provider: 'Hire-GHL-Developer', price: '\u201cFrom $999\u201d', type: 'Starting price', included: 'Written plan, contacts with field mapping, funnels and automations rebuilt, courses and members, 301 redirects, parallel running', excluded: 'Price \u201cdepends on contacts, funnels, automations and memberships\u201d. No explicit exclusions listed.' },
    { provider: 'The GoHighLevel Experts', price: '\u201cFrom $2,447\u201d per project', type: 'Starting price', included: 'Contacts, pipelines and tags; automations rebuilt; funnels and forms', excluded: 'HighLevel subscription not included. Separate $247 audit, credited against the build.' },
    { provider: 'Autoesta', price: '\u201c$2,000 to $5,000 at the time of writing\u201d', type: 'Range', included: 'Contacts, deals, tags and notes imported; automations, forms and calendars rebuilt; 6 months of maintenance on what they build', excluded: 'HighLevel subscription separate. Old conversation threads \u201crarely come across as live conversations\u201d.' },
    { provider: 'Rapid Web Systems', price: '\u201cStart at $5,000 one-time\u201d', type: 'Starting price', included: 'Data cleanup; contacts, companies, opportunities, tags, notes and consent; automations rebuilt; integrations reconnected; GA4 tracking; cutover and training', excluded: 'Old email and text threads \u201coften do not come across as live conversations\u201d. Not recommended for complex Salesforce setups with heavy custom objects.' },
  ];

  const recordsTable = [
    { record: 'Contacts and opportunities', how: 'CSV import supports both, and can import them together so a contact and its opportunity on the same row are linked.' },
    { record: 'Notes', how: 'Through CSV, only one note per contact, up to 5,000 characters. A long note history needs combining, the HubSpot importer, or API work.' },
    { record: 'Companies, tasks and emails', how: 'Supported by the native HubSpot importer, with the limits listed above. From other platforms, usually custom work or the API.' },
    { record: 'Attachments and files', how: 'Unclear. HighLevel\u2019s HubSpot import article currently says file attachments are supported in one section and not supported in another. Confirm with your provider before relying on it.' },
    { record: 'SMS and email conversation history', how: 'Not moved by CSV import or by snapshots. HighLevel\u2019s Conversations API lets a developer backfill historical inbound messages with their original timestamps, which is development work.' },
    { record: 'Appointments', how: 'Not included in snapshots; past and future bookings need a plan of their own.' },
  ];

  const scopeTiers = [
    { tier: 'Basic (data-focused) migration', scope: 'Contacts, opportunities, tags and custom fields moved into an account that is set up separately', work: 'Export, cleanup, field mapping, import, record-count check', excluded: 'Workflows, funnels, integrations, phone and email setup, conversation history', why: 'Mostly mapping and checking' },
    { tier: 'Standard migration', scope: 'Data plus CRM configuration (pipelines, fields, users) and a defined set of workflows rebuilt', work: 'Everything in Basic, plus pipeline and stage design, workflow rebuilding and testing for an agreed number of automations, basic forms and calendars', excluded: 'Workflows above the agreed number, integrations, phone porting, history beyond notes', why: 'Each workflow is redesigned and tested in HighLevel' },
    { tier: 'Full migration', scope: 'Data, full system rebuild and infrastructure reconnected', work: 'Everything in Standard, plus all automations, funnels and websites, payments, sending domains, phone numbers and A2P, integrations, parallel running, training and support', excluded: 'Third-party fees, HighLevel subscription, custom API development unless scoped, history that cannot be imported', why: 'Many dependencies across systems and third parties, plus coordinated cutover' },
  ];

  const agencyTransferTable = [
    { situation: 'Moving from another CRM into GoHighLevel', how: 'Data is exported, cleaned and imported; workflows, funnels and integrations are rebuilt; infrastructure is reconnected', effort: 'The largest job. Everything in this article applies.' },
    { situation: 'Transferring a sub-account between HighLevel agencies', how: 'HighLevel\u2019s sub-account transfer moves the whole sub-account. HighLevel says contacts, conversations, supported assets and account history stay together. LC Phone numbers move with eligible A2P registration; Twilio numbers do not move automatically, and Mailgun or SMTP settings are removed', effort: 'Usually much smaller, though phone and email settings still need checking.' },
    { situation: 'Using a snapshot to copy configuration', how: 'Copies reusable HighLevel setup (workflows, pipelines, funnels, forms, calendars) from one HighLevel account to another', effort: 'Useful for templates and agency rollouts. Moves no contacts, conversations or integrations.' },
  ];

  const outsideFee = [
    'Your GoHighLevel subscription, billed by HighLevel ($97, $297 or $497 a month on its published plans when we checked).',
    'A2P 10DLC fees, charged through HighLevel: a one-time registration fee of $22.50 (Sole Proprietor or Low Volume Standard) or $64 (High Volume Standard), $15 vetting for each additional campaign, and monthly campaign fees from $1.50 to $10 depending on the campaign type, according to HighLevel\u2019s fee article modified 10 November 2026. Messaging usage is extra.',
    'Phone number porting, which takes time and documentation. HighLevel\u2019s porting guide does not list a porting fee, so ask HighLevel support and your current carrier.',
    'Paid HighLevel Marketplace funnel or website migrations, if you use them ($99 and $499 base prices, plus per-page charges).',
    'Overlapping subscriptions while both platforms run in parallel.',
    'Extra workflows, pages or integrations that fall outside the agreed scope. Ask how they are priced before you sign.',
    'Data cleanup, if you do it yourself or it is quoted separately.',
    'Staff time for gathering logins, approving mappings, testing and training.',
  ];

  const diyWhen = [
    'your contact list is small and already clean;',
    'you have only a few custom fields and tags;',
    'you have a handful of simple automations you are happy to rebuild;',
    'there are no complex integrations, payment setups or phone numbers to move;',
    'you do not need detailed historical activity in GoHighLevel.',
  ];

  const specialistWhen = [
    'the dataset is large, inconsistent or spread across several systems;',
    'you have many workflows with branching logic and dependencies;',
    'several integrations, payment gateways or custom APIs feed the CRM;',
    'you are moving multiple client sub-accounts;',
    'phone numbers, A2P registration and sending domains are involved;',
    'the CRM is business-critical, so testing and a controlled cutover matter more than the fee.',
  ];

  const quoteChecklist = [
    'Your current CRM and any other platforms holding customer data',
    'Number of contacts, companies and opportunities (deals)',
    'Number of pipelines and stages',
    'Number of custom fields and tags',
    'Whether you need notes, tasks, activity history, files or SMS and email conversation history in GoHighLevel, or whether an archive export is enough',
    'Number of workflows or automations, with a note on which are complex (branching, long sequences, dependencies)',
    'Funnels and websites, with approximate page counts',
    'Forms, surveys and calendars, and how bookings work',
    'Integrations, Zapier connections and payment gateways in use',
    'Phone numbers (how many, which carrier) and current A2P registration status',
    'Email sending domains and who controls your DNS',
    'Number of sub-accounts, if you are an agency',
    'Your deadline, and your current platform\u2019s renewal or cancellation date',
  ];

  const quoteQuestions = [
    'What exactly is included? Ask for the list of record types, workflows, pages and integrations in writing.',
    'What is excluded? Particularly conversation history, integrations, phone porting and A2P.',
    'How many workflows, pages and integrations are covered? And how are they counted?',
    'How are additional requirements priced? A fixed rate per extra workflow or page, hourly, or a new quote?',
    'How will imported records be reconciled? Ask for record counts by object type before and after the import.',
    'What testing is included? Who tests the workflows, and with what data?',
    'Is parallel running included? For how long?',
    'What support is provided after migration? How long is the fix window, and what does it cover?',
    'Which external fees will I pay separately? HighLevel subscription, A2P, Marketplace services and any carrier charges.',
  ];

  const ghlApproach = [
    'Migration assessment: a free review of your source platform, data, automations and integrations.',
    'Written scope: a document setting out the deliverables and timeline.',
    'Fixed price agreed before work begins, based on that scope.',
    'Parallel running while the new account is tested.',
    'Integration reconnections as part of the agreed scope.',
    'Training and documentation for your team at handover.',
  ];

  const sources = [
    'HighLevel Help Center: Importing Contacts and Opportunities via CSV (modified 16 Sep 2026); Import HubSpot Data into HighLevel; Snapshots Overview (modified 9 Oct 2026); Sub-Account Transfer Guide (modified 7 Aug 2026); Moving Phone Numbers: Migration Guide (modified 4 Sep 2026); A2P 10DLC Messaging Fees (modified 10 Nov 2026); Conversations API: Add Inbound Message (modified 9 Feb 2026).',
    'HighLevel: plan pricing; Marketplace Funnel Migration and Website Migration.',
    'Provider pricing pages linked in the pricing table above.',
  ];

  const ProjectHelpCard = () => (
    <div className="bg-[#0B1628] rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#2A3F5F]">
      <div className="text-xl font-bold text-white mb-2 flex justify-center">Project Help</div>
      <p className="text-[15px] text-white/60 leading-relaxed mb-4">Get quick guidance on your migration scope.</p>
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
          <span className="text-[#1A2236] font-medium">GoHighLevel Migration Cost</span>
        </div>
      </nav>

      <section className="bg-[#0B1628] py-12 md:py-[72px] px-4 md:px-6 relative overflow-hidden">
        <div className="absolute -top-[120px] -right-[120px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(14,155,240,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute -bottom-[80px] -left-[80px] w-[360px] h-[360px] bg-[radial-gradient(circle,rgba(37,201,125,0.08)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">Migration</span>
            <span className="bg-[rgba(37,201,125,0.15)] text-[#25C97D] text-[11px] font-semibold px-2.5 py-1 rounded-full">GoHighLevel</span>
            <span className="bg-[rgba(248,208,0,0.15)] text-[#F8D000] text-[11px] font-semibold px-2.5 py-1 rounded-full">Pricing</span>
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">2026</span>
          </div>

          <h1 className="text-[clamp(28px,6vw,46px)] font-extrabold leading-[1.2] md:leading-[1.15] text-white mb-4 md:mb-5 tracking-[-0.02em]">
            How Much Does a GoHighLevel Migration Cost? What Changes the Quote
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
              <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-sm font-medium text-white">Radhika Agrawal</div>
              <div className="text-xs text-white/50">VP Growth and Marketing, GHL Scale Up &middot; Provider prices and HighLevel documentation checked 10 December 2026</div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 md:p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-[#F8D000]" />
              <span className="text-xs font-bold uppercase tracking-wider text-white/60">Short Answer</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              There is no single GoHighLevel migration cost. A migration is really three jobs priced together: moving your data, rebuilding your system (pipelines, workflows, funnels, forms and calendars) and reconnecting your infrastructure (integrations, payments, phone numbers, A2P registration and email sending domains). Published GoHighLevel migration prices we checked in December 2026 start at $99 for a three-page funnel move and run to $5,000+ for a full CRM rebuild, but those packages cover very different work. The amount of work in each of the three jobs is what sets your quote.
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
              href="#published-prices"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20"
            >
              See Published Prices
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
                  src="/blog/gohighlevel-migration-three-jobs.png"
                  alt="Diagram of the three jobs in a GoHighLevel migration: moving data, rebuilding the system and reconnecting infrastructure"
                  width={1600}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
              </div>
              <div className="bg-[#F8F9FB] px-4 py-2.5 text-xs text-[#5C6880] border-t border-[#DDE1E9] flex items-center gap-2">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Diagram of the three jobs in a GoHighLevel migration: moving data, rebuilding the system and reconnecting infrastructure</span>
              </div>
            </div>

            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The figures in this guide are advertised prices from individual providers, not an industry average. They show what different scopes look like in the market. They do not tell you what your migration will cost until someone has looked at your data, your automations and your connected services.
            </p>

            <h2 id="no-single-price" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Why Is There No Single GoHighLevel Migration Price?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A GoHighLevel migration price depends on how much data moving, system rebuilding and infrastructure reconnection your account needs. Two businesses with the same number of contacts can receive very different quotes because one needs a clean contact import and the other needs dozens of workflows rebuilt and phone numbers ported. We explain what usually transfers and what gets rebuilt in more detail in{' '}
              <Link href="/blog/what-a-gohighlevel-migration-service-migrates" className="text-[#0E9BF0] hover:underline">what a GoHighLevel migration service actually migrates</Link>.
            </p>

            <h2 id="three-jobs" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              The three jobs inside every migration
            </h2>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Job</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What it includes</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Why the effort varies</th>
                  </tr>
                </thead>
                <tbody>
                  {threeJobs.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.job}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.what}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="data-vs-crm" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Data migration versus a full CRM migration
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              CRM data migration is only the first job. A contact import moves records into GoHighLevel. A complete CRM migration also rebuilds how those records are used: the pipeline stages, the follow-up workflows, the booking flow and the integrations that feed new leads in. If a quote only talks about contact numbers, it is pricing the easiest part of the move.
            </p>

            <h2 id="migration-vs-implementation" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Migration versus new CRM implementation
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A migration recreates something that already works somewhere else. A new CRM implementation designs a system from scratch. In practice, most migrations include some implementation work, because a workflow built in HubSpot or Keap rarely maps one-to-one onto GoHighLevel. That overlap is one reason CRM implementation cost and CRM migration cost are hard to separate in a quote.
            </p>

            <h2 id="contact-count" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Why contact count alone does not decide the price
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Contact volume matters less than most buyers expect. A CSV import of 50,000 contacts and one of 5,000 contacts follow the same mapping process. What changes the work is how clean the records are, how many object types you need, how much history must come across and how many automations depend on the data. Volume does matter at the edges: some packages cap contacts, and very large or messy datasets need more cleanup and checking.
            </p>

            <h2 id="published-prices" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What Do Published GoHighLevel Migration Prices Look Like?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The table below lists every GoHighLevel migration provider we found that publishes a figure. We read each page on 10 December 2026. Prices are exactly as advertised, they are specific to each provider and they can change at any time.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              These packages are not equivalent. A $99 funnel move and a $5,000 CRM rebuild are different services. Compare them by what is included, not by the headline number.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Provider</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Published price (10 Dec 2026)</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Price type</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What the page says is included</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Exclusions and limits stated on the page</th>
                  </tr>
                </thead>
                <tbody>
                  {providerTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.provider}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.price}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.type}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.included}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.excluded}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              All prices are shown with a &ldquo;$&rdquo; sign on the providers&rsquo; pages. Only AutogenCRM&rsquo;s page explicitly states US dollars, so treat the other currencies as unconfirmed. Inclusions and exclusions are summarised from each provider&rsquo;s own page; we have not tested any provider&rsquo;s service, and their performance claims are not independently verified.
            </p>

            <h2 id="how-to-read-prices" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to read these prices
            </h2>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Asset-only moves are at the bottom.</strong> HighLevel&rsquo;s own Marketplace charges $99 and $499 to move a funnel or website. These do not touch your CRM data or automations.</li>
              <li><strong className="text-[#1A2236]">Data-focused and capped packages sit in the middle.</strong> ClonePartner&rsquo;s starting price covers data, and its page says automations and integrations are handled separately. AutogenCRM caps its starting package at 10 automations. Software Sahayak&rsquo;s $299 tier caps contacts and funnel pages.</li>
              <li><strong className="text-[#1A2236]">Full rebuilds sit at the top.</strong> The GoHighLevel Experts, Autoesta and Rapid Web Systems price migrations as complete setups that include rebuilt automations, and Rapid Web Systems&rsquo; page also includes reconnecting integrations, cleanup and training.</li>
              <li><strong className="text-[#1A2236]">Starting prices are floors, not quotes.</strong> Every &ldquo;from&rdquo; figure above depends on scope. Several providers say directly that the final price follows a review of your records, source platform and automations.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              We have not calculated an average. With packages this different, an average would describe no real migration.
            </p>

            <h2 id="subscription-included" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Is the GoHighLevel subscription included in the migration price?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Generally, no. AutogenCRM, The GoHighLevel Experts and Autoesta all state on their pages that your HighLevel subscription is billed separately. HighLevel&rsquo;s published plans were $97, $297 and $497 a month when we checked; see our{' '}
              <Link href="/blog/gohighlevel-pricing" className="text-[#0E9BF0] hover:underline">GoHighLevel pricing guide</Link>{' '}
              for what each plan includes.
            </p>

            <h2 id="what-changes-cost" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What Changes the Cost of a GoHighLevel Migration?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The quote drivers below map onto the three jobs. Most of them affect effort more than calendar time, though phone porting and A2P registration can stretch the schedule on their own. For how these factors affect duration, see{' '}
              <Link href="/blog/ghl-migration-timeline" className="text-[#0E9BF0] hover:underline">how long a GoHighLevel migration takes</Link>.
            </p>

            <h3 id="source-crm" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">
              Your source CRM and its export options
            </h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              The platform you are leaving decides how the data comes out, and that sets the starting point for the data job.
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">HubSpot:</strong> HighLevel now has a native HubSpot importer (Contacts &gt; Import). According to HighLevel&rsquo;s help article, it brings in contacts, companies, deals (as opportunities), tasks, notes and emails, plus custom properties. It has limits: emails arrive as read-only, recurring tasks are not supported, an opportunity with no associated contact cannot be imported, calculated fields become plain text fields, and the overwrite option cannot be undone. Our{' '}
                <Link href="/blog/hubspot-to-gohighlevel-migration" className="text-[#0E9BF0] hover:underline">HubSpot to GoHighLevel migration guide</Link>{' '}
                covers the process.
              </li>
              <li><strong className="text-[#1A2236]">ClickFunnels and Kajabi:</strong> HighLevel provides import tools for some ClickFunnels funnels and for Kajabi courses, but store funnels, memberships and anything built on platform-specific features usually need rebuilding. See our{' '}
                <Link href="/blog/clickfunnels-to-gohighlevel-migration" className="text-[#0E9BF0] hover:underline">ClickFunnels to GoHighLevel migration guide</Link>.
              </li>
              <li><strong className="text-[#1A2236]">Keap, ActiveCampaign, Pipedrive, Mailchimp and most others:</strong> data usually comes out as CSV exports and goes into HighLevel&rsquo;s CSV importer. That works well for contacts and opportunities, but it needs careful mapping, and formats such as phone numbers often need cleaning first.</li>
              <li><strong className="text-[#1A2236]">Salesforce:</strong> heavily customised Salesforce orgs, with custom objects and complex relationships, take the most mapping work. One provider in our table states that GoHighLevel is not a replacement for complex Salesforce setups with heavy custom objects. Read our{' '}
                <Link href="/blog/salesforce-to-gohighlevel-migration" className="text-[#0E9BF0] hover:underline">Salesforce to GoHighLevel migration guide</Link>{' '}
                before you request quotes.
              </li>
              <li><strong className="text-[#1A2236]">More than one source system:</strong> if leads live in one tool, deals in another and email in a third, the records have to be matched and de-duplicated before import. Each extra source adds mapping and testing.</li>
            </ul>

            <h3 id="data-condition" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">
              The condition and complexity of your data
            </h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Clean data is cheaper to move. HighLevel&rsquo;s CSV import requires every row to have at least a name, email or phone number, and date, dropdown and checkbox values must match HighLevel&rsquo;s formats. Work increases when the export has:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>duplicate contacts or companies;</li>
              <li>inconsistent phone and email formats;</li>
              <li>missing identifiers on some rows;</li>
              <li>unclear opt-out or consent status that has to be carried over correctly;</li>
              <li>dozens of custom fields and tags that need consolidating before they are recreated;</li>
              <li>relationships between contacts, companies and opportunities that must survive the move.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Someone has to do this cleanup: you, your team or the migration provider. If the provider does it, it is part of the quote.
            </p>

            <h3 id="records-beyond" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">
              The records you need beyond contacts
            </h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              This is where the data job can grow quickly. What HighLevel can accept depends on the record type and the import route:
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Record type</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">How it can come into GoHighLevel (per HighLevel&rsquo;s documentation, Dec 2026)</th>
                  </tr>
                </thead>
                <tbody>
                  {recordsTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.record}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.how}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Practically, there are three outcomes for any record: it imports cleanly, it imports with limitations, or it needs API development or manual work. Many providers handle history by storing key information as notes or keeping an archive export, rather than recreating live conversation threads. Two providers in our pricing table say old threads often do not come across as live conversations.
            </p>

            <h3 id="workflows" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">
              The number and complexity of workflows
            </h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Workflow rebuilding is usually one of the largest cost drivers in a migration. Workflows from other platforms cannot be copied into GoHighLevel. HighLevel&rsquo;s own migration guides tell you to recreate automations using HighLevel&rsquo;s triggers and actions.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">The work grows with:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>the number of workflows, which is why some packages cap them (AutogenCRM&rsquo;s starting package covers your top 10);</li>
              <li>conditional logic, such as if/else branches, wait conditions and goal events;</li>
              <li>long follow-up sequences with many emails and SMS messages;</li>
              <li>dependencies, where one workflow adds a tag or moves a stage that triggers another;</li>
              <li>logic differences between platforms, because a HubSpot sequence, a Keap campaign or an ActiveCampaign automation does not use the same building blocks as a HighLevel workflow;</li>
              <li>testing, because every rebuilt workflow needs test contacts run through each branch before real leads enter it.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A business with five linear follow-ups and a business with forty branching automations can have identical contact lists and still receive quotes thousands of dollars apart. If your automations are a major part of the move, our{' '}
              <Link href="/services/workflow-automation" className="text-[#0E9BF0] hover:underline">workflow automation service</Link>{' '}
              page explains how we approach the rebuild itself.
            </p>

            <h3 id="funnels" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">
              Funnels, websites, forms and calendars
            </h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Here the difference is between moving an asset and rebuilding it.
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Moving is possible in some cases:</strong> HighLevel&rsquo;s Marketplace sells funnel and website migrations priced per page, ClickFunnels funnels can be pulled in with an import tool, and WordPress sites can move to HighLevel&rsquo;s WordPress hosting.</li>
              <li><strong className="text-[#1A2236]">Rebuilding is needed for most other pages, forms, surveys and booking flows,</strong> especially where they include custom code, embedded tools or platform-specific features.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The quote depends on page count, design complexity, the number of forms and where their submissions go, calendar rules (availability, round-robin, reminders) and any payments or memberships attached to the pages.
            </p>

            <h3 id="integrations" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">
              Integrations, payments and communication infrastructure
            </h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              This is the third job, and it is the one most often left out of headline prices. ClonePartner&rsquo;s page, for example, states that reconnecting integrations is not part of its migration.
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Third-party integrations and API connections</strong> must be set up again and re-authenticated in HighLevel. Snapshots do not carry integrations or third-party account connections. If you need custom connections built, see our{' '}
                <Link href="/services/integrations" className="text-[#0E9BF0] hover:underline">integrations service</Link>.
              </li>
              <li><strong className="text-[#1A2236]">Zapier or other middleware chains</strong> must be pointed at the new account and tested.</li>
              <li><strong className="text-[#1A2236]">Payment gateways such as Stripe</strong> have to be connected in HighLevel Payments, and any products, offers and subscriptions linked to them.</li>
              <li><strong className="text-[#1A2236]">Email sending domains and DNS</strong> need setting up and authenticating in HighLevel. Our guide on{' '}
                <Link href="/blog/connect-sending-domain-gohighlevel" className="text-[#0E9BF0] hover:underline">how to set up a sending domain in GoHighLevel</Link>{' '}
                walks through it.
              </li>
              <li><strong className="text-[#1A2236]">Phone number porting</strong> follows HighLevel&rsquo;s port-in process. HighLevel&rsquo;s guide estimates about 2 to 4 weeks for fewer than 50 numbers after the required documents are submitted, and about 6 to 8 weeks for larger or more complex ports. These are estimates, not guarantees, and HighLevel advises keeping the numbers active with your current provider until the port is confirmed. Porting a number does not move its contacts, conversation history, analytics, recordings or voicemail.</li>
              <li><strong className="text-[#1A2236]">A2P 10DLC registration</strong> does not automatically move with a ported number. You need to check that your US local numbers are tied to an approved campaign in HighLevel before sending SMS. See{' '}
                <Link href="/blog/a2p-10dlc-fees-explained" className="text-[#0E9BF0] hover:underline">A2P 10DLC fees explained</Link>{' '}
                for current costs.
              </li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Keep labour and pass-through fees separate when you compare quotes. A provider charges for the time it takes to reconnect these services. Fees such as A2P registration are charged by HighLevel and its carriers, not by the migration provider.
            </p>

            <h3 id="agencies" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">
              Agencies migrating multiple client accounts
            </h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Moving an agency is a bigger job than moving a single business. Each client sub-account has its own data, workflows, phone numbers, sending domains and integrations, so most of the work repeats for every client. On top of that come coordination with each client, a cutover schedule that avoids disrupting their leads, and testing across every account. Snapshots help. Once one sub-account is built, a snapshot can copy its reusable HighLevel configuration (workflows, pipelines, custom fields, calendars, forms, funnels and templates) into other sub-accounts. But HighLevel&rsquo;s documentation is clear that snapshots do not carry contacts, appointments, conversations, Stripe connections or third-party integrations. Each client&rsquo;s data and connections still have to be moved and reconnected individually.
            </p>

            <h3 id="testing" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">
              Testing, parallel running, training and post-migration support
            </h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              These activities make a migration safer, and they are where quotes differ quietly. Check whether each is included:
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Record reconciliation:</strong> comparing record counts and spot-checking fields between the old system and GoHighLevel.</li>
              <li><strong className="text-[#1A2236]">Workflow testing:</strong> running test contacts through every rebuilt automation.</li>
              <li><strong className="text-[#1A2236]">Parallel running:</strong> keeping the old platform live for a period while GoHighLevel takes over, which also means paying for both.</li>
              <li><strong className="text-[#1A2236]">Training:</strong> showing your team how to work in the new account.</li>
              <li><strong className="text-[#1A2236]">Post-migration support:</strong> the window in which fixes are included. Among published packages, this ranges from 7 days (Software Sahayak&rsquo;s Full Platform tier) to 6 months of maintenance on what was built (Autoesta).</li>
            </ul>

            <h2 id="basic-standard-full" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Basic, Standard and Full GoHighLevel Migrations: What Is the Difference?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Most migration quotes fall into one of three broad scopes. We have deliberately not attached prices to these tiers: use the published examples above for that, and expect your own quote to depend on your account.
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]"></th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Basic (data-focused) migration</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Standard migration</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Full migration</th>
                  </tr>
                </thead>
                <tbody>
                  {scopeTiers.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.tier}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.scope}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.work}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.excluded}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="outside-fee" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Costs That Are Often Outside the Migration Fee
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              A migration quote usually covers labour. Your total cost of switching can include several things that sit outside it:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {outsideFee.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Leaving exports until the last minute can also be costly. Check how long your current platform keeps your data accessible after cancellation, and do not cancel until exports and history are safely stored. Our article on{' '}
              <Link href="/blog/ghl-migration-mistakes" className="text-[#0E9BF0] hover:underline">common GoHighLevel migration mistakes</Link>{' '}
              covers this and other avoidable problems.
            </p>

            <h2 id="two-agencies" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Moving Between Two GoHighLevel Agencies Is a Different Job
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Not every &ldquo;migration&rdquo; is a move from another CRM. There are three different processes, and they are priced very differently:
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Situation</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">How it works</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Relative effort</th>
                  </tr>
                </thead>
                <tbody>
                  {agencyTransferTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.situation}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.how}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.effort}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If you are moving an existing GoHighLevel account from one agency to another, read our guide on{' '}
              <Link href="/blog/how-to-transfer-ghl-sub-account" className="text-[#0E9BF0] hover:underline">how to transfer a GoHighLevel sub-account</Link>{' '}
              rather than budgeting for a full migration.
            </p>

            <h2 id="diy-vs-specialist" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Should You Migrate to GoHighLevel Yourself or Hire a Specialist?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              You do not always need to hire a migration specialist. Your options are doing it yourself, hiring a freelancer or using a migration agency, and the right choice depends on the three jobs.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">DIY can be reasonable when:</strong></p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {diyWhen.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              HighLevel&rsquo;s CSV importer, the native HubSpot importer and the Marketplace funnel and website migrations exist precisely so smaller accounts can move without outside help. Our{' '}
              <Link href="/blog/gohighlevel-migration-checklist" className="text-[#0E9BF0] hover:underline">GoHighLevel migration checklist</Link>{' '}
              is a good place to start.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Specialist help is usually worth considering when:</strong></p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {specialistWhen.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">Freelancer or agency?</strong> A freelancer can be a good fit for a well-defined, smaller job, such as rebuilding a fixed list of workflows. An agency or dedicated GoHighLevel migration service is more useful when the project needs planning, several skill sets (data, automation, DNS, telephony) and someone accountable for the whole cutover. For hourly and project rates, see{' '}
              <Link href="/blog/how-much-does-it-cost-to-hire-a-gohighlevel-expert" className="text-[#0E9BF0] hover:underline">what it costs to hire a GoHighLevel expert</Link>.
            </p>

            <h2 id="accurate-quote" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to Get an Accurate GoHighLevel Migration Quote
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The fastest way to get a reliable quote is to give providers the same, specific information. Send this checklist to every provider you are comparing:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880]">
              {quoteChecklist.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#0E9BF0] mt-0.5">&#9744;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Even with this list, a reliable quote needs a review of the actual account. Treat any fixed price given without looking at your data, automations and integrations as an estimate.
            </p>

            <h2 id="questions-before-sign" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Questions to Ask Before Accepting a Migration Quote
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Once you have quotes, compare them on scope. These questions show you what each price really includes:
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              {quoteQuestions.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Be careful with promises of &ldquo;zero data loss&rdquo; or &ldquo;zero downtime&rdquo;. A good provider can reduce risk with data mapping, test imports, record-count reconciliation, field validation, workflow testing, a controlled cutover and parallel running where appropriate. No provider can guarantee that every type of historical data or configuration will transfer, because some of it, such as live conversation threads from another platform, cannot be imported in the same form. For a fuller list of questions about process, see{' '}
              <Link href="/blog/what-a-gohighlevel-migration-service-migrates" className="text-[#0E9BF0] hover:underline">what a GoHighLevel migration service actually migrates</Link>.
            </p>

            <h2 id="ghl-scale-up-approach" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How GHL Scale Up Approaches Migration Scoping
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              At GHL Scale Up, CRM migration into GoHighLevel is one of our core services. Our stated approach is to scope the work before pricing it:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {ghlApproach.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              We do not publish a single migration price for the same reason this article exists: the three jobs vary too much from one account to the next.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If you are comparing quotes, send us your source platform, approximate record counts, a list of your workflows and the integrations you rely on. We will tell you what moves cleanly, what needs rebuilding and what has to be reconnected. Start with our{' '}
              <Link href="/services/migration" className="text-[#0E9BF0] hover:underline">GoHighLevel migration service</Link>.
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

            <div className="mt-8 pt-6 border-t border-[#DDE1E9]">
              <h3 className="text-base font-bold text-[#1A2236] mb-4">Sources</h3>
              <p className="text-xs text-[#5C6880] italic mb-3">Checked 10 December 2026 unless stated.</p>
              <ul className="space-y-2 text-sm text-[#5C6880] list-disc list-inside">
                {sources.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-[#0B1628] to-[#1C2E4A] rounded-xl p-6 text-center my-6">
              <p className="text-white/80 text-sm mb-4 max-w-lg mx-auto">
                <strong className="text-white">Still have questions about your GoHighLevel migration cost?</strong>
              </p>
              <p className="text-white/60 text-sm mb-4 max-w-lg mx-auto">
                Talk to our GHL experts directly. We&rsquo;ll help you scope it.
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
                <Link href="/blog/what-a-gohighlevel-migration-service-migrates" className="text-sm text-[#0E9BF0] hover:underline">What a GoHighLevel Migration Service Migrates &rarr;</Link>
                <Link href="/blog/ghl-migration-timeline" className="text-sm text-[#0E9BF0] hover:underline">GHL Migration Timeline &rarr;</Link>
                <Link href="/blog/hubspot-to-gohighlevel-migration" className="text-sm text-[#0E9BF0] hover:underline">HubSpot to GoHighLevel Migration &rarr;</Link>
                <Link href="/blog/clickfunnels-to-gohighlevel-migration" className="text-sm text-[#0E9BF0] hover:underline">ClickFunnels to GoHighLevel Migration &rarr;</Link>
                <Link href="/blog/salesforce-to-gohighlevel-migration" className="text-sm text-[#0E9BF0] hover:underline">Salesforce to GoHighLevel Migration &rarr;</Link>
                <Link href="/blog/ghl-migration-mistakes" className="text-sm text-[#0E9BF0] hover:underline">Common GoHighLevel Migration Mistakes &rarr;</Link>
                <Link href="/blog/gohighlevel-migration-checklist" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Migration Checklist &rarr;</Link>
                <Link href="/blog/how-to-transfer-ghl-sub-account" className="text-sm text-[#0E9BF0] hover:underline">How to Transfer a GHL Sub-Account &rarr;</Link>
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
                Provider prices and HighLevel documentation checked 10 December 2026. Provider prices change often, so check the linked provider pages before relying on any figure. This article is general information, not legal advice.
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