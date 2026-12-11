// app/case-studies/gohighlevel-implementation-marketing-agency/CaseStudyContent.tsx
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';

const ASSET = '/case-study/major-marketing';

const images = {
      clutch: `${ASSET}/01-clutch-review.png`,
      google: `${ASSET}/02-google-review.png`,
      clutchRatings: `${ASSET}/03-clutch-ratings.png`,
      clutchScope: `${ASSET}/04-clutch-scope.png`,
      clutchResults: `${ASSET}/05-clutch-results.png`,
      workflowFolders: `${ASSET}/06-workflow-folders.jpg`,
      sales01to05: `${ASSET}/07-sales-team-workflows-01-05.jpg`,
      sales04to09: `${ASSET}/08-sales-team-workflows-04-09.jpg`,
      voiceAgent: `${ASSET}/09-voice-ai-agent.jpg`,
      calendars: `${ASSET}/10-calendar-settings.jpg`,
      pipelines: `${ASSET}/11-pipelines.jpg`,
      ownership: `${ASSET}/12-opportunity-ownership.jpg`,
      customFields: `${ASSET}/13-custom-fields.jpg`,
      customValues: `${ASSET}/14-custom-values.jpg`,
      tags: `${ASSET}/15-tags.jpg`,
      websites: `${ASSET}/16-websites.jpg`,
      funnels: `${ASSET}/17-funnels.jpg`,
      forms: `${ASSET}/18-forms.jpg`,
      reputation: `${ASSET}/19-lead-reputation-workflows.jpg`,
      reputationDraft: `${ASSET}/20-mm04-reputation-draft.jpg`,
      trustCenter: `${ASSET}/21-trust-center.jpg`,
      a2pBrand: `${ASSET}/22-a2p-brand.jpg`,
      a2pCampaign: `${ASSET}/23-a2p-campaign.jpg`,
      snapshot: `${ASSET}/24-snapshot-summary.jpg`,
      snapshotExpanded: `${ASSET}/25-snapshot-expanded.jpg`,
      bookingDraft: `${ASSET}/26-mm02-booking.jpg`,
      leadCaptureDraft: `${ASSET}/27-mm01-lead-capture.jpg`,
      salesDraft: `${ASSET}/28-mm03-sales.jpg`,
      nurtureDraft: `${ASSET}/29-mm05-nurture.jpg`,
      topLevelDraft: `${ASSET}/30-top-level-workflows.jpg`,
};

const toc = [
      ['reviews', 'Reviews'], ['glance', 'Overview'], ['challenge', 'Challenge'],
      ['approach', 'Approach'], ['architecture', 'System'], ['sales', 'Sales'],
      ['voice', 'Voice AI'], ['crm', 'CRM'], ['reputation', 'Reputation'],
      ['messaging', 'Messaging'], ['snapshot', 'Snapshot'], ['status', 'Status'],
      ['results', 'Results'], ['lessons', 'Lessons'], ['faq', 'FAQs'],
] as const;

const projectRows = [
      ['Client', 'Major Marketing, a marketing agency'],
      ['Location', 'Saskatoon, Saskatchewan, Canada'],
      ['Platform', 'GoHighLevel (HighLevel)'],
      ['Engagement', 'Build and training, started June 2026, ongoing'],
      ['Scope', 'CRM data and pipelines, sales workflows, Voice AI, calendars, web assets, messaging registration, snapshot, team training'],
      ['Workflows', '32 in the account: 11 published, 21 draft'],
      ['Reusable package', 'MM Snapshot v2: 66 assets, including 18 workflows'],
      ['Registrations approved', 'US A2P 10DLC brand and campaign; SHAKEN/STIR'],
      ['Status basis', 'Screenshots taken during the build (latest visible date September 2026)'],
];

const salesRows = [
      ['Arrival', '01 New Lead Intake', 'Starts the sales process when a lead comes in'],
      ['First contact', '02 Call Cadence', 'Structures follow-up calls so they do not rely on memory'],
      ['Longer follow-up', '03 Nurture, 21 Days', 'Keeps contact with leads who have not moved forward yet'],
      ['Booking', '04 Interested To Booking', 'Handles the move from conversation to scheduled call'],
      ['Meeting', '05 Appointment Booked', 'Manages the scheduled appointment'],
      ['Missed meeting', '06 No-Show Recovery', 'Follows up when a prospect does not attend'],
      ['Response', '08 Reply Detector', 'Picks up when a lead answers'],
      ['Won deal', '09 Closed Won Attribution', 'Records where won business came from'],
];

const crmRows = [
      ['Pipelines', '2: a general pipeline (11 stages) and a sales pipeline (10 stages)', 'Show where each opportunity stands'],
      ['Custom fields', '67: 46 contact, 11 opportunity, 10 company', 'Store details such as lead source, service interest and best callback time'],
      ['Custom values', '22', 'Hold reusable business details in one place, which helps with rebranding'],
      ['Tags', '43', 'Mark lead source, opt-in, nurture exit and do-not-contact'],
      ['Team and ownership', 'Users for the owner, sales lead and sales team', 'Leads can be assigned and tracked per person'],
];

const snapshotRows = [
      ['Workflows', '32', '18'], ['Tags', '43', '28'], ['Custom fields', '67', '8'],
      ['Custom values', '22', '7'], ['Pipelines', '2', '1'], ['Knowledge base', 'Present', '1'],
      ['Dashboard', 'Not counted', '1'], ['Contact view', 'Not counted', '1'],
      ['Review settings', 'Not counted', '1'], ['Calendars', '4', '0'], ['Forms', '5', '0'],
      ['Websites', '2', '0'], ['Funnels', '3', '0'], ['Voice AI agents', '1', '0'],
      ['Conversation AI agents', '3', '0'],
];

const statusRows = [
      ['Sales Team', '9', '8', '1', 89], ['Lead and reputation package', '4', '3', '1', 75],
      ['MM 01 Lead Capture', '3', '0', '3', 0], ['MM 02 Booking', '5', '0', '5', 0],
      ['MM 03 Sales', '1', '0', '1', 0], ['MM 04 Reputation', '3', '0', '3', 0],
      ['MM 05 Nurture', '2', '0', '2', 0], ['Top level', '5', '0', '5', 0],
      ['Total', '32', '11', '21', 34],
] as const;

const faqs = [
      ['What did GHL Scale Up build for Major Marketing?', 'A GoHighLevel system with CRM pipelines and fields, sales workflows, a Voice AI booking agent, round-robin calendars, web assets, approved US messaging registration and a 66-asset snapshot.'],
      ['How did GHL Scale Up help Major Marketing learn GoHighLevel?', 'Through weekly training sessions with practice tasks and time for questions, followed by guidance on real client projects. Major Marketing says the focus was on AI agents and automations.'],
      ['Were all the workflows live?', 'No. In the build screenshots, 11 of 32 were published and 21 were in draft.'],
      ['What does this marketing agency snapshot include?', 'It includes 18 workflows, 28 tags, 8 custom fields, 7 custom values, 1 pipeline, 1 knowledge base, 1 dashboard, 1 contact view and review settings.'],
      ['Can GoHighLevel Voice AI book strategy calls?', 'Yes, it can be set up to book into a GoHighLevel calendar, which is how this agent is designed. Booking volumes for this account are not reported.'],
      ['Does US A2P approval make Canadian texting compliant?', "No. A2P is a US registration. Canada's consent, identification and unsubscribe requirements apply separately."],
];

type ShotItem = { src: string; alt: string; caption: string };

const salesGallery: ShotItem[] = [
      { src: images.workflowFolders, alt: 'Workflow list in GoHighLevel showing folders for lead capture, booking, sales and the sales team', caption: 'All workflow folders' },
      { src: images.sales01to05, alt: 'Sales team workflows 01 to 05 in GoHighLevel, each marked Published', caption: 'Sales 01 to 05' },
      { src: images.sales04to09, alt: 'Sales team workflows 04 to 09, with the WhatsApp opt-in workflow marked Draft', caption: 'Sales 04 to 09' },
];

