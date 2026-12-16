'use client';

import { useEffect } from 'react';

/* ------------------------------------------------------------------ *
 * VIDEO & SCREENSHOT ASSET CONFIGURATIONS
 * Replace placeholder strings with your actual URLs or asset paths.
 * ------------------------------------------------------------------ */
const RECORDINGS = [
  {
    id: 'video-1',
    title: '[Session title for Recording 1]',
    topic: '[Curriculum topic]',
    stage: '[Stage]',
    description: '[One or two sentences on what this session shows.]',
    summary: '[Add the written summary or transcript for Recording 1.]',
    embedUrl: 'https://www.youtube.com/embed/Cdm8vdm7ZTI',
  },
  {
    id: 'video-2',
    title: '[Session title for Recording 2]',
    topic: '[Curriculum topic]',
    stage: '[Stage]',
    description: '[One or two sentences on what this session shows.]',
    summary: '[Add the written summary or transcript for Recording 2.]',
    embedUrl: 'https://www.youtube.com/embed/FP4AeNP0zk0',
  },
  {
    id: 'video-3',
    title: '[Session title for Recording 3]',
    topic: '[Curriculum topic]',
    stage: '[Stage]',
    description: '[One or two sentences on what this session shows.]',
    summary: '[Add the written summary or transcript for Recording 3.]',
    embedUrl: 'https://www.youtube.com/embed/39TP41VRA0g',
  },
];

const EVIDENCE_SCREENSHOTS = [
  {
    src: '/case-study/major-marketing/majaormarketing1.png', // e.g. '/case-study/team-training/screenshot-1.png'
    alt: 'Training screenshot 1',
    caption: '[Caption: what this screenshot shows and which curriculum topic it relates to]',
  },
  {
    src: '/case-study/major-marketing/majaormarketing2.png',
    alt: 'Training screenshot 2',
    caption: '[Caption]',
  },
  {
    src: '/case-study/major-marketing/majaormarketing3.png',
    alt: 'Training screenshot 3',
    caption: '[Caption]',
  },
];

const REVIEW_SCREENSHOTS = [
  {
    src: '/case-study/major-marketing/01-clutch-review.png',
    alt: 'Review of GHL Scale Up from Major Marketing',
    caption: '[Caption: platform and date of the review]',
  },
  {
    src: '/case-study/major-marketing/02-google-review.png',
    alt: 'Review of GHL Scale Up from Major Marketing',
    caption: '[Caption: platform and date of the review]',
  },
];