const crmGalleryOne: ShotItem[] = [
      { src: images.pipelines, alt: 'Pipeline list showing a general pipeline with 11 stages and a sales pipeline with 10 stages', caption: 'Pipelines' },
      { src: images.ownership, alt: 'Opportunity settings allowing different owners for contacts and opportunities', caption: 'Ownership settings' },
      { src: images.customFields, alt: 'Custom fields screen showing 67 fields across contact, opportunity and company records', caption: 'Custom fields' },
      { src: images.customValues, alt: 'Custom values list with reusable business details, email and phone redacted', caption: 'Custom values' },
      { src: images.tags, alt: 'Tag list including do-not-contact, WhatsApp opt-in and lead-source tags', caption: 'Tags' },
];

const crmGalleryTwo: ShotItem[] = [
      { src: images.websites, alt: 'List of two websites in the account', caption: 'Websites' },
      { src: images.funnels, alt: 'List of three funnels in the account', caption: 'Funnels' },
      { src: images.forms, alt: 'List of five forms, editor names redacted', caption: 'Forms' },
];

const statusGallery: ShotItem[] = [
      { src: images.bookingDraft, alt: 'MM 02 Booking folder with confirmation and reminder workflows marked Draft', caption: 'Booking' },
      { src: images.leadCaptureDraft, alt: 'MM 01 Lead Capture folder with three workflows marked Draft', caption: 'Lead capture' },
      { src: images.salesDraft, alt: 'MM 03 Sales folder with the estimate follow-up sequence marked Draft', caption: 'Sales' },
      { src: images.nurtureDraft, alt: 'MM 05 Nurture folder with two workflows marked Draft', caption: 'Nurture' },
      { src: images.topLevelDraft, alt: 'Top level workflows marked Draft', caption: 'Top level' },
];

function Wrap({ children, className = '' }: { children: ReactNode; className?: string }) {
      return <div className={`mx-auto w-full max-w-[1080px] px-5 md:px-6 ${className}`}>{children}</div>;
}

function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
      return (
            <>
                  <p className="mb-2 font-[var(--font-poppins)] text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0569a8]">{kicker}</p>
                  <h2 className="mb-[22px] max-w-[24em] font-[var(--font-poppins)] text-[clamp(25px,3vw,35px)] font-bold leading-tight tracking-[-0.01em] text-[#1a202c]">{title}</h2>
            </>
      );
}

function DataTable({ headers, rows, className = '' }: { headers: string[]; rows: readonly (readonly (string | number)[])[]; className?: string }) {
      return (
            <div className="my-7 w-full overflow-hidden rounded-xl border border-[#e2e8f0] bg-white">
                  <div className="w-full overflow-x-auto">
                        <table className={`w-full border-collapse text-left text-[14px] leading-[1.5] sm:text-[15px] ${className}`}>
                              <thead className="bg-[#0b1421] text-white">
                                    <tr>{headers.map((h) => <th key={h} className="px-3 py-3 font-[var(--font-poppins)] text-[12px] font-semibold sm:px-4 sm:text-[13.5px]">{h}</th>)}</tr>
                              </thead>
                              <tbody>
                                    {rows.map((row, i) => (
                                          <tr key={i} className={i % 2 ? 'bg-[#fbfcfe]' : 'bg-white'}>
                                                {row.map((cell, j) => <td key={j} className="border-t border-[#e2e8f0] px-3 py-3 align-top text-[#2d3748] sm:px-4">{cell}</td>)}
                                          </tr>
                                    ))}
                              </tbody>
                        </table>
                  </div>
            </div>
      );
}

function Shot({ item, onOpen }: { item: ShotItem; onOpen: (item: ShotItem) => void }) {
      const [failed, setFailed] = useState(false);
      return (
            <figure className="my-6 min-w-0">
                  <button type="button" onClick={() => onOpen(item)} aria-label={`Enlarge: ${item.alt}`} className="group block w-full overflow-hidden rounded-xl border border-[#e2e8f0] bg-white p-0 text-left shadow-[0_18px_40px_-28px_rgba(11,20,33,.5)] focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#0e9bf0]">
                        {failed ? (
                              <span className="flex min-h-48 items-center justify-center bg-[#f1f4f8] px-5 py-10 text-center text-sm text-slate-500">{item.caption}</span>
                        ) : (
                              <Image src={item.src} alt={item.alt} width={1400} height={850} sizes="(max-width: 768px) 100vw, 1080px" className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.01]" onError={() => setFailed(true)} />
                        )}
                  </button>
                  <figcaption className="mt-2.5 text-[13.5px] text-[#4a5568]">{item.caption}</figcaption>
            </figure>
      );
}