export default function CaseStudyContent() {
  /* Smooth scrolling for anchor links within curriculum stages */
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        const target = document.getElementById(hash.slice(1)) as HTMLDetailsElement;
        if (target && target.tagName === 'DETAILS') {
          target.open = true;
        }
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Run on mount
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const wrap = 'mx-auto max-w-[1120px] px-6';
  const narrow = 'mx-auto max-w-[780px] px-6';
  const label = 'text-[11px] font-bold uppercase tracking-[0.12em] text-[#0E9BF0]';
  const h2 = 'mb-[14px] font-[Poppins,system-ui,sans-serif] text-[clamp(26px,3.4vw,38px)] font-bold leading-[1.14] tracking-[-0.02em] text-[#1C2E4A]';
  const sub = 'max-w-[760px] text-[18px] text-[#4A5568]';
  const note = 'text-[13.5px] text-[#6b7b90]';

  return (
    <div className="bg-white font-[Poppins,system-ui,sans-serif] text-[16px] font-light leading-[1.75] text-[#4A5568] [&_a]:text-[#0a7fc4] [&_p]:mb-[14px] [&_p]:mt-0">
      <div className={wrap}>
        {/* BREADCRUMBS */}
        <div className="py-[14px] text-[13px] text-[#8A9BB0]">
          <a href="/" className="text-[#8A9BB0] no-underline hover:underline">
            Home
          </a>{' '}
          &rsaquo;{' '}
          <a
            href="/case-studies"
            className="text-[#8A9BB0] no-underline hover:underline"
          >
            Case Studies
          </a>{' '}
          &rsaquo; GoHighLevel Training Case Study
        </div>
      </div>

      <main>
        {/* 1. HERO */}
        <div className="bg-[linear-gradient(135deg,#1C2E4A_0%,#1C2E4A_62%,#17405f_100%)] pb-[72px] pt-[60px] text-white">
          <div className={wrap}>
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#25C97D]">
              Training case study &middot; Major Marketing
            </div>
            <h1 className="mb-[20px] mt-[14px] font-[Poppins,system-ui,sans-serif] text-[clamp(34px,5.4vw,58px)] font-extrabold leading-[1.05] tracking-[-0.035em]">
              From GoHighLevel Beginners to a Trained Agency Team
            </h1>
            <p className="max-w-[800px] text-[19px] font-light text-[#dbe4f0]">
              How GHL Scale Up helped Major Marketing build practical GoHighLevel
              expertise through a structured agency mastery programme covering
              CRM, automation, AI, website development, SEO and the wider
              GoHighLevel ecosystem.
            </p>
            <div className="mt-[26px] flex flex-wrap gap-[10px]">
              {[
                ['Client', 'Major Marketing'],
                ['Provider', 'GHL Scale Up'],
                ['Programme', 'GoHighLevel Agency Mastery'],
                ['Delivery', 'Live, recorded, hands-on'],
                ['Team', 'Canada · Pakistan · India'],
              ].map(([k, v]) => (
                <span
                  key={k}
                  className="rounded-full border border-white/30 px-[14px] py-[6px] text-[13px] font-medium text-white"
                >
                  <b className="font-semibold text-[#F8D000]">{k}</b> {v}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 2. PROJECT SNAPSHOT */}
        <div className="relative -mt-[40px] mx-auto max-w-[1120px] px-6">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(165px,1fr))] gap-[14px]">
            {[
              ['10', 'weeks', 'Curriculum framework'],
              ['20', 'sessions', 'Planned in the facilitator guide'],
              ['5', 'stages', 'From agency setup to SEO, AI search and a capstone'],
              ['3', 'countries', 'Training team in India, client team in Canada and Pakistan'],
              ['AI', 'Suite', 'AI-assisted website development included'],
              ['Live', '', 'Instructor-led demos, Q&A and dedicated doubt-clearing'],
            ].map(([num, small, text]) => (
              <div
                key={text}
                className="rounded-[14px] border border-[#E8EDF4] bg-white px-[20px] py-[18px] shadow-[0_8px_24px_rgba(28,46,74,0.08)]"
              >
                <span className="block text-[34px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#1C2E4A]">
                  {num}{' '}
                  {small && (
                    <small className="text-[15px] font-semibold text-[#0E9BF0]">
                      {small}
                    </small>
                  )}
                </span>
                <span className="mt-1 block text-[13px] leading-[1.45] text-[#4A5568]">
                  {text}
                </span>
              </div>
            ))}
          </div>
          <p className={`${note} mt-[14px]`}>
            Session and week figures describe the programme&apos;s curriculum
            framework. They are not a count of hours delivered or of attendance.
          </p>
        </div>

        {/* 7. RECORDINGS (placed high on purpose) */}
        <section id="recordings" className="py-[64px]">
          <div className={wrap}>
            <div className={label}>Real training evidence</div>
            <h2 className={h2}>Watch the actual training sessions</h2>
            <p className={sub}>
              These are recordings from the Major Marketing training, published
              with the client&apos;s permission. Each has a short written summary
              beneath it, so you can see what was covered without watching.
            </p>
            <div className="mt-[28px] grid grid-cols-[repeat(auto-fit,minmax(310px,1fr))] gap-[22px]">
              {RECORDINGS.map((rec) => (
                <div
                  key={rec.id}
                  className="rounded-[16px] border border-[#E8EDF4] bg-white p-[16px] shadow-[0_6px_18px_rgba(28,46,74,0.06)]"
                >
                  <div className="relative flex aspect-video items-center justify-center rounded-[12px] border-2 border-dashed border-[#8A9BB0] bg-[#F4F7FA] p-[16px] text-center text-[14px] text-[#4A5568]">
                    {rec.embedUrl ? (
                      <iframe
                        src={rec.embedUrl}
                        title={rec.title}
                        loading="lazy"
                        allowFullScreen
                        className="absolute inset-0 h-full w-full rounded-[10px] border-0"
                      />
                    ) : (
                      <span>Recording embed goes here</span>
                    )}
                  </div>
                  {/* <h3 className="mb-[4px] mt-[14px] font-[Poppins,system-ui,sans-serif] text-[17px] font-semibold text-[#1C2E4A]">
                    {rec.title}
                  </h3>
                  <div className="mb-[10px] mt-[6px] flex flex-wrap gap-[6px]">
                    <span className="rounded-full bg-[#F4F7FA] px-[10px] py-[2px] text-[12px] font-medium text-[#1C2E4A]">
                      {rec.topic}
                    </span>
                    <span className="rounded-full bg-[#F4F7FA] px-[10px] py-[2px] text-[12px] font-medium text-[#1C2E4A]">
                      {rec.stage}
                    </span>
                  </div>
                  <p className="mb-[8px] text-[14px]">{rec.description}</p>
                  <details className="text-[14px]">
                    <summary className="cursor-pointer font-semibold text-[#1C2E4A]">
                      Read the summary or transcript
                    </summary>
                    <p className="mb-0 mt-[10px]">{rec.summary}</p>
                  </details> */}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4, 5. CLIENT STORY */}
        <section id="challenge" className="bg-[#F4F7FA] py-[64px]">
          <div className={wrap}>
            <div className={label}>The starting point</div>
            <h2 className={h2}>
              A New Agency Ambition. A Complex Platform. A Need for Practical
              Training.
            </h2>
            <p className={sub}>
              Muhammad Shahid, originally from Pakistan and now living in
              Saskatoon, Saskatchewan, wanted to build a sustainable white-label
              marketing agency on GoHighLevel. He had spent about a month
              learning the platform from YouTube and other online resources, and
              he could see its potential for serving local businesses.
            </p>
            <p className={`${sub} mt-[14px]`}>
              He also understood that tutorials alone would not prepare his team
              to serve real clients. He wanted a structured roadmap, practical
              demonstrations and guidance on turning the platform into agency
              services. After finding GHL Scale Up through a Google search and
              reading our website and articles, he got in touch.
            </p>

            <div className="mt-[24px] grid grid-cols-1 gap-[24px] md:grid-cols-2">
              <div className="rounded-[16px] border border-[#E8EDF4] border-t-[5px] border-t-[#8A9BB0] bg-white p-[26px]">
                <h3 className="mb-2 mt-0 font-[Poppins,system-ui,sans-serif] text-[20px] font-semibold leading-[1.3] text-[#1C2E4A]">
                  The starting point
                </h3>
                <ul className="m-0 list-disc pl-[20px]">
                  {[
                    'About a month of independent learning from online videos and resources',
                    'Limited hands-on experience with the platform',
                    'A team with different technical backgrounds, in two countries',
                    'A serious ambition to build a white-label agency',
                    'No structured learning roadmap yet',
                  ].map((item) => (
                    <li key={item} className="mb-[8px]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[16px] border border-[#E8EDF4] border-t-[5px] border-t-[#25C97D] bg-white p-[26px]">
                <h3 className="mb-2 mt-0 font-[Poppins,system-ui,sans-serif] text-[20px] font-semibold leading-[1.3] text-[#1C2E4A]">
                  What they needed
                </h3>
                <ul className="m-0 list-disc pl-[20px]">
                  {[
                    'A comprehensive understanding of the platform',
                    'Hands-on demonstrations, not only explanations',
                    'Agency-focused learning, not generic tutorials',
                    'Practical website and automation skills',
                    "Guidance on GoHighLevel's AI capabilities",
                    'A foundation for delivering client services',
                  ].map((item) => (
                    <li key={item} className="mb-[8px]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <h3 className="mb-2 mt-[24px] font-[Poppins,system-ui,sans-serif] text-[20px] font-semibold leading-[1.3] text-[#1C2E4A]">
              What the original enquiry asked for
            </h3>
            <p>
              The enquiry asked for help with a wide range of GoHighLevel areas.
              In summary:
            </p>
            <div className="mt-[12px] flex flex-wrap gap-[8px]">
              {[
                'Agency and CRM setup',
                'Sub-accounts',
                'Snapshots',
                'Contacts and opportunities',
                'Workflows and automations',
                'Conversations',
                'Payments',
                'AI Studio',
                'AI voice and chat agents',
                'Ask AI',
                'A2P registration and compliance',
                'Smart websites',
                'Online booking',
                'Call-back and text automation',
                'Social media integration',
                'LLM SEO and AI search',
              ].map((req) => (
                <span
                  key={req}
                  className="rounded-lg border border-[#E8EDF4] bg-white px-[12px] py-[4px] text-[13px] font-normal text-[#1C2E4A]"
                >
                  {req}
                </span>
              ))}
            </div>
            <div className="my-[26px] rounded-r-[12px] border-l-[5px] border-[#F8D000] bg-white px-[22px] py-[18px] text-[16px] font-normal text-[#1C2E4A]">
              He estimated that around 8 to 10 weeks of structured learning and
              implementation might be needed, proposed two live sessions a week,
              and asked for a schedule that could work across his team&apos;s
              time zones. His longer-term goal was a sustainable agency that
              could, as clients came in, work with GHL Scale Up on white-label
              fulfilment.
            </div>
            <p className={note}>
              This is a summary of the enquiry. The client&apos;s contact details
              and private correspondence are not published.
            </p>
          </div>
        </section>

        {/* 6. APPROACH */}
        <section id="approach" className="py-[64px]">
          <div className={wrap}>
            <div className={label}>Our training approach</div>
            <h2 className={h2}>
              A Structured Learning Programme Built Around Real Agency Work
            </h2>
            <p className={sub}>
              The aim was for the team to understand not only each GoHighLevel
              feature, but how the features connect to form complete systems for
              agency clients.
            </p>
            <div className="my-[24px] grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-[16px]">
              {[
                ['1', 'Concept explained', 'Each topic started with the business reason and the key ideas behind it.'],
                ['2', 'Live demonstration', 'We built each feature live inside GoHighLevel while the team watched and took notes.'],
                ['3', 'Practice and Q&A', 'Time to ask questions, review the setup and troubleshoot.'],
                ['4', 'Homework and practice', 'The curriculum is designed to carry the lesson into practice between sessions.'],
                ['5', 'Recordings', 'Every session was recorded, so the team could revisit a topic later.'],
              ].map(([ic, title, desc]) => (
                <div
                  key={ic}
                  className="rounded-[14px] border border-[#E8EDF4] bg-white p-[20px]"
                >
                  <div className="mb-[10px] flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-[#1C2E4A] font-extrabold text-[#F8D000]">
                    {ic}
                  </div>
                  <h3 className="mb-[6px] mt-0 text-[16.5px] font-semibold text-[#1C2E4A]">
                    {title}
                  </h3>
                  <p className="m-0 text-[14.5px]">{desc}</p>
                </div>
              ))}
            </div>

            <h3 className="mb-2 mt-[24px] font-[Poppins,system-ui,sans-serif] text-[20px] font-semibold leading-[1.3] text-[#1C2E4A]">
              The shape of a session
            </h3>
            <div className="my-[26px] flex flex-wrap overflow-hidden rounded-[14px] border border-[#E8EDF4]">
              {[
                ['Recap', "Last session's key points and today's goal"],
                ['Concept', 'The business "why" and the main ideas'],
                ['Live build', 'A demonstration in GoHighLevel'],
                ['Practice & Q&A', 'Questions and troubleshooting'],
                ['Homework', 'A task that carries the lesson forward'],
              ].map(([k, v], i) => (
                <div
                  key={k}
                  className={`min-w-[150px] flex-1 bg-white p-[16px] text-[14px] ${
                    i !== 4 ? 'border-r border-[#E8EDF4]' : ''
                  }`}
                >
                  <b className="block text-[14.5px] font-semibold text-[#1C2E4A]">
                    {k}
                  </b>
                  {v}
                </div>
              ))}
            </div>

            <h3 className="mb-2 mt-[24px] font-[Poppins,system-ui,sans-serif] text-[20px] font-semibold leading-[1.3] text-[#1C2E4A]">
              One dummy client, from start to finish
            </h3>
            <p>
              The curriculum is built around a single example business, such as a
              dental clinic or a home-services company. Each lesson adds another
              piece to the same example, so the learner sees how a sub-account,
              pipeline, workflow, booking calendar, website and AI agent fit
              together, rather than meeting each feature in isolation.
            </p>
          </div>
        </section>

        {/* 7. CURRICULUM HEADER */}
        <section
          id="curriculum"
          className="bg-[#F4F7FA] pb-[40px] pt-[64px]"
        >
          <div className={wrap}>
            <div className={label}>The curriculum</div>
            <h2 className={h2}>
              The Complete GoHighLevel Agency Mastery Curriculum
            </h2>
            <p className={sub}>
              Ten weeks, organised into five learning stages. The detail below
              follows the programme&apos;s facilitator guide. Open each stage to
              see the weeks, sessions and topics.
            </p>
            <p className={`${note} mt-[10px]`}>
              Planned curriculum: 10 weeks and 20 one-hour sessions in the
              facilitator guide. Delivery followed the client&apos;s agreed
              live-session rhythm of two sessions a week.
            </p>
          </div>
        </section>

        {/* STICKY CURRICULUM NAV */}
        <nav
          aria-label="Curriculum stages"
          className="sticky top-0 z-20 mt-[24px] border-b border-[#E8EDF4] bg-white/95 py-[10px] backdrop-blur-sm"
        >
          <div className="mx-auto flex max-w-[1120px] flex-wrap gap-[8px] px-6">
            {[
              ['#stage-1', 'Stage 1 · Foundations'],
              ['#stage-2', 'Stage 2 · Automation'],
              ['#stage-3', 'Stage 3 · AI & Compliance'],
              ['#stage-4', 'Stage 4 · Websites & Packaging'],
              ['#stage-5', 'Stage 5 · SEO & Capstone'],
            ].map(([href, labelText]) => (
              <a
                key={href}
                href={href}
                className="rounded-full border border-[#E8EDF4] bg-[#F4F7FA] px-[14px] py-[6px] text-[13px] font-semibold text-[#1C2E4A] no-underline hover:bg-[#1C2E4A] hover:text-white"
              >
                {labelText}
              </a>
            ))}
          </div>
        </nav>

        {/* CURRICULUM STAGES */}
        <section className="pb-[64px] pt-[20px]">
          <div className={wrap}>
            {/* STAGE 1 */}
            <details
              id="stage-1"
              open
              className="my-[22px] overflow-hidden rounded-[18px] border border-[#E8EDF4] bg-white scroll-mt-[70px]"
            >
              <summary className="flex cursor-pointer list-none items-center gap-[18px] bg-[#1C2E4A] px-[26px] py-[22px] font-normal text-white [&::-webkit-details-marker]:hidden">
                <span className="flex h-[54px] w-[54px] flex-none items-center justify-center rounded-[14px] bg-[#F8D000] text-[26px] font-black text-[#1C2E4A]">
                  1
                </span>
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#25C97D]">
                    Weeks 1 to 2
                  </span>
                  <span className="block text-[clamp(18px,2.4vw,24px)] font-bold leading-[1.2] text-white">
                    Agency Foundations, CRM and Account Management
                  </span>
                  <span className="mt-1 block text-[14px] leading-[1.5] text-[#cdd8e6]">
                    Understand GoHighLevel&apos;s agency structure and build the
                    foundation for managing client accounts.
                  </span>
                </span>
                <span className="ml-auto text-[22px] text-[#F8D000]">›</span>
              </summary>
              <div className="px-[26px] pb-[28px] pt-[10px]">
                {/* WEEK 1 */}
                <div className="mt-[26px]">
                  <div className="mb-[14px] flex flex-wrap items-baseline gap-[12px] border-b-2 border-[#E8EDF4] pb-[8px]">
                    <span className="rounded-full bg-[#25C97D] px-[12px] py-[3px] text-[12px] font-bold tracking-[0.04em] text-[#1C2E4A]">
                      WEEK 1
                    </span>
                    <h3 className="m-0 text-[19px] font-semibold text-[#1C2E4A]">
                      Agency and CRM setup
                    </h3>
                  </div>
                  <div className="mb-[14px] rounded-[10px] bg-[#F4F7FA] px-[14px] py-[10px] text-[14.5px]">
                    <b className="font-semibold text-[#1C2E4A]">
                      Session 1, Orientation and agency anatomy.
                    </b>{' '}
                    Learner can navigate GoHighLevel and explain the difference
                    between the agency and a sub-account.{' '}
                    <b className="font-semibold text-[#1C2E4A]">
                      Session 2, Creating and managing sub-accounts.
                    </b>{' '}
                    Learner can create a client sub-account from scratch and
                    configure it correctly.
                  </div>
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[14px]">
                    {[
                      [
                        'Understanding GoHighLevel',
                        [
                          'What GoHighLevel is: an all-in-one CRM, marketing and automation platform',
                          'The agency business model and how agencies manage client systems',
                        ],
                      ],
                      [
                        'Agency dashboard and settings',
                        [
                          'Dashboard and left-hand navigation',
                          'Company settings and account configuration',
                          'Team members, user roles and permissions',
                        ],
                      ],
                      [
                        'Agency and sub-account architecture',
                        [
                          'Agency account versus sub-account',
                          'Creating a sub-account: blank or from a snapshot',
                          'Business profile, contact details, time zone and business hours',
                          'One sub-account per client, with client data kept separate',
                        ],
                      ],
                      [
                        'Agency payment setup',
                        [
                          "Connecting the agency's own Stripe account",
                          'How agency-level payments differ from client-level payments',
                          'A first look at SaaS mode',
                        ],
                      ],
                    ].map(([title, items]) => (
                      <div
                        key={title as string}
                        className="rounded-[12px] border border-[#E8EDF4] bg-white px-[16px] py-[14px]"
                      >
                        <h4 className="mb-[6px] mt-0 text-[15px] font-semibold text-[#1C2E4A]">
                          {title as string}
                        </h4>
                        <ul className="m-0 list-disc pl-[18px] text-[14px] leading-[1.6]">
                          {(items as string[]).map((it) => (
                            <li key={it} className="mb-[2px]">
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* WEEK 2 */}
                <div className="mt-[26px]">
                  <div className="mb-[14px] flex flex-wrap items-baseline gap-[12px] border-b-2 border-[#E8EDF4] pb-[8px]">
                    <span className="rounded-full bg-[#25C97D] px-[12px] py-[3px] text-[12px] font-bold tracking-[0.04em] text-[#1C2E4A]">
                      WEEK 2
                    </span>
                    <h3 className="m-0 text-[19px] font-semibold text-[#1C2E4A]">
                      Snapshots, contacts, CRM and payments
                    </h3>
                  </div>
                  <div className="mb-[14px] rounded-[10px] bg-[#F4F7FA] px-[14px] py-[10px] text-[14.5px]">
                    <b className="font-semibold text-[#1C2E4A]">
                      Session 3, Snapshots, contacts and Smart Lists.
                    </b>{' '}
                    Learner can load a template into a sub-account and manage a
                    contact database.{' '}
                    <b className="font-semibold text-[#1C2E4A]">
                      Session 4, Pipelines and payments foundation.
                    </b>{' '}
                    Learner can track deals in a pipeline and take a payment in a
                    sub-account.
                  </div>
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[14px]">
                    {[
                      [
                        'Snapshots',
                        [
                          'What snapshots are and what they contain',
                          'Loading a snapshot into a sub-account',
                          'Reusing configurations to build repeatable agency systems',
                        ],
                      ],
                      [
                        'Contact management',
                        [
                          'Adding contacts manually',
                          'Bulk CSV imports and field mapping',
                          'Custom fields and field types',
                          'Tags, organisation and bulk actions',
                        ],
                      ],
                      [
                        'Smart Lists',
                        [
                          'Filter-based contact segmentation',
                          'Saved filters that update as data changes',
                          'Using tags and fields for segmentation',
                        ],
                      ],
                      [
                        'Pipelines and opportunities',
                        [
                          'Creating pipelines and stages',
                          'Creating opportunities and assigning values',
                          'Moving opportunities between stages',
                          'Won, lost and abandoned status',
                          'Contacts versus opportunities',
                        ],
                      ],
                      [
                        'Payments',
                        [
                          'Connecting Stripe at sub-account level',
                          'Test mode',
                          'Creating products',
                          'Payment links, text-to-pay and invoices',
                        ],
                      ],
                    ].map(([title, items]) => (
                      <div
                        key={title as string}
                        className="rounded-[12px] border border-[#E8EDF4] bg-white px-[16px] py-[14px]"
                      >
                        <h4 className="mb-[6px] mt-0 text-[15px] font-semibold text-[#1C2E4A]">
                          {title as string}
                        </h4>
                        <ul className="m-0 list-disc pl-[18px] text-[14px] leading-[1.6]">
                          {(items as string[]).map((it) => (
                            <li key={it} className="mb-[2px]">
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-[24px] grid grid-cols-2 gap-[14px] max-[700px]:grid-cols-1">
                  <div className="rounded-[12px] border border-[#cfeedd] bg-[#eefaf4] px-[18px] py-[16px] text-[14.5px]">
                    <h4 className="mb-[2px] mt-0 text-[15px] font-semibold text-[#1C2E4A]">
                      Practical applications
                    </h4>
                    <ul className="mb-0 mt-[6px] list-disc pl-[18px]">
                      <li>Setting up a new client account correctly on day one</li>
                      <li>Importing and segmenting a client&apos;s contact list</li>
                      <li>Tracking a client&apos;s sales process in a pipeline</li>
                      <li>Taking a first test payment</li>
                    </ul>
                  </div>
                  <div className="rounded-[12px] border border-[#d3e8f8] bg-[#eef6fd] px-[18px] py-[16px] text-[14.5px]">
                    <h4 className="mb-[2px] mt-0 text-[15px] font-semibold text-[#1C2E4A]">
                      What the learner understands after this stage
                    </h4>
                    <p className="mb-0 mt-[6px]">
                      How a GoHighLevel agency is structured, and the core
                      systems needed to manage client accounts, contacts and
                      sales activity.
                    </p>
                  </div>
                </div>
              </div>
            </details>

            {/* STAGE 2 */}
            <details
              id="stage-2"
              className="my-[22px] overflow-hidden rounded-[18px] border border-[#E8EDF4] bg-white scroll-mt-[70px]"
            >
              <summary className="flex cursor-pointer list-none items-center gap-[18px] bg-[#1C2E4A] px-[26px] py-[22px] font-normal text-white [&::-webkit-details-marker]:hidden">
                <span className="flex h-[54px] w-[54px] flex-none items-center justify-center rounded-[14px] bg-[#F8D000] text-[26px] font-black text-[#1C2E4A]">
                  2
                </span>
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#25C97D]">
                    Weeks 3 to 4
                  </span>
                  <span className="block text-[clamp(18px,2.4vw,24px)] font-bold leading-[1.2] text-white">
                    Workflows, Conversations, Calendars and Integrations
                  </span>
                  <span className="mt-1 block text-[14px] leading-[1.5] text-[#cdd8e6]">
                    Understand how separate GoHighLevel features work together
                    through communication and automation.
                  </span>
                </span>
                <span className="ml-auto text-[22px] text-[#F8D000]">›</span>
              </summary>
              <div className="px-[26px] pb-[28px] pt-[10px]">
                {/* WEEK 3 */}
                <div className="mt-[26px]">
                  <div className="mb-[14px] flex flex-wrap items-baseline gap-[12px] border-b-2 border-[#E8EDF4] pb-[8px]">
                    <span className="rounded-full bg-[#25C97D] px-[12px] py-[3px] text-[12px] font-bold tracking-[0.04em] text-[#1C2E4A]">
                      WEEK 3
                    </span>
                    <h3 className="m-0 text-[19px] font-semibold text-[#1C2E4A]">
                      Workflow fundamentals and intermediate automation
                    </h3>
                  </div>
                  <div className="mb-[14px] rounded-[10px] bg-[#F4F7FA] px-[14px] py-[10px] text-[14.5px]">
                    <b className="font-semibold text-[#1C2E4A]">
                      Session 5, Workflow builder fundamentals.
                    </b>{' '}
                    Learner can build, publish and test a first automation.{' '}
                    <b className="font-semibold text-[#1C2E4A]">
                      Session 6, Intermediate workflows.
                    </b>{' '}
                    Learner can build multi-step automations with timing and
                    branching logic.
                  </div>
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[14px]">
                    {[
                      [
                        'The workflow builder',
                        [
                          'Workflow canvas',
                          'Triggers: contact created, form submitted, tag added',
                          'Actions: send SMS, send email, add or remove tags, create opportunities, internal notifications',
                          'Publishing, testing, enrollment and enrollment history',
                        ],
                      ],
                      [
                        'Intermediate workflow logic',
                        [
                          'Wait steps, time delays and wait-until conditions',
                          'If/else branches and conditional logic',
                          'Tag-based conditions',
                          'Updating opportunity stages from a workflow',
                          'Multi-day nurture sequences and different workflow paths',
                        ],
                      ],
                      [
                        'Practical automation use cases',
                        [
                          'New-lead response',
                          'Automated email and SMS follow-up',
                          'Lead nurturing',
                          'Appointment-related automation',
                          'Internal notifications and customer follow-up',
                        ],
                      ],
                    ].map(([title, items]) => (
                      <div
                        key={title as string}
                        className="rounded-[12px] border border-[#E8EDF4] bg-white px-[16px] py-[14px]"
                      >
                        <h4 className="mb-[6px] mt-0 text-[15px] font-semibold text-[#1C2E4A]">
                          {title as string}
                        </h4>
                        <ul className="m-0 list-disc pl-[18px] text-[14px] leading-[1.6]">
                          {(items as string[]).map((it) => (
                            <li key={it} className="mb-[2px]">
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* WEEK 4 */}
                <div className="mt-[26px]">
                  <div className="mb-[14px] flex flex-wrap items-baseline gap-[12px] border-b-2 border-[#E8EDF4] pb-[8px]">
                    <span className="rounded-full bg-[#25C97D] px-[12px] py-[3px] text-[12px] font-bold tracking-[0.04em] text-[#1C2E4A]">
                      WEEK 4
                    </span>
                    <h3 className="m-0 text-[19px] font-semibold text-[#1C2E4A]">
                      Conversations, calendars and integrations
                    </h3>
                  </div>
                  <div className="mb-[14px] rounded-[10px] bg-[#F4F7FA] px-[14px] py-[10px] text-[14.5px]">
                    <b className="font-semibold text-[#1C2E4A]">
                      Session 7, Conversations and calendars.
                    </b>{' '}
                    Learner can manage client messages in one inbox and set up a
                    booking calendar.{' '}
                    <b className="font-semibold text-[#1C2E4A]">
                      Session 8, Tying it together and integrations.
                    </b>{' '}
                    Learner can trigger automations from forms and bookings and
                    connect the core channels.
                  </div>
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[14px]">
                    {[
                      [
                        'Conversations',
                        [
                          'Unified inbox for SMS, email, Facebook, Instagram and web chat',
                          'Manual messaging',
                          'Assigning conversations',
                        ],
                      ],
                      [
                        'Calendars and booking',
                        [
                          'Simple, round-robin and class or group calendars',
                          'Availability, appointment duration and buffer times',
                          'Booking links and calendar settings',
                          'Time-zone settings',
                        ],
                      ],
                      [
                        'Booking automation',
                        [
                          'Appointment-booked triggers',
                          'Booking confirmation messages',
                          'Reminders using wait-until conditions',
                          'Connecting calendars to workflows',
                        ],
                      ],
                      [
                        'Integrations and communication infrastructure',
                        [
                          'Email configuration: Mailgun and LC Email concepts',
                          'Phone configuration: Twilio and LC Phone concepts',
                          'Facebook and Google integrations',
                          'Connecting forms and bookings to workflows',
                        ],
                      ],
                    ].map(([title, items]) => (
                      <div
                        key={title as string}
                        className="rounded-[12px] border border-[#E8EDF4] bg-white px-[16px] py-[14px]"
                      >
                        <h4 className="mb-[6px] mt-0 text-[15px] font-semibold text-[#1C2E4A]">
                          {title as string}
                        </h4>
                        <ul className="m-0 list-disc pl-[18px] text-[14px] leading-[1.6]">
                          {(items as string[]).map((it) => (
                            <li key={it} className="mb-[2px]">
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-[24px] grid grid-cols-2 gap-[14px] max-[700px]:grid-cols-1">
                  <div className="rounded-[12px] border border-[#cfeedd] bg-[#eefaf4] px-[18px] py-[16px] text-[14.5px]">
                    <h4 className="mb-[2px] mt-0 text-[15px] font-semibold text-[#1C2E4A]">
                      Practical applications
                    </h4>
                    <ul className="mb-0 mt-[6px] list-disc pl-[18px]">
                      <li>A lead-response sequence that texts and emails a new enquiry</li>
                      <li>A nurture sequence that branches on what the lead does</li>
                      <li>A booking confirmation and reminder flow, aimed at reducing no-shows</li>
                      <li>One inbox for every client conversation</li>
                    </ul>
                  </div>
                  <div className="rounded-[12px] border border-[#d3e8f8] bg-[#eef6fd] px-[18px] py-[16px] text-[14.5px]">
                    <h4 className="mb-[2px] mt-0 text-[15px] font-semibold text-[#1C2E4A]">
                      What the learner understands after this stage
                    </h4>
                    <p className="mb-0 mt-[6px]">
                      How forms, bookings, messages and workflows connect into
                      one integrated lead-management and communication system.
                    </p>
                  </div>
                </div>
              </div>
            </details>

            {/* STAGE 3 */}
            <details
              id="stage-3"
              className="my-[22px] overflow-hidden rounded-[18px] border border-[#E8EDF4] bg-white scroll-mt-[70px]"
            >
              <summary className="flex cursor-pointer list-none items-center gap-[18px] bg-[#1C2E4A] px-[26px] py-[22px] font-normal text-white [&::-webkit-details-marker]:hidden">
                <span className="flex h-[54px] w-[54px] flex-none items-center justify-center rounded-[14px] bg-[#F8D000] text-[26px] font-black text-[#1C2E4A]">
                  3
                </span>
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#25C97D]">
                    Weeks 5 to 6
                  </span>
                  <span className="block text-[clamp(18px,2.4vw,24px)] font-bold leading-[1.2] text-white">
                    AI Studio, Conversation AI, Voice AI and Compliance
                  </span>
                  <span className="mt-1 block text-[14px] leading-[1.5] text-[#cdd8e6]">
                    Introduce advanced AI, and the compliance considerations
                    involved in operating communication systems.
                  </span>
                </span>
                <span className="ml-auto text-[22px] text-[#F8D000]">›</span>
              </summary>
              <div className="px-[26px] pb-[28px] pt-[10px]">
                {/* WEEK 5 */}
                <div className="mt-[26px]">
                  <div className="mb-[14px] flex flex-wrap items-baseline gap-[12px] border-b-2 border-[#E8EDF4] pb-[8px]">
                    <span className="rounded-full bg-[#25C97D] px-[12px] py-[3px] text-[12px] font-bold tracking-[0.04em] text-[#1C2E4A]">
                      WEEK 5
                    </span>
                    <h3 className="m-0 text-[19px] font-semibold text-[#1C2E4A]">
                      AI Studio, Conversation AI and Voice AI
                    </h3>
                  </div>
                  <div className="mb-[14px] rounded-[10px] bg-[#F4F7FA] px-[14px] py-[10px] text-[14.5px]">
                    <b className="font-semibold text-[#1C2E4A]">
                      Session 9, AI Studio and Conversation AI.
                    </b>{' '}
                    Learner can set up and train a chat agent for a client.{' '}
                    <b className="font-semibold text-[#1C2E4A]">
                      Session 10, AI voice agents.
                    </b>{' '}
                    Learner can set up a voice agent that handles an inbound
                    call.
                  </div>
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[14px]">
                    {[
                      [
                        'The GoHighLevel AI ecosystem',
                        [
                          "Overview of GoHighLevel's AI capabilities",
                          'AI Studio and AI Employee concepts',
                          'AI use cases for agencies',
                        ],
                      ],
                      [
                        'Conversation AI',
                        [
                          'Creating AI chat agents',
                          'Operating modes: off, suggestive and auto-pilot',
                          'Agent personality, goals and instructions',
                          'FAQs, training content and intents',
                          'Connecting agents to channels',
                          'Guardrails, guidelines and human handoff',
                          'Testing AI conversations',
                        ],
                      ],
                      [
                        'AI agent quality',
                        [
                          'Prompt design and training data',
                          'Response quality and testing realistic questions',
                          'Human oversight and fallback handling',
                        ],
                      ],
                      [
                        'Voice AI',
                        [
                          'Voice AI agent setup, prompts and persona',
                          'Goals and instructions',
                          'Inbound call handling and connecting a phone number',
                          'Testing calls, reviewing call logs and transcripts',
                          'Refining weak responses',
                          'Applications for local businesses',
                        ],
                      ],
                    ].map(([title, items]) => (
                      <div
                        key={title as string}
                        className="rounded-[12px] border border-[#E8EDF4] bg-white px-[16px] py-[14px]"
                      >
                        <h4 className="mb-[6px] mt-0 text-[15px] font-semibold text-[#1C2E4A]">
                          {title as string}
                        </h4>
                        <ul className="m-0 list-disc pl-[18px] text-[14px] leading-[1.6]">
                          {(items as string[]).map((it) => (
                            <li key={it} className="mb-[2px]">
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* WEEK 6 */}
                <div className="mt-[26px]">
                  <div className="mb-[14px] flex flex-wrap items-baseline gap-[12px] border-b-2 border-[#E8EDF4] pb-[8px]">
                    <span className="rounded-full bg-[#25C97D] px-[12px] py-[3px] text-[12px] font-bold tracking-[0.04em] text-[#1C2E4A]">
                      WEEK 6
                    </span>
                    <h3 className="m-0 text-[19px] font-semibold text-[#1C2E4A]">
                      A2P 10DLC registration and compliance
                    </h3>
                  </div>
                  <div className="mb-[14px] rounded-[10px] bg-[#F4F7FA] px-[14px] py-[10px] text-[14.5px]">
                    <b className="font-semibold text-[#1C2E4A]">
                      Session 11, A2P 10DLC registration walkthrough.
                    </b>{' '}
                    Learner knows how to register a client to send compliant SMS
                    in the US.{' '}
                    <b className="font-semibold text-[#1C2E4A]">
                      Session 12, Compliance and deliverability.
                    </b>{' '}
                    Learner can set up sending that respects consent and reaches
                    the inbox.
                  </div>
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[14px]">
                    {[
                      [
                        'A2P registration',
                        [
                          'What A2P 10DLC is, and why it matters for US business messaging',
                          'Brand registration, business identity and EIN information',
                          'Campaign registration, use cases, sample messages and opt-in information',
                          'Submitting through the phone infrastructure',
                          'Tracking status and planning around approval time',
                        ],
                      ],
                      [
                        'SMS compliance',
                        [
                          'Consent and opt-in',
                          'Opt-out handling and STOP messages',
                          'TCPA basics and consent language',
                          'Compliance-aware workflows',
                        ],
                      ],
                      [
                        'Email compliance and deliverability',
                        [
                          'CAN-SPAM concepts and unsubscribe handling',
                          'Sending domains and domain warm-up',
                          'Dedicated versus shared sending infrastructure',
                          'Sending best practices',
                          'Opt-in forms and workflows that respect opt-outs',
                        ],
                      ],
                    ].map(([title, items]) => (
                      <div
                        key={title as string}
                        className="rounded-[12px] border border-[#E8EDF4] bg-white px-[16px] py-[14px]"
                      >
                        <h4 className="mb-[6px] mt-0 text-[15px] font-semibold text-[#1C2E4A]">
                          {title as string}
                        </h4>
                        <ul className="m-0 list-disc pl-[18px] text-[14px] leading-[1.6]">
                          {(items as string[]).map((it) => (
                            <li key={it} className="mb-[2px]">
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="mt-[14px] rounded-[10px] border border-[#f2e194] bg-[#fff8dd] px-[14px] py-[10px] text-[13.5px] text-[#5b4b00]">
                    The training explained how A2P registration works and why
                    approval time sits outside anyone&apos;s control. It does
                    not promise approval, and it is not legal advice or a
                    compliance certification.
                  </div>
                </div>

                <div className="mt-[24px] grid grid-cols-2 gap-[14px] max-[700px]:grid-cols-1">
                  <div className="rounded-[12px] border border-[#cfeedd] bg-[#eefaf4] px-[18px] py-[16px] text-[14.5px]">
                    <h4 className="mb-[2px] mt-0 text-[15px] font-semibold text-[#1C2E4A]">
                      Practical applications
                    </h4>
                    <ul className="mb-0 mt-[6px] list-disc pl-[18px]">
                      <li>A chat agent that answers repetitive questions and hands off to a person</li>
                      <li>A voice agent that answers calls the client cannot take</li>
                      <li>A registration checklist for a US client&apos;s text messaging</li>
                      <li>An opt-in form and a workflow that honours opt-outs</li>
                    </ul>
                  </div>
                  <div className="rounded-[12px] border border-[#d3e8f8] bg-[#eef6fd] px-[18px] py-[16px] text-[14.5px]">
                    <h4 className="mb-[2px] mt-0 text-[15px] font-semibold text-[#1C2E4A]">
                      What the learner understands after this stage
                    </h4>
                    <p className="mb-0 mt-[6px]">
                      How to set up, train and test AI agents with human
                      oversight, and what is needed to send text and email
                      responsibly.
                    </p>
                  </div>
                </div>
              </div>
            </details>

            {/* STAGE 4 */}
            <details
              id="stage-4"
              className="my-[22px] overflow-hidden rounded-[18px] border border-[#E8EDF4] bg-white scroll-mt-[70px]"
            >
              <summary className="flex cursor-pointer list-none items-center gap-[18px] bg-[#1C2E4A] px-[26px] py-[22px] font-normal text-white [&::-webkit-details-marker]:hidden">
                <span className="flex h-[54px] w-[54px] flex-none items-center justify-center rounded-[14px] bg-[#F8D000] text-[26px] font-black text-[#1C2E4A]">
                  4
                </span>
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#25C97D]">
                    Weeks 7 to 8
                  </span>
                  <span className="block text-[clamp(18px,2.4vw,24px)] font-bold leading-[1.2] text-white">
                    Smart Websites, AI Suite, Funnels, Social and Agency Packaging
                  </span>
                  <span className="mt-1 block text-[14px] leading-[1.5] text-[#cdd8e6]">
                    Build client-facing digital systems, and package GoHighLevel
                    capabilities into agency services.
                  </span>
                </span>
                <span className="ml-auto text-[22px] text-[#F8D000]">›</span>
              </summary>
              <div className="px-[26px] pb-[28px] pt-[10px]">
                {/* WEEK 7 */}
                <div className="mt-[26px]">
                  <div className="mb-[14px] flex flex-wrap items-baseline gap-[12px] border-b-2 border-[#E8EDF4] pb-[8px]">
                    <span className="rounded-full bg-[#25C97D] px-[12px] py-[3px] text-[12px] font-bold tracking-[0.04em] text-[#1C2E4A]">
                      WEEK 7
                    </span>
                    <h3 className="m-0 text-[19px] font-semibold text-[#1C2E4A]">
                      Smart websites, funnels, forms and payments
                    </h3>
                  </div>
                  <div className="mb-[14px] rounded-[10px] bg-[#F4F7FA] px-[14px] py-[10px] text-[14.5px]">
                    <b className="font-semibold text-[#1C2E4A]">
                      Session 13, Funnels and websites.
                    </b>{' '}
                    Learner can build a client-ready web page.{' '}
                    <b className="font-semibold text-[#1C2E4A]">
                      Session 14, Booking, forms and payments on pages.
                    </b>{' '}
                    Learner can turn a page into a working lead and sales
                    system.
                  </div>
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[14px]">
                    {[
                      [
                        'Website development',
                        [
                          'GoHighLevel website builder and funnel builder',
                          'Pages, sections, rows and elements',
                          'Templates and layout customisation',
                          'Mobile responsiveness',
                          'Domain configuration and basic SEO settings',
                          'Blog functionality',
                        ],
                      ],
                      [
                        'AI-assisted website development (AI Suite)',
                        [
                          'The AI website builder',
                          'AI-assisted copy and layout',
                          'Refining and customising AI-generated content and elements',
                          'Developing websites for agency clients',
                        ],
                      ],
                      [
                        'Funnels and conversion systems',
                        [
                          'Websites versus funnels',
                          'Landing pages, funnel pages and lead capture',
                          'Forms and surveys, field types and conditional logic',
                          'Embedded calendars and booking',
                          'Order forms and payment pages',
                          'Thank-you and confirmation pages',
                        ],
                      ],
                      [
                        'Connecting the components',
                        [
                          'Forms to workflows',
                          'Bookings to workflows',
                          'Payment elements on pages',
                          'Lead-generation journeys',
                          'Websites to the CRM',
                        ],
                      ],
                    ].map(([title, items]) => (
                      <div
                        key={title as string}
                        className="rounded-[12px] border border-[#E8EDF4] bg-white px-[16px] py-[14px]"
                      >
                        <h4 className="mb-[6px] mt-0 text-[15px] font-semibold text-[#1C2E4A]">
                          {title as string}
                        </h4>
                        <ul className="m-0 list-disc pl-[18px] text-[14px] leading-[1.6]">
                          {(items as string[]).map((it) => (
                            <li key={it} className="mb-[2px]">
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* WEEK 8 */}
                <div className="mt-[26px]">
                  <div className="mb-[14px] flex flex-wrap items-baseline gap-[12px] border-b-2 border-[#E8EDF4] pb-[8px]">
                    <span className="rounded-full bg-[#25C97D] px-[12px] py-[3px] text-[12px] font-bold tracking-[0.04em] text-[#1C2E4A]">
                      WEEK 8
                    </span>
                    <h3 className="m-0 text-[19px] font-semibold text-[#1C2E4A]">
                      Social Planner, reputation, snapshots and SaaS mode
                    </h3>
                  </div>
                  <div className="mb-[14px] rounded-[10px] bg-[#F4F7FA] px-[14px] py-[10px] text-[14.5px]">
                    <b className="font-semibold text-[#1C2E4A]">
                      Session 15, Social Planner and reputation management.
                    </b>{' '}
                    Learner can schedule social content and automate review
                    collection.{' '}
                    <b className="font-semibold text-[#1C2E4A]">
                      Session 16, Package it and build your own snapshot.
                    </b>{' '}
                    Learner can turn a build into a repeatable, sellable package.
                  </div>
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[14px]">
                    {[
                      [
                        'Social Planner',
                        [
                          'Connecting social accounts',
                          'Scheduling content',
                          'Social content calendars',
                        ],
                      ],
                      [
                        'Reputation management',
                        [
                          'Google Business Profile',
                          'Review requests and monitoring',
                          'Responding to reviews',
                          'Review-request workflows triggered after a relevant customer interaction',
                        ],
                      ],
                      [
                        'Agency packaging',
                        [
                          'Creating a snapshot from a sub-account',
                          'Loading it into a new sub-account to test it',
                          'What snapshots transfer, and what needs separate setup',
                          'SaaS mode and the SaaS Configurator',
                          'Reselling GoHighLevel: plans, packaging and rebilling concepts',
                          'Usage-related billing',
                          'Agency service pricing and repeatable client packages',
                        ],
                      ],
                    ].map(([title, items]) => (
                      <div
                        key={title as string}
                        className="rounded-[12px] border border-[#E8EDF4] bg-white px-[16px] py-[14px]"
                      >
                        <h4 className="mb-[6px] mt-0 text-[15px] font-semibold text-[#1C2E4A]">
                          {title as string}
                        </h4>
                        <ul className="m-0 list-disc pl-[18px] text-[14px] leading-[1.6]">
                          {(items as string[]).map((it) => (
                            <li key={it} className="mb-[2px]">
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-[24px] grid grid-cols-2 gap-[14px] max-[700px]:grid-cols-1">
                  <div className="rounded-[12px] border border-[#cfeedd] bg-[#eefaf4] px-[18px] py-[16px] text-[14.5px]">
                    <h4 className="mb-[2px] mt-0 text-[15px] font-semibold text-[#1C2E4A]">
                      Practical applications
                    </h4>
                    <ul className="mb-0 mt-[6px] list-disc pl-[18px]">
                      <li>A landing page or small website for a local business</li>
                      <li>A lead-generation funnel with a form, booking step and thank-you automation</li>
                      <li>An automatic review request after a completed appointment</li>
                      <li>A reusable snapshot that sets up the next client faster</li>
                    </ul>
                  </div>
                  <div className="rounded-[12px] border border-[#d3e8f8] bg-[#eef6fd] px-[18px] py-[16px] text-[14.5px]">
                    <h4 className="mb-[2px] mt-0 text-[15px] font-semibold text-[#1C2E4A]">
                      What the learner understands after this stage
                    </h4>
                    <p className="mb-0 mt-[6px]">
                      How to think beyond individual features and towards
                      repeatable agency services.
                    </p>
                  </div>
                </div>
              </div>
            </details>

            {/* STAGE 5 */}
            <details
              id="stage-5"
              className="my-[22px] overflow-hidden rounded-[18px] border border-[#E8EDF4] bg-white scroll-mt-[70px]"
            >
              <summary className="flex cursor-pointer list-none items-center gap-[18px] bg-[#1C2E4A] px-[26px] py-[22px] font-normal text-white [&::-webkit-details-marker]:hidden">
                <span className="flex h-[54px] w-[54px] flex-none items-center justify-center rounded-[14px] bg-[#F8D000] text-[26px] font-black text-[#1C2E4A]">
                  5
                </span>
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#25C97D]">
                    Weeks 9 to 10
                  </span>
                  <span className="block text-[clamp(18px,2.4vw,24px)] font-bold leading-[1.2] text-white">
                    SEO, LLM Optimisation, Advanced AI and Capstone
                  </span>
                  <span className="mt-1 block text-[14px] leading-[1.5] text-[#cdd8e6]">
                    Bring together website visibility, AI search, platform
                    knowledge and practical agency applications.
                  </span>
                </span>
                <span className="ml-auto text-[22px] text-[#F8D000]">›</span>
              </summary>
              <div className="px-[26px] pb-[28px] pt-[10px]">
                {/* WEEK 9 */}
                <div className="mt-[26px]">
                  <div className="mb-[14px] flex flex-wrap items-baseline gap-[12px] border-b-2 border-[#E8EDF4] pb-[8px]">
                    <span className="rounded-full bg-[#25C97D] px-[12px] py-[3px] text-[12px] font-bold tracking-[0.04em] text-[#1C2E4A]">
                      WEEK 9
                    </span>
                    <h3 className="m-0 text-[19px] font-semibold text-[#1C2E4A]">
                      SEO fundamentals and LLM or AI-search optimisation
                    </h3>
                  </div>
                  <div className="mb-[14px] rounded-[10px] bg-[#F4F7FA] px-[14px] py-[10px] text-[14.5px]">
                    <b className="font-semibold text-[#1C2E4A]">
                      Session 17, SEO fundamentals in GoHighLevel.
                    </b>{' '}
                    Learner can apply on-page and local SEO basics to a client
                    site.{' '}
                    <b className="font-semibold text-[#1C2E4A]">
                      Session 18, LLM and AI-search optimisation, and advanced AI
                      use.
                    </b>{' '}
                    Learner can position content for AI answer engines and use
                    AI well inside GoHighLevel.
                  </div>
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[14px]">
                    {[
                      [
                        'SEO fundamentals in GoHighLevel',
                        [
                          'On-page SEO: page titles, meta descriptions, headings, image alt text',
                          'URL settings and website SEO configuration',
                          'Blog SEO and site-speed basics',
                          'Google Business Profile optimisation',
                          'Local SEO: NAP consistency and citation concepts',
                        ],
                      ],
                      [
                        'LLM and AI-search optimisation',
                        [
                          'How AI and LLM search differs from traditional search',
                          'Structuring content for AI discovery',
                          'Clear question-and-answer content',
                          'Helpful, authoritative content',
                          'Structured data concepts',
                          'AI content generation inside GoHighLevel',
                          'AI steps within workflows',
                          'Prompt-writing best practices and human review of AI content',
                        ],
                      ],
                    ].map(([title, items]) => (
                      <div
                        key={title as string}
                        className="rounded-[12px] border border-[#E8EDF4] bg-white px-[16px] py-[14px]"
                      >
                        <h4 className="mb-[6px] mt-0 text-[15px] font-semibold text-[#1C2E4A]">
                          {title as string}
                        </h4>
                        <ul className="m-0 list-disc pl-[18px] text-[14px] leading-[1.6]">
                          {(items as string[]).map((it) => (
                            <li key={it} className="mb-[2px]">
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="mt-[14px] rounded-[10px] border border-[#f2e194] bg-[#fff8dd] px-[14px] py-[10px] text-[13.5px] text-[#5b4b00]">
                    AI search is an emerging area. The training presented it
                    honestly, with no promises of rankings or AI citations.
                  </div>
                </div>

                {/* WEEK 10 */}
                <div className="mt-[26px]">
                  <div className="mb-[14px] flex flex-wrap items-baseline gap-[12px] border-b-2 border-[#E8EDF4] pb-[8px]">
                    <span className="rounded-full bg-[#25C97D] px-[12px] py-[3px] text-[12px] font-bold tracking-[0.04em] text-[#1C2E4A]">
                      WEEK 10
                    </span>
                    <h3 className="m-0 text-[19px] font-semibold text-[#1C2E4A]">
                      Capstone build and review
                    </h3>
                  </div>
                  <div className="mb-[14px] rounded-[10px] bg-[#F4F7FA] px-[14px] py-[10px] text-[14.5px]">
                    <b className="font-semibold text-[#1C2E4A]">
                      Session 19, Capstone build (live workshop).
                    </b>{' '}
                    The learner assembles one complete client-style setup.{' '}
                    <b className="font-semibold text-[#1C2E4A]">
                      Session 20, Capstone review and launch plan.
                    </b>{' '}
                    The learner has a reviewed build and a plan to land a first
                    client.
                  </div>
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[14px]">
                    {[
                      [
                        'Capstone components',
                        [
                          "A configured sub-account, loaded from the learner's own snapshot",
                          'CRM and pipeline with opportunities',
                          'Lead-response and reminder or nurture workflows',
                          'A booking calendar',
                          'A website or funnel with forms, and a payment element where applicable',
                          'A Conversation AI chat agent',
                          'Social scheduling and review-request automation',
                          'An understanding of A2P requirements',
                        ],
                      ],
                      [
                        'Final review and launch planning',
                        [
                          'Reviewing the overall build',
                          'Instructor feedback and troubleshooting',
                          'Refining the setup',
                          'Agency offer development and service packaging',
                          'Pricing concepts',
                          'First-client outreach planning',
                          'Next steps for launching the agency',
                        ],
                      ],
                    ].map(([title, items]) => (
                      <div
                        key={title as string}
                        className="rounded-[12px] border border-[#E8EDF4] bg-white px-[16px] py-[14px]"
                      >
                        <h4 className="mb-[6px] mt-0 text-[15px] font-semibold text-[#1C2E4A]">
                          {title as string}
                        </h4>
                        <ul className="m-0 list-disc pl-[18px] text-[14px] leading-[1.6]">
                          {(items as string[]).map((it) => (
                            <li key={it} className="mb-[2px]">
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="mt-[14px] rounded-[10px] border border-[#f2e194] bg-[#fff8dd] px-[14px] py-[10px] text-[13.5px] text-[#5b4b00]">
                    The capstone and launch plan describe what the programme is
                    designed to cover. This page does not claim that any
                    participant completed a portfolio-ready build or signed a
                    first client.
                  </div>
                </div>

                <div className="mt-[24px] grid grid-cols-2 gap-[14px] max-[700px]:grid-cols-1">
                  <div className="rounded-[12px] border border-[#cfeedd] bg-[#eefaf4] px-[18px] py-[16px] text-[14.5px]">
                    <h4 className="mb-[2px] mt-0 text-[15px] font-semibold text-[#1C2E4A]">
                      Practical applications
                    </h4>
                    <ul className="mb-0 mt-[6px] list-disc pl-[18px]">
                      <li>Optimising a local client&apos;s website and Google Business Profile</li>
                      <li>Writing page content that answers real questions clearly</li>
                      <li>Putting every earlier lesson into one client-style build</li>
                      <li>Shaping an agency offer, pricing and first outreach</li>
                    </ul>
                  </div>
                  <div className="rounded-[12px] border border-[#d3e8f8] bg-[#eef6fd] px-[18px] py-[16px] text-[14.5px]">
                    <h4 className="mb-[2px] mt-0 text-[15px] font-semibold text-[#1C2E4A]">
                      What the learner understands after this stage
                    </h4>
                    <p className="mb-0 mt-[6px]">
                      How the platform&apos;s pieces combine in a client-service
                      setting, and what it takes to launch an agency offer.
                    </p>
                  </div>
                </div>
              </div>
            </details>
          </div>
        </section>

        {/* 8. AI SUITE */}
        <section id="ai-suite" className="bg-[#F4F7FA] py-[64px]">
          <div className={wrap}>
            <div className={label}>AI Suite and websites</div>
            <h2 className={h2}>
              Beyond CRM Training: Learning to Build Websites with GoHighLevel
              AI
            </h2>
            <p className={sub}>
              The programme also covered website creation using GoHighLevel&apos;s
              AI Suite and AI-assisted website-building capabilities. The point
              was for the team to learn how to build connected digital
              experiences, not just to edit web pages.
            </p>
            <div className="my-[30px] flex flex-wrap items-stretch gap-[8px]">
              {[
                ['AI-assisted website creation', 'Start from a template or the AI website builder'],
                ['Pages and funnels', 'Structure, copy and layout, refined by hand'],
                ['Forms and bookings', 'Lead capture, calendars, payment elements'],
                ['CRM', 'Every enquiry becomes a contact or opportunity'],
                ['Workflows', 'Automatic messages, tags and notifications'],
                ['Follow-up and conversion', 'Reminders, nurture and next steps'],
              ].map(([title, desc], i) => (
                <div
                  key={title}
                  className="relative flex-1 basis-[130px] rounded-[12px] border border-[#E8EDF4] border-t-4 border-t-[#0E9BF0] bg-white p-[14px] text-center text-[13.5px] nth-[2n]:border-t-[#25C97D] after:absolute after:-right-[13px] after:top-1/2 after:z-[2] after:flex after:h-[22px] after:w-[22px] after:-translate-y-1/2 after:items-center after:justify-center after:rounded-full after:bg-[#F8D000] after:text-[13px] after:font-bold after:text-[#1C2E4A] after:content-['→'] last:after:hidden max-[820px]:after:hidden"
                >
                  <b className="mb-1 block text-[14.5px] font-semibold text-[#1C2E4A]">
                    {title}
                  </b>
                  {desc}
                </div>
              ))}
            </div>
            <p>
              The AI builder is a fast starting point. The training&apos;s
              emphasis was to refine what it produces and connect it to the CRM,
              rather than publish AI output untouched.
            </p>
            <p className={note}>
              This section describes the training content. It does not claim that
              specific client websites were built during the programme.
            </p>
          </div>
        </section>

        {/* 9. DOUBTS */}
        <section id="doubts" className="py-[64px]">
          <div className={narrow}>
            <div className={label}>Practical learning</div>
            <h2 className={h2}>Learning Did Not Stop at the Demonstration</h2>
            <p>
              The programme included dedicated doubt-clearing and Q&amp;A
              sessions. They gave the team room to:
            </p>
            <ul className="mb-[14px] list-disc pl-[20px]">
              <li className="mb-[8px]">clarify difficult concepts,</li>
              <li className="mb-[8px]">
                get answers to questions that came up while practising,
              </li>
              <li className="mb-[8px]">troubleshoot issues,</li>
              <li className="mb-[8px]">review how features were configured,</li>
              <li className="mb-[8px]">reinforce earlier lessons, and</li>
              <li className="mb-[8px]">
                see how the platform&apos;s components work together.
              </li>
            </ul>
            <p>
              This sits on top of the standard session shape of recap, concept,
              live build, practice and Q&amp;A, and homework. The live session
              shows how a feature works. The questions and practice are where the
              team makes it its own.
            </p>
          </div>
        </section>

        {/* 10. INTERNATIONAL */}
        <section id="international" className="bg-[#F4F7FA] py-[64px]">
          <div className={wrap}>
            <div className={label}>Delivery</div>
            <h2 className={h2}>
              One Training Programme. A Team Across Three Countries.
            </h2>
            <p className={sub}>
              GHL Scale Up&apos;s training team works from India. The Major
              Marketing team joined from Canada and Pakistan. The client asked
              for a schedule that could work across these locations, and
              proposed India Standard Time as the common reference.
            </p>
            <div className="my-[24px] grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-[16px]">
              {[
                ['India', 'GHL Scale Up training team · IST, UTC+5:30'],
                ['Pakistan', 'Major Marketing team member · PKT, UTC+5'],
                ['Canada', 'Major Marketing, Saskatoon · CST, UTC-6 all year'],
              ].map(([country, desc]) => (
                <div
                  key={country}
                  className="rounded-[14px] bg-[#1C2E4A] p-[22px] text-white"
                >
                  <b className="block text-[20px] font-bold">{country}</b>
                  <span className="text-[14px] text-[#cdd8e6]">{desc}</span>
                </div>
              ))}
            </div>
            <div className="my-[20px] overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-[15px]">
                <thead>
                  <tr>
                    {[
                      'Location',
                      'Time zone',
                      'Example: when it is 8:00 PM in India',
                    ].map((h) => (
                      <th
                        key={h}
                        className="bg-[#1C2E4A] px-[14px] py-[12px] text-left font-semibold text-white"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['India', 'IST (UTC+5:30)', '8:00 PM'],
                    ['Pakistan', 'PKT (UTC+5)', '7:30 PM, same day'],
                    ['Saskatoon, Canada', 'CST (UTC-6, no daylight saving)', '8:30 AM, same day'],
                  ].map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, i) => (
                        <td
                          key={i}
                          className="border-b border-[#E8EDF4] bg-white px-[14px] py-[12px] align-top nth-[even]:bg-[#F4F7FA]"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={note}>
              The table shows how the three zones line up. It is an example, not
              the start time of every session. Saskatchewan does not change its
              clocks, so the gap to India stays the same all year.
            </p>
            <p>
              Coordinating live teaching across zones like these means agreeing
              one reference time, and recording every session so that anyone who
              cannot attend live can catch up.
            </p>
          </div>
        </section>

        {/* 11. EVIDENCE */}
        <section id="evidence" className="py-[64px]">
          <div className={wrap}>
            <div className={label}>Project evidence</div>
            <h2 className={h2}>Screenshots from the training</h2>
            <p className={sub}>
              Real screenshots from the training sessions, each captioned with
              what it shows. Private data is removed or blurred.
            </p>
            <div className="mt-[20px] grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[18px]">
              {EVIDENCE_SCREENSHOTS.map((shot, i) => (
                <div
                  key={i}
                  className="rounded-[14px] border-2 border-dashed border-[#8A9BB0] bg-white p-[14px]"
                >
                  <div className="flex aspect-[4/3] items-center justify-center rounded-[10px] bg-[#F4F7FA] p-[14px] text-center text-[14px]">
                    {shot.src ? (
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        loading="lazy"
                        className="h-full w-full rounded-[10px] object-cover"
                      />
                    ) : (
                      <span>Training screenshot {i + 1} goes here</span>
                    )}
                  </div>
                  <div className="mt-[10px] text-[13.5px] text-[#4A5568]">
                    {shot.caption}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 12. TESTIMONIAL */}
        <section id="testimonial" className="bg-[#F4F7FA] py-[64px]">
          <div className={wrap}>
            <div className={label}>Client feedback</div>
            <h2 className={h2}>What Major Marketing says</h2>
            <p className={sub}>
              Reviews are shown exactly as the client posted them.
            </p>
            <div className="mt-[20px] grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[18px]">
              {REVIEW_SCREENSHOTS.map((shot, i) => (
                <div
                  key={i}
                  className="rounded-[14px] border-2 border-dashed border-[#8A9BB0] bg-white p-[14px]"
                >
                  <div className="flex aspect-[4/3] items-center justify-center rounded-[10px] bg-[#F4F7FA] p-[14px] text-center text-[14px]">
                    {shot.src ? (
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        loading="lazy"
                        className="h-full w-full rounded-[10px] object-contain"
                      />
                    ) : (
                      <span>Review screenshot {i + 1} goes here</span>
                    )}
                  </div>
                  <div className="mt-[10px] text-[13.5px] text-[#4A5568]">
                    {shot.caption}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 13. COVERED */}
        <section id="covered" className="py-[64px]">
          <div className={wrap}>
            <div className={label}>Outcome</div>
            <h2 className={h2}>
              A Practical Foundation for Building a GoHighLevel Agency
            </h2>
            <p className={sub}>
              GHL Scale Up delivered the complete training programme. It
              progressed from agency setup and CRM foundations to workflows, AI
              agents, compliance, websites, social, reputation, SaaS packaging,
              SEO and practical agency applications. The programme was designed
              to show the team how these features work together in a
              client-service environment.
            </p>
            <div className="my-[24px] grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-[14px]">
              {[
                ['Agency and CRM', 'Sub-accounts, snapshots, contacts, pipelines, payments'],
                ['Automation', 'Workflows, conversations, calendars, integrations'],
                ['AI', 'AI Studio, Conversation AI, Voice AI'],
                ['Compliance', 'A2P 10DLC, SMS and email compliance, deliverability'],
                ['Websites and AI Suite', 'Smart websites, funnels, forms, booking, payments'],
                ['Growth tools', 'Social Planner, reputation, SaaS mode'],
                ['Search', 'SEO, local SEO, LLM and AI-search optimisation'],
                ['Agency launch', 'Capstone, offer, pricing, first outreach plan'],
              ].map(([title, desc]) => (
                <div
                  key={title}
                  className="rounded-[12px] border border-[#E8EDF4] bg-white px-[18px] py-[16px]"
                >
                  <b className="mb-1 block font-semibold text-[#1C2E4A]">
                    {title}
                  </b>
                  <span className="text-[14px]">{desc}</span>
                </div>
              ))}
            </div>
            <h3 className="mb-2 mt-[24px] font-[Poppins,system-ui,sans-serif] text-[20px] font-semibold leading-[1.3] text-[#1C2E4A]">
              What this page does not claim
            </h3>
            <ul className="list-disc pl-[20px]">
              <li className="mb-[8px]">
                It reports the breadth and structure of the training, not
                business results. There are no revenue, lead or
                client-acquisition figures.
              </li>
              <li className="mb-[8px]">
                It does not claim that every participant mastered every feature,
                completed every assignment, or launched a client project.
              </li>
              <li className="mb-[8px]">
                It does not promise A2P approval, legal compliance, search
                rankings or AI citations.
              </li>
            </ul>
          </div>
        </section>

        {/* 14. TRAINING VS IMPLEMENTATION VS FULFILMENT */}
        <section id="difference" className="bg-[#F4F7FA] py-[64px]">
          <div className={wrap}>
            <div className={label}>Where training fits</div>
            <h2 className={h2}>
              Training, Implementation and White-Label Fulfilment
            </h2>
            <div className="my-[24px] grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-[16px]">
              <div className="rounded-[14px] border border-[#E8EDF4] border-t-[5px] border-t-[#F8D000] bg-white p-[20px]">
                <h3 className="mb-2 mt-0 font-[Poppins,system-ui,sans-serif] text-[20px] font-semibold leading-[1.3] text-[#1C2E4A]">
                  GoHighLevel training
                </h3>
                <p className="mb-0">
                  Teaching an agency&apos;s internal team to understand and use
                  GoHighLevel. This is what this case study is about.
                </p>
              </div>
              <div className="rounded-[14px] border border-[#E8EDF4] border-t-[5px] border-t-[#E8EDF4] bg-white p-[20px]">
                <h3 className="mb-2 mt-0 font-[Poppins,system-ui,sans-serif] text-[20px] font-semibold leading-[1.3] text-[#1C2E4A]">
                  GoHighLevel implementation
                </h3>
                <p className="mb-0">
                  Building and configuring systems for a business. See how we{' '}
                  <a href="https://www.ghlscaleup.com/case-studies/gohighlevel-implementation-marketing-agency">
                    built the Major Marketing system
                  </a>
                  .
                </p>
              </div>
              <div className="rounded-[14px] border border-[#E8EDF4] border-t-[5px] border-t-[#E8EDF4] bg-white p-[20px]">
                <h3 className="mb-2 mt-0 font-[Poppins,system-ui,sans-serif] text-[20px] font-semibold leading-[1.3] text-[#1C2E4A]">
                  White-label fulfilment
                </h3>
                <p className="mb-0">
                  Supporting agencies with project delivery for their own
                  clients, under the agency&apos;s brand.
                </p>
              </div>
            </div>
            <p>
              Major Marketing&apos;s longer-term vision included possibly working
              with GHL Scale Up on per-project fulfilment as it won clients.
              Training was the first step in building that agency capability.
              You can read more about our{' '}
              <a href="https://www.ghlscaleup.com/services/training">
                GoHighLevel training services
              </a>
              .
            </p>
            <h3 className="mb-2 mt-[24px] font-[Poppins,system-ui,sans-serif] text-[20px] font-semibold leading-[1.3] text-[#1C2E4A]">
              What GoHighLevel training costs
            </h3>
            <p>
              Our training is typically priced at{' '}
              <strong>$15 to $20 per hour</strong>. The final quote is agreed
              after a consultation, based on your team, goals and schedule.
            </p>
          </div>
        </section>

        {/* 15. FAQ */}
        <section id="faq" className="py-[64px]">
          <div className={narrow}>
            <h2 className={h2}>Questions about this training</h2>
            <div className="faq">
              {[
                [
                  'What did the GoHighLevel Agency Mastery programme cover?',
                  'Five stages across ten weeks: agency and CRM foundations, workflows and integrations, AI agents and compliance, websites and agency packaging, and SEO, AI search and a capstone.',
                ],
                [
                  'How was the Major Marketing team trained?',
                  'Through live instructor-led sessions with demonstrations inside GoHighLevel, practice and Q&A, homework, dedicated doubt-clearing, and session recordings.',
                ],
                [
                  'Did the training cover website building with AI?',
                  "Yes. The team was also trained to build websites using GoHighLevel's AI Suite and AI website builder, and to connect them to forms, bookings, the CRM and workflows.",
                ],
                [
                  'How do you train a team across different time zones?',
                  'We agree one common reference time. For Major Marketing the client proposed India Standard Time, and sessions were arranged for team members in Canada and Pakistan alongside our trainers in India. Every session was recorded.',
                ],
                [
                  'Does the training guarantee A2P approval or search rankings?',
                  "No. The training explains how A2P registration and SEO work. Carrier approval and search results depend on factors outside the trainer's control.",
                ],
                [
                  'Is private team training better than a self-paced course?',
                  'It depends on your goals. A course suits one learner working alone. Private training adds live demonstrations, answers to your own questions, and a shared way of working for the whole team.',
                ],
                [
                  'How much does GoHighLevel training cost?',
                  'Typically $15 to $20 per hour, with a final quote after a consultation.',
                ],
              ].map(([q, a]) => (
                <details
                  key={q}
                  className="mb-[12px] rounded-[12px] border border-[#E8EDF4] bg-white px-[18px] py-[14px]"
                >
                  <summary className="cursor-pointer text-[16px] font-semibold text-[#1C2E4A]">
                    {q}
                  </summary>
                  <p className="mb-0 mt-[10px] text-[15px]">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 16. CTA */}
        <div className="bg-[#1C2E4A] py-[72px] text-center text-white">
          <div className={wrap}>
            <h2 className="mb-[14px] font-[Poppins,system-ui,sans-serif] text-[clamp(26px,3.4vw,38px)] font-bold leading-[1.14] tracking-[-0.02em] text-white">
              Want your team trained to build on GoHighLevel?
            </h2>
            <p className="mx-auto mb-[14px] max-w-[640px] text-[#dbe4f0]">
              Tell us about your team, your goals and your time zones. We will
              plan a training roadmap around your agency.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="https://www.ghlscaleup.com/services/training"
                className="inline-block rounded-[10px] bg-[#F8D000] px-[28px] py-[14px] font-bold text-white no-underline"
              >
                Book a GoHighLevel Training Consultation
              </a>
              <a
                href="https://www.ghlscaleup.com/case-studies/gohighlevel-implementation-marketing-agency"
                className="inline-block rounded-[10px] border-2 border-white/40 bg-transparent px-[28px] py-[14px] font-bold text-white no-underline"
              >
                Read the Major Marketing implementation case study
              </a>
            </div>
            <p className="mt-[22px] text-[14px]">
              <a href="/case-studies" className="text-[#9fb0c8] no-underline hover:underline">
                Browse more case studies
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}