function Gallery({ items, onOpen, title }: { items: ShotItem[]; onOpen: (item: ShotItem) => void; title?: string }) {
      const [active, setActive] = useState(0);
      return (
            <div className="my-7">
                  {title && <h3 className="mb-3 font-[var(--font-poppins)] text-lg font-semibold text-[#1a202c]">{title}</h3>}
                  <div className="mb-3 flex flex-wrap gap-2">
                        {items.map((item, i) => (
                              <button key={item.src} type="button" onClick={() => setActive(i)} aria-pressed={active === i} className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition ${active === i ? 'border-[#0b1421] bg-[#0b1421] text-white' : 'border-[#e2e8f0] bg-white text-[#4a5568] hover:border-[#0e9bf0]'}`}>
                                    {item.caption.length > 32 ? `${item.caption.slice(0, 29)}…` : item.caption}
                              </button>
                        ))}
                  </div>
                  <Shot item={items[active]} onOpen={onOpen} />
            </div>
      );
}

function Timeline() {
      const entries = [
            ['June 2026', 'Engagement begins'], ['17 July 2026', 'A2P brand created'],
            ['31 July 2026', 'MM Snapshot created'], ['4 August 2026', 'Snapshot last updated (v2)'],
            ['13 November 2026', 'Client review published on Clutch'],
      ];
      return (
            <aside aria-label="Dated project milestones" className="mt-2 rounded-xl border border-[#e2e8f0] bg-[#f8f9fb] p-6">
                  <h3 className="font-[var(--font-poppins)] text-lg font-semibold text-[#1a202c]">Dates on record</h3>
                  <ol className="mt-4">
                        {entries.map(([date, label], i) => <li key={date} className={`relative border-l-2 border-[#e2e8f0] pl-5 ${i === entries.length - 1 ? 'pb-0' : 'pb-4'}`}>
                              <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-[#f8d000] shadow-[0_0_0_1px_#d3b100]" />
                              <time className="block font-[var(--font-poppins)] text-sm font-semibold text-[#1a202c]">{date}</time>
                              <span className="text-sm text-[#4a5568]">{label}</span>
                        </li>)}
                  </ol>
            </aside>
      );
}

export default function CaseStudyContent() {
      const [activeSection, setActiveSection] = useState('reviews');
      const [lightbox, setLightbox] = useState<ShotItem | null>(null);
      const [activeReputationTab, setActiveReputationTab] = useState<'package' | 'mm04'>('package');
      const [activeSnapshotTab, setActiveSnapshotTab] = useState<'summary' | 'expanded'>('summary');

      useEffect(() => {
            const nodes = toc.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
            const observer = new IntersectionObserver((entries) => {
                  entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id); });
            }, { rootMargin: '-25% 0px -65% 0px', threshold: 0 });
            nodes.forEach((node) => observer.observe(node));
            return () => observer.disconnect();
      }, []);

      useEffect(() => {
            if (!lightbox) return;
            const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setLightbox(null); };
            window.addEventListener('keydown', onKey);
            document.body.style.overflow = 'hidden';
            return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
      }, [lightbox]);

      const openShot = (item: ShotItem) => setLightbox(item);

      return (
            <article className="relative bg-white text-[#1a202c] [overflow-wrap:anywhere]">
                  {/* HERO */}
                  <section className="bg-[radial-gradient(900px_500px_at_88%_-10%,#12365a_0,transparent_65%),linear-gradient(110deg,#0b1421,#0b1628)] pb-0 pt-8 text-white">
                        <Wrap>
                              <nav aria-label="Breadcrumb" className="text-[13px] text-[#94a3b8]">
                                    <ol className="flex flex-wrap gap-2">
                                          <li><Link href="/" className="text-[#cbd5e1] hover:text-white">Home</Link></li><li aria-hidden="true">›</li>
                                          <li><Link href="/case-studies" className="text-[#cbd5e1] hover:text-white">Case Studies</Link></li><li aria-hidden="true">›</li>
                                          <li aria-current="page">Major Marketing</li>
                                    </ol>
                              </nav>
                              <ul className="mb-[18px] mt-8 flex list-none flex-wrap gap-2">
                                    {['GoHighLevel case study', 'Marketing agency', 'Saskatoon, Canada', 'Build and training'].map((tag) => <li key={tag} className="rounded-full border border-[#25c97d]/45 bg-[#25c97d]/10 px-[13px] py-[3px] text-[12.5px] text-[#6ee7b1]">{tag}</li>)}
                              </ul>
                              <h1 className="max-w-[19.5em] font-[var(--font-poppins)] text-[clamp(30px,4.6vw,52px)] font-extrabold leading-[1.16] tracking-[-0.015em]">GoHighLevel Implementation for a Marketing Agency: <span className="text-[#f8d000]">Sales Workflows, Voice AI and a Reusable Snapshot</span></h1>
                              <p className="mt-5 max-w-[46em] text-[19px] leading-relaxed text-[#e2e8f0]">GHL Scale Up built a GoHighLevel system for Major Marketing, a new marketing agency in Saskatoon, Canada, around one repeatable path: enquiry, booked call, then sales follow-up. We also trained its team to use the platform.</p>
                              <p className="mt-4 max-w-[46em] text-[#cbd5e1]">Not everything was switched on. In the build record, 11 of 32 workflows were published and 21 were in draft. This case study shows both, and reports no lead, booking or revenue results.</p>
                              <div className="my-[30px] mb-[46px] flex flex-wrap gap-3">
                                    <Link href="https://www.ghlscaleup.com/book-a-call" className="rounded-lg bg-[#f8d000] px-[22px] py-[13px] font-[var(--font-poppins)] text-[15px] font-semibold leading-tight text-[#111827] transition hover:brightness-105">Book a free 45-minute strategy call</Link>
                                    <Link href="#architecture" className="rounded-lg border border-[#475569] px-[22px] py-[13px] font-[var(--font-poppins)] text-[15px] font-semibold leading-tight text-white transition hover:bg-white/5">See how the system fits together</Link>
                              </div>
                              <ul className="grid list-none grid-cols-2 border-t border-white/10 sm:grid-cols-4">
                                    {[
                                          ['11 / 32', 'workflows published in the account'], ['66', 'assets in the reusable snapshot'],
                                          ['Approved', 'US A2P brand and campaign, SHAKEN/STIR'], ['5.0 ★', "client's rating on Clutch"],
                                    ].map(([value, label], i) => <li key={value} className={`py-5 pr-3 sm:py-6 ${i % 2 ? 'border-l border-white/10 pl-4 sm:pl-5' : ''} ${i > 1 ? 'border-t border-white/10 sm:border-t-0' : ''}`}>
                                          <b className="block whitespace-nowrap font-[var(--font-poppins)] text-[clamp(24px,3vw,34px)] font-bold leading-tight text-[#f8d000]">{value}</b>
                                          <span className="mt-1.5 block text-[13px] leading-snug text-[#a8b6ca]">{label}</span>
                                    </li>)}
                              </ul>
                        </Wrap>
                  </section>

                  {/* STICKY TABLE OF CONTENTS */}
                  <nav
                        aria-label="On this page"
                        className="sticky top-[64px] z-[60] w-full border-b border-[#e2e8f0] bg-white/95 shadow-sm backdrop-blur-md"
                  >
                        <Wrap className="!px-0 sm:!px-6">
                              <ul className="flex list-none gap-1 overflow-x-auto px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                                    {toc.map(([id, label]) => (
                                          <li key={id} className="shrink-0">
                                                <a
                                                      href={`#${id}`}
                                                      aria-current={activeSection === id ? 'true' : undefined}
                                                      className={`block whitespace-nowrap border-b-[3px] px-3 py-3 text-sm no-underline transition-colors ${activeSection === id
                                                            ? 'border-[#f8d000] font-semibold text-[#1a202c]'
                                                            : 'border-transparent text-[#4a5568] hover:text-[#1a202c]'
                                                            }`}
                                                >
                                                      {label}
                                                </a>
                                          </li>
                                    ))}
                              </ul>
                        </Wrap>
                  </nav>


                  {/* CLIENT REVIEWS */}
                  <section
                        id="reviews"
                        className="scroll-mt-12 bg-[#f8f9fb] py-10 sm:py-14 lg:py-[68px]"
                  >
                        <Wrap>
                              <SectionHeading
                                    kicker="Client reviews"
                                    title="What Major Marketing says about working with us"
                              />

                              {/* Clutch and Google reviews: always one column */}
                              <div className="grid grid-cols-1 gap-5 sm:gap-7 lg:gap-8">
                                    <Shot
                                          item={{
                                                src: images.clutch,
                                                alt: 'Clutch review of GHL Scale Up by Maheen Shahid, Director of Major Marketing, rated 5.0, dated 13 November 2026',
                                                caption: 'Clutch review, 13 November 2026'
                                          }}
                                          onOpen={openShot}
                                    />

                                    <Shot
                                          item={{
                                                src: images.google,
                                                alt: 'Five-star Google review of GHL Scale Up from Major Marketing',
                                                caption: 'Google review from Major Marketing'
                                          }}
                                          onOpen={openShot}
                                    />
                              </div>

                              {/* Full Clutch review */}

                              <details className="group mt-5 sm:mt-7 rounded-xl border border-[#e2e8f0] bg-white px-3 sm:px-5">
                                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-[var(--font-poppins)] text-sm sm:text-base font-semibold leading-relaxed text-[#1a202c] marker:hidden">
                                          <span>
                                                Read the full Clutch review: ratings, scope and results
                                          </span>

                                          {/* Plus icon: visible when closed */}
                                          <span className="shrink-0 text-xl font-semibold leading-none text-[#0066a6] group-open:hidden">
                                                +
                                          </span>

                                          {/* Minus icon: visible when open */}
                                          <span className="hidden shrink-0 text-xl font-semibold leading-none text-[#0066a6] group-open:inline">
                                                −
                                          </span>
                                    </summary>

                                    <div className="grid grid-cols-1 gap-4 pb-4 sm:gap-6 sm:pb-6">
                                          <Shot
                                                item={{
                                                      src: images.clutchRatings,
                                                      alt: 'Clutch ratings: quality 5.0, schedule 4.5, cost 5.0, willing to refer 5.0, with background and challenge',
                                                      caption: 'Ratings, background and challenge'
                                                }}
                                                onOpen={openShot}
                                          />

                                          <Shot
                                                item={{
                                                      src: images.clutchScope,
                                                      alt: 'Clutch review section describing weekly training sessions and the scope of work',
                                                      caption: 'Scope of the engagement'
                                                }}
                                                onOpen={openShot}
                                          />

                                          <Shot
                                                item={{
                                                      src: images.clutchResults,
                                                      alt: 'Clutch review section describing results and feedback',
                                                      caption: 'Results and feedback'
                                                }}
                                                onOpen={openShot}
                                          />
                                    </div>
                              </details>
                        </Wrap>
                  </section>


                  {/* PROJECT AT A GLANCE */}
                  <section id="glance" className="scroll-mt-12 py-10 sm:py-14 lg:py-[76px]">
                        <Wrap>
                              <SectionHeading kicker="Client and project" title="Project at a glance" />

                              {/* Project details and timeline */}
                              <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
                                    <div>
                                          <DataTable headers={['Item', 'Detail']} rows={projectRows} />
                                    </div>

                                    <Timeline />
                              </div>

                              {/* Account statistics - full content width */}
                              <div className="mt-10 sm:mt-12">
                                    <h3 className="mb-5 font-[var(--font-poppins)] text-lg font-semibold text-[#1a202c]">
                                          The account in numbers
                                    </h3>

                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
                                          {/* Card 1 */}
                                          <div className="min-h-[148px] rounded-2xl border border-[#e2e8f0] border-t-4 border-t-[#f8d000] bg-white p-5 sm:p-6 shadow-[0_10px_25px_-20px_rgba(11,20,33,0.35)]">
                                                <div className="font-[var(--font-poppins)] text-4xl sm:text-5xl font-extrabold leading-none text-[#1a202c]">
                                                      32
                                                </div>
                                                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#2d3748]">
                                                      workflows in the account, 11 published
                                                </p>
                                          </div>

                                          {/* Card 2 */}
                                          <div className="min-h-[148px] rounded-2xl border border-[#e2e8f0] border-t-4 border-t-[#f8d000] bg-white p-5 sm:p-6 shadow-[0_10px_25px_-20px_rgba(11,20,33,0.35)]">
                                                <div className="flex items-baseline font-[var(--font-poppins)] text-4xl sm:text-5xl font-extrabold leading-none text-[#1a202c]">
                                                      8<span className="ml-0.5 text-2xl sm:text-3xl text-[#94a3b8]">/9</span>
                                                </div>
                                                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#2d3748]">
                                                      sales team workflows published
                                                </p>
                                          </div>

                                          {/* Card 3 */}
                                          <div className="min-h-[148px] rounded-2xl border border-[#e2e8f0] border-t-4 border-t-[#f8d000] bg-white p-5 sm:p-6 shadow-[0_10px_25px_-20px_rgba(11,20,33,0.35)]">
                                                <div className="font-[var(--font-poppins)] text-4xl sm:text-5xl font-extrabold leading-none text-[#1a202c]">
                                                      66
                                                </div>
                                                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#2d3748]">
                                                      assets in MM Snapshot v2
                                                </p>
                                          </div>

                                          {/* Card 4 */}
                                          <div className="min-h-[148px] rounded-2xl border border-[#e2e8f0] border-t-4 border-t-[#f8d000] bg-white p-5 sm:p-6 shadow-[0_10px_25px_-20px_rgba(11,20,33,0.35)]">
                                                <div className="font-[var(--font-poppins)] text-4xl sm:text-5xl font-extrabold leading-none text-[#1a202c]">
                                                      4
                                                </div>
                                                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#2d3748]">
                                                      booking calendars
                                                </p>
                                          </div>

                                          {/* Card 5 */}
                                          <div className="min-h-[148px] rounded-2xl border border-[#e2e8f0] border-t-4 border-t-[#f8d000] bg-white p-5 sm:p-6 shadow-[0_10px_25px_-20px_rgba(11,20,33,0.35)]">
                                                <div className="font-[var(--font-poppins)] text-4xl sm:text-5xl font-extrabold leading-none text-[#1a202c]">
                                                      2
                                                </div>
                                                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#2d3748]">
                                                      pipelines, with 11 and 10 stages
                                                </p>
                                          </div>

                                          {/* Card 6 */}
                                          <div className="min-h-[148px] rounded-2xl border border-[#e2e8f0] border-t-4 border-t-[#f8d000] bg-white p-5 sm:p-6 shadow-[0_10px_25px_-20px_rgba(11,20,33,0.35)]">
                                                <div className="font-[var(--font-poppins)] text-4xl sm:text-5xl font-extrabold leading-none text-[#1a202c]">
                                                      67
                                                </div>
                                                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#2d3748]">
                                                      custom fields, plus 22 custom values and 43 tags
                                                </p>
                                          </div>
                                    </div>

                                    <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#4a5568]">
                                          These counts describe what was configured. They are not performance results.
                                    </p>
                              </div>
                        </Wrap>
                  </section>


                  {/* CHALLENGE */}
                  <section id="challenge" className="scroll-mt-12 bg-[#f8f9fb] py-14 sm:py-[76px]">
                        <Wrap>
                              <SectionHeading kicker="The starting point" title="What Major Marketing needed" />
                              <p className="max-w-[48em] text-[18px] leading-[1.65] text-[#2d3748]">Major Marketing was a new agency, and new to GoHighLevel. In its own words, it hired GHL Scale Up for support and training while starting the business, to understand the platform and use it to build and grow.</p>
                              <p className="mt-4 max-w-[48em] text-[#2d3748]">The build had two jobs. First, give the agency one repeatable route from a new enquiry to a booked call and consistent sales follow-up. Second, package selected parts of that setup so they could be reused without rebuilding them from a blank account.</p>
                              <h3 className="mb-3 mt-8 font-[var(--font-poppins)] text-lg font-semibold">Five goals set for the build</h3>
                              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                    {[
                                          ['01', 'Capture every lead', 'Form fills, calls and messages captured, tagged and routed.'],
                                          ['02', 'Book with less manual work', 'Automated scheduling, confirmations and reminders for strategy calls.'],
                                          ['03', 'A repeatable sales process', 'Call cadences, nurture sequences and no-show recovery.'],
                                          ['04', 'Build reputation', 'Review requests after a job and replies to Google reviews.'],
                                          ['05', 'Package it for reuse', 'A snapshot that gives a new account a configured starting point.'],
                                    ].map(([n, title, desc]) => <div key={n} className="rounded-xl border border-[#e2e8f0] border-l-4 border-l-[#25c97d] bg-white p-5">
                                          <span className="mb-2 block font-[var(--font-poppins)] text-sm font-bold text-[#0569a8]">{n}</span>
                                          <strong className="mb-2 block font-[var(--font-poppins)] text-base">{title}</strong>
                                          <span className="text-[15px] leading-relaxed text-[#4a5568]">{desc}</span>
                                    </div>)}
                              </div>
                              <p className="mt-3 text-sm text-[#4a5568]">Goals describe what the build set out to do, not measured outcomes.</p>
                        </Wrap>
                  </section>

                  {/* APPROACH */}
                  <section id="approach" className="scroll-mt-12 py-14 sm:py-[76px]">
                        <Wrap>
                              <SectionHeading kicker="Our implementation approach" title="Building the system and training the team" />
                              <p className="max-w-[48em] text-[18px] leading-[1.65] text-[#2d3748]">Major Marketing was new to the platform, so the work covered training as well as setup. Alongside the build, GHL Scale Up held weekly training sessions on GoHighLevel's features and tools, and the agency put more weight on AI agents and automations because those are the services it wants to offer.</p>
                              <ol className="my-7 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                    {[
                                          ['Weekly session', 'A walkthrough of specific features and tools.'],
                                          ['Practice tasks', 'The team applies what it learned.'],
                                          ['Questions', "Each session closes with the team's questions and concerns."],
                                          ['Real client work', 'Guidance continues as live projects begin.'],
                                    ].map(([title, desc], i) => <li key={title} className="rounded-xl bg-[#0b1421] p-5 text-white">
                                          <span className="mb-3 grid h-8 w-8 place-items-center rounded-full bg-[#f8d000] font-bold text-[#1a202c]">{i + 1}</span>
                                          <strong className="font-[var(--font-poppins)]">{title}</strong>
                                          <span className="mt-2 block text-sm leading-relaxed text-[#cbd5e1]">{desc}</span>
                                    </li>)}
                              </ol>
                              <p className="max-w-[48em] text-[#2d3748]">Sessions ran over virtual meetings, with email and messaging apps in between, and two to five people from GHL Scale Up were involved. The plan was not fixed in advance:</p>
                              <blockquote className="my-6 max-w-[48em] rounded-r-xl border-l-4 border-[#0e9bf0] bg-[#f8f9fb] px-6 py-5">
                                    <p className="font-[var(--font-poppins)] text-lg leading-relaxed">“Rather than following a rigid training structure, they take the time to understand our specific needs and adjust their guidance accordingly.”</p>
                                    <cite className="mt-3 block text-sm not-italic text-[#4a5568]">Maheen Shahid, Director, Major Marketing · Clutch review</cite>
                              </blockquote>
                              <p className="text-[#2d3748]">See how our <Link className="font-semibold text-[#0569a8] underline" href="https://www.ghlscaleup.com/services/training">GoHighLevel training services</Link> work.</p>
                        </Wrap>
                  </section>

                  {/* ARCHITECTURE */}
                  <section id="architecture" className="scroll-mt-12 bg-[#f8f9fb] py-14 sm:py-[76px]">
                        <Wrap>
                              <SectionHeading kicker="CRM and automation architecture" title="How the system fits together" />
                              <p className="max-w-[48em] text-[18px] leading-[1.65] text-[#2d3748]">A GoHighLevel implementation for marketing agencies works only if each tool hands the contact to the next one. In this design, a phone or web enquiry becomes a contact record, the call is booked into a shared calendar, the opportunity is tracked in a pipeline and workflows carry the follow-up.</p>
                              <div className="mt-8 rounded-2xl bg-[#0b1421] p-5 text-white sm:p-7">
                                    <ol className="grid list-none gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                          {[
                                                ['1', 'Enquiry', 'Phone call or web form'],
                                                ['2', 'Capture', 'Contact record with fields and tags'],
                                                ['3', 'Book', 'Voice AI and round-robin calendars'],
                                                ['4', 'Track', 'Opportunity in the sales pipeline'],
                                                ['5', 'Follow up', 'Cadence, nurture, no-show and reply workflows'],
                                                ['6', 'Review', 'Review requests after the work'],
                                          ].map(([n, title, desc]) => <li key={n} className="rounded-xl border border-[#26395a] bg-[#14233a] p-4">
                                                <b className="font-[var(--font-poppins)] text-sm text-[#f8d000]">{n}</b>
                                                <strong className="my-1 block font-[var(--font-poppins)]">{title}</strong>
                                                <span className="text-sm leading-relaxed text-[#b6c4d8]">{desc}</span>
                                          </li>)}
                                    </ol>
                                    <p className="mt-4 rounded-lg border border-dashed border-[#40577d] p-3 text-center text-sm text-[#cbd5e1]">Underneath it all: custom fields, custom values, tags and a knowledge base for the AI agents</p>
                              </div>
                              <p className="mt-3 text-sm text-[#4a5568]">Illustration of how the components relate. It is not a screenshot or a live-status map.</p>
                        </Wrap>
                  </section>

                  {/* SALES WORKFLOWS */}
                  <section id="sales" className="scroll-mt-12 py-14 sm:py-[76px]">
                        <Wrap>
                              <SectionHeading kicker="Sales automation" title="The sales team workflows" />
                              <p className="max-w-[48em] text-[18px] leading-[1.65] text-[#2d3748]">Sales pipeline automation is the core of the build. The Sales Team folder held nine workflows, and eight were published. Together they cover the points where an agency's own leads tend to need action: arrival, first contact, silence, booking, attendance, replies and the closed deal.</p>
                              <DataTable headers={['Stage', 'Published workflow', 'Role in the process']} rows={salesRows} />
                              <Gallery items={salesGallery} onOpen={openShot} />
                              <div className="mt-8 grid gap-7 md:grid-cols-2">
                                    <div><h3 className="mb-2 font-[var(--font-poppins)] text-lg font-semibold">Intake, call cadence and nurture</h3><p className="text-[#2d3748]">Intake gives every new lead the same starting point. The call cadence sets out the calling follow-up, and the 21-day nurture covers leads who are interested but not ready to book. Keeping these separate makes each one easier to test and change.</p></div>
                                    <div><h3 className="mb-2 font-[var(--font-poppins)] text-lg font-semibold">Booking, no-shows and replies</h3><p className="text-[#2d3748]">Booking and appointment workflows take over once a call is scheduled, and no-show recovery gives a missed meeting a defined next step. It was published but had not yet enrolled a contact. Reply detection lets the team take over when a person answers.</p></div>
                                    <div><h3 className="mb-2 font-[var(--font-poppins)] text-lg font-semibold">Closed-won attribution</h3><p className="text-[#2d3748]">Attribution closes the loop. When a deal is won, the system records its source, which gives the agency the data to compare where its clients come from.</p></div>
                              </div>
                              <p className="mt-5 text-[#2d3748]">A missed-call reminder to the account owner was published, while the Missed Call Text-Back workflow was still in draft.</p>

                              <div className="mt-6 rounded-xl border border-[#e2e8f0] bg-[#f8f9fb] p-5 sm:p-7">
                                    {/* Heading and primary CTA */}
                                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                          <strong className="font-[var(--font-poppins)] text-base font-semibold leading-relaxed text-[#1a202c] sm:text-lg">
                                                Want this follow-up process in your account?
                                          </strong>

                                          <Link
                                                className="inline-flex w-fit shrink-0 items-center justify-center rounded-xl bg-[#f8d000] px-7 py-3 font-[var(--font-poppins)] text-sm font-semibold text-[#1a202c] no-underline transition-colors hover:bg-[#eac500] sm:text-base"
                                                href="https://www.ghlscaleup.com/book-a-call"
                                          >
                                                Book a call
                                          </Link>
                                    </div>

                                    {/* Secondary link */}
                                    <p className="mt-4 text-sm leading-relaxed text-[#1a202c] sm:text-base">
                                          Or read about our{' '}
                                          <Link
                                                className="font-medium text-[#0569a8] underline underline-offset-2 hover:text-[#034f80]"
                                                href="https://www.ghlscaleup.com/services/workflow-automation"
                                          >
                                                workflow automation services
                                          </Link>.
                                    </p>
                              </div>

                        </Wrap>
                  </section>

                  {/* VOICE AI */}
                  <section id="voice" className="scroll-mt-12 bg-[#f8f9fb] py-14 sm:py-[76px]">
                        <Wrap>
                              <SectionHeading kicker="AI agent and booking system" title="The Voice AI agent for booking strategy calls" />
                              <p className="max-w-[48em] text-[18px] leading-[1.65] text-[#2d3748]">A Voice AI agent named Major Marketing Agent is attached to the agency's business number. It speaks as “Eryn” and is designed to take a caller through intake and book a free 30-minute strategy call.</p>
                              <div className="my-6 flex flex-wrap gap-2">
                                    {['First name', 'Mobile number', 'Email', 'Business name', 'Service of interest', 'Book the call'].map((x, i) => <span key={x} className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm ${i === 5 ? 'border-[#f8d000] bg-[#f8d000] font-semibold text-[#1a202c]' : 'border-[#e2e8f0] bg-white text-[#2d3748]'}`}><span className={`grid h-6 w-6 place-items-center rounded-full text-xs ${i === 5 ? 'bg-[#0b1421] text-white' : 'bg-[#0b1421] text-white'}`}>{i + 1}</span>{x}</span>)}
                              </div>
                              <div className="grid gap-4 sm:grid-cols-3">
                                    {[
                                          ['Honest disclosure', 'It answers honestly if a caller asks whether it is an AI.'],
                                          ['Knowledge limits', 'It shares only information from its connected knowledge base.'],
                                          ['Human handover', 'It can transfer a caller to a team member.'],
                                    ].map(([title, desc]) => <div key={title} className="rounded-xl border border-[#e2e8f0] border-l-4 border-l-[#25c97d] bg-white p-5"><strong className="font-[var(--font-poppins)]">{title}</strong><p className="mt-2 text-sm leading-relaxed text-[#4a5568]">{desc}</p></div>)}
                              </div>


                              <p className="mt-5 max-w-[48em] text-[#2d3748]">
                                    These guardrails matter more than the voice. A caller should be able to find out what they are talking to, get answers the business has approved and have a way to reach a person.
                              </p>

                              {/* Voice AI agent and calendar booking - vertical layout */}
                              <div className="mt-6 grid grid-cols-1 gap-6 sm:gap-8">

                                    {/* Voice AI agent */}
                                    <div className="w-full min-w-0">
                                          <Shot
                                                item={{
                                                      src: images.voiceAgent,
                                                      alt: 'Voice AI agent list showing Major Marketing Agent attached to a business phone number, number redacted',
                                                      caption: 'Voice AI agent attached to the business number (number redacted)'
                                                }}
                                                onOpen={openShot}
                                          />
                                    </div>

                                    {/* Calendars and booking */}
                                    <div className="w-full min-w-0">
                                          <h3 className="mb-2 font-[var(--font-poppins)] text-lg font-semibold text-[#1a202c]">
                                                Calendars and booking
                                          </h3>

                                          <p className="text-[#2d3748]">
                                                GoHighLevel Voice AI appointment booking depends on the calendar behind it. The account has two 30-minute round-robin calendars, one for sales and one for free strategy calls, plus personal calendars. The voice agent books callers into the strategy call calendar. Round-robin shares bookings across the assigned team members instead of sending every call to one diary.
                                          </p>

                                          <div className="mt-5 w-full">
                                                <Shot
                                                      item={{
                                                            src: images.calendars,
                                                            alt: 'GoHighLevel calendar settings listing personal, sales and strategy call calendars, identifiers redacted',
                                                            caption: 'Calendar settings (identifiers and a team member name redacted)'
                                                      }}
                                                      onOpen={openShot}
                                                />
                                          </div>
                                    </div>

                              </div>

                              <h3 className="mt-7 font-[var(--font-poppins)] text-lg font-semibold">Conversation AI for messages</h3>
                              <p className="mt-2 max-w-[48em] text-[#2d3748]">Three text-based agents were created. One, the Major Marketing AI Assistant, was set to Auto-Pilot on chat, Facebook, email and Instagram. The other two were switched off.</p>
                              <p className="mt-4 text-[#2d3748]">See how we approach <Link className="font-semibold text-[#0569a8] underline" href="https://www.ghlscaleup.com/services/ai-voice-agent">AI voice agent setup</Link> and <Link className="font-semibold text-[#0569a8] underline" href="https://www.ghlscaleup.com/services/calendar-booking">round-robin booking setup</Link>.</p>
                        </Wrap>
                  </section>

                  {/* CRM */}
                  <section id="crm" className="scroll-mt-12 py-14 sm:py-[76px]">
                        <Wrap>
                              <SectionHeading kicker="CRM setup" title="CRM data: pipelines, custom fields and tags" />
                              <p className="max-w-[48em] text-[18px] leading-[1.65] text-[#2d3748]">The <Link className="font-semibold text-[#0569a8] underline" href="https://www.ghlscaleup.com/services/crm-setup">GoHighLevel CRM setup</Link> is what lets the workflows know who a contact is and where they stand. Follow-up built on missing or inconsistent data sends the wrong message to the wrong person.</p>
                              <DataTable headers={['Component', 'In the account', 'Why it matters']} rows={crmRows} />
                              <Gallery items={crmGalleryOne} onOpen={openShot} title="CRM records and configuration" />
                              <p className="mt-5 max-w-[48em] text-[#2d3748]">The account also holds two websites, three funnels (including a two-step Major Marketing funnel) and five forms.</p>
                              <Gallery items={crmGalleryTwo} onOpen={openShot} title="Websites, funnels and forms" />
                        </Wrap>
                  </section>


{/* REPUTATION */}
<section
  id="reputation"
  className="scroll-mt-12 bg-[#f8f9fb] py-10 sm:py-14 lg:py-[76px]"
>
  <Wrap>
    <SectionHeading
      kicker="Reputation"
      title="Reviews and reputation"
    />

    <p className="max-w-[48em] text-base leading-[1.65] text-[#2d3748] sm:text-lg">
      Review request automation sits after the sale. The account has a lead and reputation workflow package, in which three of four workflows were published: auto-responding to Google reviews, requesting a review when a job is complete, and reminding the owner of a missed call. A separate set of three reputation workflows, labelled MM 04, was still in draft.
    </p>

    {/* Reputation tabs */}
    <div
      className="mt-6 flex flex-wrap items-center gap-2"
      role="tablist"
      aria-label="Reputation screenshots"
    >
      <button
        type="button"
        role="tab"
        id="reputation-tab-package"
        aria-selected={activeReputationTab === 'package'}
        aria-controls="reputation-panel"
        onClick={() => setActiveReputationTab('package')}
        className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
          activeReputationTab === 'package'
            ? 'border-[#111827] bg-[#111827] text-white'
            : 'border-[#dbe2ea] bg-white text-[#2d3748] hover:border-[#111827]'
        }`}
      >
        Lead and reputation package
      </button>

      <button
        type="button"
        role="tab"
        id="reputation-tab-mm04"
        aria-selected={activeReputationTab === 'mm04'}
        aria-controls="reputation-panel"
        onClick={() => setActiveReputationTab('mm04')}
        className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
          activeReputationTab === 'mm04'
            ? 'border-[#111827] bg-[#111827] text-white'
            : 'border-[#dbe2ea] bg-white text-[#2d3748] hover:border-[#111827]'
        }`}
      >
        MM 04 Reputation
      </button>
    </div>

    {/* Selected screenshot */}
    <div
      id="reputation-panel"
      role="tabpanel"
      aria-labelledby={
        activeReputationTab === 'package'
          ? 'reputation-tab-package'
          : 'reputation-tab-mm04'
      }
      className="mt-3 w-full min-w-0"
    >
      {activeReputationTab === 'package' ? (
        <Shot
          item={{
            src: images.reputation,
            alt: 'Lead and reputation workflow package with three published workflows and one draft',
            caption: 'Lead and reputation package'
          }}
          onOpen={openShot}
        />
      ) : (
        <Shot
          item={{
            src: images.reputationDraft,
            alt: 'MM 04 Reputation folder with three workflows marked Draft',
            caption: 'MM 04 Reputation folder, still in draft'
          }}
          onOpen={openShot}
        />
      )}
    </div>

    <p className="mt-6 max-w-[48em] text-sm leading-relaxed text-[#2d3748] sm:text-base">
      A review workflow that exists is not the same as one that is sending requests, so no review volume or rating change is reported here. See our{' '}
      <Link
        className="font-semibold text-[#0569a8] underline underline-offset-2"
        href="https://www.ghlscaleup.com/services/reputation-management"
      >
        review request automation
      </Link>{' '}
      service for how this part works.
    </p>
  </Wrap>
</section>


                  {/* MESSAGING */}
                  <section id="messaging" className="scroll-mt-12 py-14 sm:py-[76px]">
                        <Wrap>
                              <SectionHeading kicker="Messaging compliance" title="US messaging registration and caller ID" />
                              <p className="max-w-[48em] text-[18px] leading-[1.65] text-[#2d3748]">The account had its US messaging and calling registrations approved.</p>
                              <div className="my-6 grid gap-4 sm:grid-cols-3">
                                    {[
                                          ['A2P 10DLC brand', 'Approved (Standard), identity Verified'],
                                          ['A2P campaign', 'Verified (Low Volume)'],
                                          ['SHAKEN/STIR', 'Approved'],
                                    ].map(([title, value]) => <div key={title} className="rounded-xl border border-[#e2e8f0] border-t-4 border-t-[#25c97d] bg-white p-5"><strong className="font-[var(--font-poppins)]">{title}</strong><p className="mt-2 text-sm text-[#4a5568]">{value}</p></div>)}
                              </div>
                              <p className="max-w-[48em] text-[#2d3748]">A2P 10DLC is the registration US carriers use for business texting from standard 10-digit numbers. SHAKEN/STIR is a caller ID authentication framework for phone calls. Approval is not a measure of delivery or answer rates, and none are reported here.</p>
                              <Gallery items={[
                                    { src: images.trustCenter, alt: 'Trust Center showing A2P brand status and campaign status as Approved', caption: 'Trust Center' },
                                    { src: images.a2pBrand, alt: 'A2P brand registration marked Approved, Standard, identity Verified, identifier redacted', caption: 'Brand' },
                                    { src: images.a2pCampaign, alt: 'A2P campaign marked Verified with Low Volume use case, identifiers redacted', caption: 'Campaign' },
                              ]} onOpen={openShot} title="Trust Center registration screenshots" />
                              <div className="mt-5 rounded-xl border border-[#ecd36a] bg-[#fffbea] p-5">
                                    <strong className="font-[var(--font-poppins)]">US A2P approval does not make Canadian messaging compliant.</strong>
                                    <p className="mt-2 text-sm leading-relaxed text-[#4a5568]">Canada's anti-spam law has its own requirements for commercial electronic messages: <a className="font-semibold text-[#0569a8] underline" href="https://crtc.gc.ca/eng/com500/faq500.htm">consent, sender identification and an unsubscribe mechanism</a>. If you are a Canadian business, read our guide to <Link className="font-semibold text-[#0569a8] underline" href="https://www.ghlscaleup.com/blog/a2p-10dlc-canadian-numbers">A2P registration for Canadian numbers</Link>.</p>
                              </div>
                        </Wrap>
                  </section>


{/* SNAPSHOT */}
<section
  id="snapshot"
  className="scroll-mt-12 bg-[#f8f9fb] py-10 sm:py-14 lg:py-[76px]"
>
  <Wrap>
    <SectionHeading
      kicker="SaaS snapshot and deployment"
      title="What we packaged into the marketing agency snapshot"
    />

    <p className="max-w-[48em] text-base leading-[1.65] text-[#2d3748] sm:text-lg">
      A snapshot is HighLevel's way of copying selected setup from one sub-account into another. MM Snapshot v2 holds 66 assets. It is a selection from the account, not a copy of everything in it.
    </p>

    {/* Snapshot tabs */}
    <div
      className="mt-6 flex flex-wrap items-center gap-2"
      role="tablist"
      aria-label="Snapshot screenshots"
    >
      <button
        type="button"
        role="tab"
        id="snapshot-tab-summary"
        aria-selected={activeSnapshotTab === 'summary'}
        aria-controls="snapshot-panel"
        onClick={() => setActiveSnapshotTab('summary')}
        className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
          activeSnapshotTab === 'summary'
            ? 'border-[#111827] bg-[#111827] text-white'
            : 'border-[#dbe2ea] bg-white text-[#2d3748] hover:border-[#111827]'
        }`}
      >
        Asset summary
      </button>

      <button
        type="button"
        role="tab"
        id="snapshot-tab-expanded"
        aria-selected={activeSnapshotTab === 'expanded'}
        aria-controls="snapshot-panel"
        onClick={() => setActiveSnapshotTab('expanded')}
        className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
          activeSnapshotTab === 'expanded'
            ? 'border-[#111827] bg-[#111827] text-white'
            : 'border-[#dbe2ea] bg-white text-[#2d3748] hover:border-[#111827]'
        }`}
      >
        Expanded view
      </button>
    </div>

    {/* Selected snapshot image */}
    <div
      id="snapshot-panel"
      role="tabpanel"
      aria-labelledby={
        activeSnapshotTab === 'summary'
          ? 'snapshot-tab-summary'
          : 'snapshot-tab-expanded'
      }
      className="mt-3 w-full min-w-0"
    >
      {activeSnapshotTab === 'summary' ? (
        <Shot
          item={{
            src: images.snapshot,
            alt: 'Snapshot details window listing 66 assets in MM Snapshot version 2',
            caption: 'MM Snapshot v2 asset summary'
          }}
          onOpen={openShot}
        />
      ) : (
        <Shot
          item={{
            src: images.snapshotExpanded,
            alt: 'Snapshot details expanded to show the sales pipeline and workflow folders',
            caption: 'Pipeline and workflow folders expanded'
          }}
          onOpen={openShot}
        />
      )}
    </div>

    {/* Snapshot comparison table */}
    <div className="mt-8">
      <DataTable
        headers={['Asset', 'Full account', 'MM Snapshot v2']}
        rows={snapshotRows}
      />
    </div>

    <p className="mt-6 max-w-[48em] text-[#2d3748]">
      The custom values carry the rebranding job: a business detail stored once can be changed once. Read more on{' '}
      <Link
        className="font-semibold text-[#0569a8] underline underline-offset-2"
        href="https://www.ghlscaleup.com/blog/how-to-create-gohighlevel-snapshot"
      >
        how GoHighLevel snapshots work
      </Link>.
    </p>

    <h3 className="mb-2 mt-8 font-[var(--font-poppins)] text-lg font-semibold">
      What stayed outside the snapshot
    </h3>

    <p className="max-w-[48em] text-[#2d3748]">
      Calendars, forms, websites, funnels and AI agents are not in this version, so anyone reusing it would need to set those up separately. This describes MM Snapshot v2, not a platform limit. HighLevel states that snapshots can include{' '}
      <a
        className="font-semibold text-[#0569a8] underline"
        href="https://help.gohighlevel.com/support/solutions/articles/48000982512-creating-new-snapshots"
        target="_blank"
        rel="noopener noreferrer"
      >
        funnels, calendars and forms
      </a>, and{' '}
      <a
        className="font-semibold text-[#0569a8] underline"
        href="https://help.gohighlevel.com/support/solutions/articles/155000008490-snapshot-support-for-flow-based-voice-ai-agents"
        target="_blank"
        rel="noopener noreferrer"
      >
        Voice AI agents
      </a>.
    </p>
  </Wrap>
</section>


                  {/* DEPLOYMENT STATUS */}
                  <section id="status" className="scroll-mt-12 py-14 sm:py-[76px]">
                        <Wrap>
                              <SectionHeading kicker="Deployment status" title="What was published and what was still in draft" />
                              <p className="max-w-[48em] text-[#2d3748]">The account held 32 workflows. This is how they stood in the build screenshots.</p>
                              <div className="my-7 w-full overflow-hidden rounded-xl border border-[#e2e8f0]">
                                    <div className="overflow-x-auto">
                                          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                                                <thead className="bg-[#0b1421] text-white"><tr>{['Workflow folder', 'Total', 'Published', 'Draft'].map((h) => <th key={h} className="px-4 py-3 font-[var(--font-poppins)] text-[13px]">{h}</th>)}</tr></thead>
                                                <tbody>{statusRows.map(([name, total, published, draft, percent], i) => <tr key={name} className={i % 2 ? 'bg-[#fbfcfe]' : 'bg-white'}>
                                                      <td className="border-t border-[#e2e8f0] px-4 py-3 font-medium">{name}<span className="mt-2 block h-1.5 rounded-full bg-[#dbe3ee]" style={{ width: '100%' }}><i className="block h-1.5 rounded-full bg-[#25c97d]" style={{ width: `${percent}%` }} /></span></td>
                                                      {[total, published, draft].map((n, j) => <td key={j} className="border-t border-[#e2e8f0] px-4 py-3 text-center">{n}</td>)}
                                                </tr>)}</tbody>
                                          </table>
                                    </div>
                              </div>
                              <p className="max-w-[48em] text-[#2d3748]">Published means switched on, not proven by results. Draft means built or started in the account but not running. Some numbered MM folder workflows are kept as drafts to be switched on per client. The draft set includes the MM 02 booking workflows, Missed Call Text-Back, Marketing Form Lead Capture and an estimate follow-up sequence.</p>
                              <Gallery items={statusGallery} onOpen={openShot} title="Workflow folders and draft status" />
                              <div className="mt-8 rounded-xl border border-[#e2e8f0] bg-[#f8f9fb] p-5 sm:p-6">
                                    <h3 className="font-[var(--font-poppins)] text-lg font-semibold">Recommended next steps</h3>
                                    <p className="mt-1 text-sm text-[#4a5568]">These are recommendations, not completed work.</p>
                                    <ol className="mt-4 list-decimal space-y-2 pl-5 text-[#2d3748] marker:font-bold marker:text-[#0569a8]">
                                          <li>Decide which drafts are templates and which should go live, then test each before publishing.</li>
                                          <li>Remove the empty placeholder workflow and resolve the duplicate workflow name.</li>
                                          <li>Complete CNAM and Voice Integrity registration, which had not been started.</li>
                                          <li>Track calls answered by Voice AI, bookings made, leads processed and review requests sent over a fixed period.</li>
                                    </ol>
                              </div>
                        </Wrap>
                  </section>

                  {/* RESULTS */}
                  <section id="results" className="scroll-mt-12 bg-[#f8f9fb] py-14 sm:py-[76px]">
                        <Wrap>
                              <SectionHeading kicker="Results and operational impact" title="Where Major Marketing is now" />
                              <div className="grid gap-5 lg:grid-cols-3">
                                    <div className="rounded-xl border border-[#e2e8f0] border-t-4 border-t-[#25c97d] bg-white p-6"><h3 className="mb-3 font-[var(--font-poppins)] text-lg font-semibold">Seen in the account</h3><ul className="list-disc space-y-2 pl-5 text-[15px] text-[#2d3748]"><li>US A2P brand and campaign, and SHAKEN/STIR, approved</li><li>11 workflows published, including 8 sales team workflows</li><li>A 66-asset snapshot created for reuse</li></ul></div>
                                    <div className="rounded-xl border border-[#e2e8f0] border-t-4 border-t-[#0e9bf0] bg-white p-6"><h3 className="mb-3 font-[var(--font-poppins)] text-lg font-semibold">Reported by the client</h3><ul className="list-disc space-y-2 pl-5 text-[15px] text-[#2d3748]"><li>Built its own business website and set up automations in GoHighLevel</li><li>Moved from practice to real client projects</li><li>More confidence offering services and working independently</li></ul></div>
                                    <div className="rounded-xl border border-[#e2e8f0] border-t-4 border-t-[#94a3b8] bg-transparent p-6"><h3 className="mb-3 font-[var(--font-poppins)] text-lg font-semibold">Not measured yet</h3><ul className="list-disc space-y-2 pl-5 text-[15px] text-[#2d3748]"><li>Lead and booking volumes</li><li>Revenue or time saved</li><li>Message delivery, call answer rates and review counts</li></ul></div>
                              </div>
                              <figure className="my-8 rounded-2xl bg-[#0b1421] p-7 text-white sm:p-10">
                                    <blockquote><p className="max-w-[34em] font-[var(--font-poppins)] text-[clamp(20px,2.4vw,27px)] leading-relaxed">“Although we're still growing our client base, the progress in our skills, confidence, and ability to work independently has been a major improvement.”</p></blockquote>
                                    <figcaption className="mt-4 text-sm text-[#f8d000]">Maheen Shahid, Director, Major Marketing · Clutch, 13 November 2026</figcaption>
                              </figure>
                              <p><a href="#reviews" className="font-semibold text-[#0569a8] underline">See the Clutch and Google reviews</a></p>
                        </Wrap>
                  </section>

                  {/* LESSONS */}
                  <section id="lessons" className="scroll-mt-12 py-14 sm:py-[76px]">
                        <Wrap>
                              <SectionHeading kicker="Lessons" title="What this means for your agency" />
                              <p className="max-w-[48em] text-[18px] leading-[1.65] text-[#2d3748]">GoHighLevel implementation for marketing agencies is as much about decisions as tools. Four from this build are worth copying.</p>
                              <div className="my-7 grid gap-4 sm:grid-cols-2">
                                    {[
                                          ['Separate your own sales process from reusable assets.', "Your team's live workflows and your packaged workflows change for different reasons."],
                                          ['Treat draft as a real status.', 'Publish a workflow after testing it, not because it exists.'],
                                          ['Read the snapshot inventory.', 'What is in your account and what travels in a snapshot can differ widely.'],
                                          ['Treat messaging rules by country.', 'US registration and Canadian consent are separate jobs.'],
                                    ].map(([title, desc]) => <div key={title} className="rounded-xl border border-[#e2e8f0] bg-white p-5"><strong className="font-[var(--font-poppins)]">{title}</strong><p className="mt-2 text-[15px] leading-relaxed text-[#4a5568]">{desc}</p></div>)}
                              </div>
                              <p className="max-w-[48em] text-[#2d3748]">If you are weighing a prebuilt snapshot against a custom build, ask what each includes and who will finish what it leaves out.</p>
                        </Wrap>
                  </section>

                  {/* FAQ */}
                  <section id="faq" className="scroll-mt-12 bg-[#f8f9fb] py-14 sm:py-[76px]">
                        <Wrap>
                              <SectionHeading kicker="FAQs" title="Questions about this build" />
                              <div className="max-w-[820px] space-y-3">
                                    {faqs.map(([question, answer], i) => <details key={question} open={i === 0} className="rounded-xl border border-[#e2e8f0] bg-white px-5">
                                          <summary className="cursor-pointer list-none py-[18px] pr-8 font-[var(--font-poppins)] text-base font-semibold text-[#1a202c]">{question}</summary>
                                          <p className="pb-5 text-[15px] leading-relaxed text-[#4a5568]">{answer}</p>
                                    </details>)}
                              </div>
                        </Wrap>
                  </section>

                  {/* RELATED SERVICES */}
                  <section id="services" className="py-14 sm:py-[76px]">
                        <Wrap>
                              <SectionHeading kicker="Related services" title="Services used in this kind of project" />
                              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                    {[
                                          ['CRM setup', 'Pipelines, fields and tags set up around how you sell.', '/services/crm-setup'],
                                          ['Workflow automation', 'Follow-up that runs on rules, not memory.', '/services/workflow-automation'],
                                          ['AI voice agent', 'Call intake and booking with a route to a person.', '/services/ai-voice-agent'],
                                          ['Calendar booking', 'Round-robin and team calendars.', '/services/calendar-booking'],
                                          ['Reputation management', 'Review requests and replies.', '/services/reputation-management'],
                                          ['GoHighLevel training', 'Guided sessions on your own account.', '/services/training'],
                                    ].map(([title, desc, href]) => <Link key={title} href={`https://www.ghlscaleup.com${href}`} className="group rounded-xl border border-[#e2e8f0] bg-white p-5 no-underline transition hover:border-[#0e9bf0] hover:shadow-lg">
                                          <strong className="block font-[var(--font-poppins)] text-base font-semibold text-[#1a202c]">{title}</strong>
                                          <span className="mt-2 block text-[15px] leading-relaxed text-[#4a5568]">{desc}</span>
                                          <span aria-hidden="true" className="mt-3 block text-xl text-[#0569a8]">→</span>
                                    </Link>)}
                              </div>
                        </Wrap>
                  </section>

                  {/* FINAL CTA */}
                  <section className="bg-[radial-gradient(700px_400px_at_50%_0,#12365a,transparent_70%),linear-gradient(110deg,#0b1421,#0b1628)] py-20 text-center text-white">
                        <Wrap>
                              <h2 className="mx-auto mb-5 max-w-[24em] font-[var(--font-poppins)] text-[clamp(25px,3vw,35px)] font-bold leading-tight">Planning your own GoHighLevel build?</h2>
                              <p className="mx-auto max-w-[40em] text-[#cbd5e1]">Whether you are starting fresh or have a half-built account, we can talk through what should be live, what can wait and what to package for reuse.</p>
                              <div className="mt-8 flex flex-wrap justify-center gap-3">
                                    <Link href="https://www.ghlscaleup.com/book-a-call" className="rounded-lg bg-[#f8d000] px-[22px] py-[13px] font-[var(--font-poppins)] text-[15px] font-semibold text-[#111827] transition hover:brightness-105">Book a free 45-minute strategy call</Link>
                                    <Link href="https://www.ghlscaleup.com/marketing-agencies" className="rounded-lg border border-[#475569] px-[22px] py-[13px] font-[var(--font-poppins)] text-[15px] font-semibold text-white transition hover:bg-white/5">GoHighLevel for marketing agencies</Link>
                              </div>
                        </Wrap>
                  </section>

                  {/* IMAGE LIGHTBOX */}
                  {lightbox && <div role="dialog" aria-modal="true" aria-label="Enlarged screenshot" className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050a14]/90 p-3 sm:p-8" onClick={() => setLightbox(null)}>
                        <button type="button" aria-label="Close enlarged image" onClick={() => setLightbox(null)} className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-[#0b1421] text-2xl text-white hover:bg-[#26395a]">×</button>
                        <div className="max-h-[92vh] max-w-[96vw]" onClick={(e) => e.stopPropagation()}>
                              <Image src={lightbox.src} alt={lightbox.alt} width={1800} height={1200} className="max-h-[90vh] w-auto max-w-[96vw] rounded-lg object-contain" />
                              <p className="mt-2 text-center text-sm text-white">{lightbox.caption}</p>
                        </div>
                  </div>}
            </article>
      );
}
