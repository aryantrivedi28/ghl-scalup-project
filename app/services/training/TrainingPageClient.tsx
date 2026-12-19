// app/services/training/TrainingPageClient.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FAQS } from "./faqs";

const BOOK_URL = "https://www.ghlscaleup.com/book-a-call";

const STORY_IMAGES = [
  {
    id: "mm1",
    src: "/training/story-image-1.webp",
    alt: "Email inquiry from Muhammad Shahid",
    cap: "The first conversation: a team looking for practical GoHighLevel training to build its own agency.",
  },
  {
    id: "mm2",
    src: "/training/story-image-2.webp",
    alt: "Follow-up email detailing training goals",
    cap: "What they wanted to achieve, and the roadmap we agreed.",
  },
  {
    id: "mm3",
    src: "/training/story-image-3.webp",
    alt: "Google review from Major Marketing",
    cap: "Major Marketing's Google review after the training.",
  },
];

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-[.78rem] font-semibold tracking-[.14em] uppercase mb-4 ${
        dark ? "text-[#0E9BF0]" : "text-[#0A74B8]"
      }`}
    >
      <span className="w-[22px] h-[3px] bg-[#F8D000] rounded-sm" />
      {children}
    </span>
  );
}

function Check() {
  return (
    <span className="flex-none w-[22px] h-[22px] rounded-full bg-[rgba(37,201,125,.18)] grid place-items-center mt-[3px]">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="w-[13px] h-[13px] stroke-[#25C97D] fill-none stroke-[3] [stroke-linecap:round] [stroke-linejoin:round]"
      >
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    </span>
  );
}

function Icon({
  path,
  rect,
  circle,
}: {
  path?: string;
  rect?: [number, number, number, number];
  circle?: [number, number, number];
}) {
  return (
    <span className="w-11 h-11 rounded-xl bg-[#E3F4FE] grid place-items-center">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="w-[22px] h-[22px] stroke-[#0A74B8] fill-none stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
      >
        {rect ? <rect x={rect[0]} y={rect[1]} width={rect[2]} height={rect[3]} rx="2" /> : null}
        {circle ? <circle cx={circle[0]} cy={circle[1]} r={circle[2]} /> : null}
        {path ? <path d={path} /> : null}
      </svg>
    </span>
  );
}

export default function TrainingPageClient() {
  const [lightbox, setLightbox] = useState<{ id: string; cap: string } | null>(null);
  const revealObserver = useRef<IntersectionObserver | null>(null);

  // Reveal on scroll (.rv -> .in) — mirrors the HTML IntersectionObserver
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".rv"));
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      nodes.forEach((n) => n.classList.add("in"));
      return;
    }
    revealObserver.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            revealObserver.current?.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
    );
    nodes.forEach((n) => revealObserver.current?.observe(n));
    return () => revealObserver.current?.disconnect();
  }, []);

  // Lightbox: Esc to close, lock scroll
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLightbox(null);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [lightbox]);

  const openLightbox = (id: string, cap: string) => setLightbox({ id, cap });

  return (
    <>
      {/* Global CSS for reveal animation (scoped, tiny) */}
      <style>{`
        .rv{opacity:0;transform:translateY(14px);transition:opacity .55s,transform .55s}
        .rv.in{opacity:1;transform:none}
        @media (prefers-reduced-motion:reduce){.rv{opacity:1;transform:none;transition:none}}
      `}</style>

      <main id="main" className="font-sans text-[#1C2E4A] bg-white">
        {/* ================= 1. HERO ================= */}
        <section className="relative overflow-hidden bg-[#0B1421] text-white pt-[76px] pb-[90px]">
          <div
            aria-hidden="true"
            className="absolute -right-[180px] -top-[200px] w-[620px] h-[620px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(14,155,240,.28), rgba(14,155,240,0) 66%)",
            }}
          />
          <div className="relative z-[1] max-w-[1160px] mx-auto px-6 grid lg:grid-cols-[1.05fr_.95fr] gap-14 items-center">
            <div>
              <Eyebrow dark>GHL training for individuals, teams and agencies</Eyebrow>
              <h1
                id="h1"
                className="text-white font-bold leading-[1.18] tracking-[-.01em] text-[clamp(2.1rem,4.6vw,3.35rem)] mb-4"
              >
                GoHighLevel Training Services for{" "}
                <em className="not-italic text-[#0E9BF0]">
                  Individuals, Teams and Agencies
                </em>
              </h1>
              <p className="text-[1.2rem] text-white font-medium mb-[.8em] max-w-[34ch]">
                A complete GoHighLevel training course with hands-on practice and live
                sessions. Learn GoHighLevel on your own, with your team or as an agency,
                one-to-one or in a group, taught remotely in English, with lifetime support
                afterwards.
              </p>
              <ul className="list-none m-0 p-0 grid gap-[10px] mt-[22px] mb-[30px]">
                {[
                  "Customised to your goals and level, for beginners through to advanced users",
                  "Live, hands-on sessions, one-to-one or in a group, delivered remotely in English",
                  "Recordings, customised SOPs, lifetime support and doubt-solving sessions",
                  "$15 to $20 USD per hour. Complete training can take up to 10 weeks, depending on scope",
                ].map((t) => (
                  <li key={t} className="flex gap-3 items-start text-[#DCE6F2] text-base">
                    <Check />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-[14px] items-center">
                <a
                  className="inline-flex items-center gap-[.6rem] font-bold text-base no-underline rounded-lg px-[26px] py-[14px] border-2 border-transparent bg-[#F8D000] text-[#0B1421] hover:bg-[#FFE44D] hover:-translate-y-[1px] transition-all"
                  href={BOOK_URL}
                >
                  Book a Training Consultation <span aria-hidden="true">→</span>
                </a>
                <a
                  className="inline-flex items-center gap-[.6rem] font-semibold text-base no-underline rounded-lg px-[26px] py-[14px] border-2 border-white/40 text-white hover:bg-[rgba(14,155,240,.12)] transition"
                  href="#major-marketing"
                >
                  See a Real Training Example
                </a>
              </div>
              <p className="mt-[18px] text-[.86rem] text-[#8A9BB0]">
                For individuals, teams and agencies. A complete, hands-on GoHighLevel course
                with live sessions, tailored to you.
              </p>
            </div>

            <div className="relative max-w-[560px] lg:max-w-none" aria-hidden="true">
              <div className="bg-white rounded-2xl shadow-[0_30px_60px_rgba(0,0,0,.35)] overflow-hidden text-[#1C2E4A]">
                <div className="flex items-center gap-[7px] px-[14px] py-[11px] bg-[#E8EDF4] text-[.72rem] text-[#4A5568]">
                  <i className="w-[10px] h-[10px] rounded-full bg-[#c3ccd9] inline-block" />
                  <i className="w-[10px] h-[10px] rounded-full bg-[#c3ccd9] inline-block" />
                  <i className="w-[10px] h-[10px] rounded-full bg-[#c3ccd9] inline-block" />
                  <span className="ml-[10px] font-semibold">
                    Your GoHighLevel account · Guided session
                  </span>
                </div>
                <div className="grid grid-cols-[128px_1fr] min-h-[300px]">
                  <div className="bg-[#F4F7FA] px-[10px] py-[14px] grid gap-1 content-start text-[.72rem] font-medium">
                    {["Dashboard", "Contacts", "Conversations", "Opportunities", "Workflows", "Reporting"].map(
                      (x, i) => (
                        <b
                          key={x}
                          className={`px-[9px] py-[7px] rounded-[7px] font-medium ${
                            i === 3 ? "bg-[#0B1421] text-white" : "text-[#4A5568]"
                          }`}
                        >
                          {x}
                        </b>
                      )
                    )}
                  </div>
                  <div className="p-4">
                    <h4 className="text-[.8rem] m-0 mb-[10px] text-[#4A5568] font-semibold">
                      Sales pipeline: walkthrough
                    </h4>
                    <div className="grid grid-cols-3 gap-[9px]">
                      {[
                        ["New", "#0E9BF0", 3],
                        ["Contacted", "#F8D000", 2],
                        ["Booked", "#25C97D", 1],
                      ].map(([label, color, n]) => (
                        <div
                          key={label as string}
                          className="bg-[#F4F7FA] rounded-[9px] p-2 min-h-[130px]"
                        >
                          <small className="block text-[.62rem] font-bold tracking-[.06em] uppercase text-[#8A9BB0] mb-[7px]">
                            {label}
                          </small>
                          {Array.from({ length: n as number }).map((_, i) => (
                            <i
                              key={i}
                              className="block h-[30px] bg-white rounded-[6px] mb-[6px] shadow-[0_1px_3px_rgba(28,46,74,.08)]"
                              style={{ borderLeft: `3px solid ${color}` }}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-[7px] mt-3 flex-wrap">
                      {["Admin", "Sales", "Marketing", "Support"].map((r) => (
                        <span
                          key={r}
                          className="text-[.66rem] font-semibold bg-[#E3F4FE] text-[#0A74B8] px-[10px] py-[3px] rounded-full"
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative lg:absolute lg:-right-2 lg:-bottom-[22px] mt-[14px] lg:mt-0 inline-block bg-[#0E9BF0] text-[#0B1421] font-semibold text-[.78rem] px-[14px] py-[10px] rounded-xl rounded-br-[2px] shadow-[0_14px_30px_rgba(0,0,0,.3)] max-w-[200px]">
                Learning on the account you will actually use
              </div>
              <p className="text-[.74rem] text-[#8A9BB0] mt-[10px] lg:mt-[46px] text-left">
                Illustration of a guided training session
              </p>
            </div>
          </div>
        </section>

        {/* ================= 2. WHAT TRAINING INCLUDES ================= */}
        <section id="includes" className="py-[84px]">
          <div className="max-w-[1160px] mx-auto px-6 grid lg:grid-cols-[1fr_1.1fr] gap-14 items-start">
            <div className="rv">
              <Eyebrow>What you get</Eyebrow>
              <h2
                id="inc-h"
                className="text-[clamp(1.65rem,3.2vw,2.35rem)] font-bold leading-[1.18] tracking-[-.01em] mb-4"
              >
                What does GoHighLevel training include?
              </h2>
              <p className="text-[1.14rem] text-[#4A5568] max-w-[62ch] mb-4">
                GHL Scale Up&apos;s GoHighLevel training services are a complete, hands-on
                course taught in live sessions, customised to your goals, that teaches you to
                use GoHighLevel on your own account, whether you are an individual, a team or
                an agency. Our training partners have long-term experience in GoHighLevel
                services, so you learn from people who work in the platform every day.
              </p>
              <div className="mt-7 border-2 border-dashed border-[#E8EDF4] rounded-[14px] px-6 py-5 bg-[#F4F7FA]">
                <b className="block mb-1">What this is, and what it is not</b>
                <p className="text-[#4A5568] text-[.96rem] m-0">
                  This is a complete GoHighLevel training course, taught live and hands-on,
                  and customised to you. It is not a set of pre-recorded videos or a
                  classroom timetable.
                </p>
              </div>
            </div>
            <ul className="rv list-none m-0 p-0 grid gap-[18px]">
              {[
                {
                  t: "A personalised roadmap",
                  d: "We start with your goals, your business and what you already know, then plan the sessions around that.",
                  icon: {
                    path: "M4 5h16M4 12h10M4 19h6",
                    circle: [19, 17, 2.5] as [number, number, number],
                  },
                },
                {
                  t: "Practical, guided sessions",
                  d: "Hands-on HighLevel training: live sessions where a GoHighLevel trainer works through the platform with you and answers questions as you go.",
                  icon: {
                    path: "M8 21h8M12 17v4",
                    rect: [3, 5, 18, 12] as [number, number, number, number],
                  },
                },
                {
                  t: "Training on your own account",
                  d: "People learn on the setup they will really use, not on a demo.",
                  icon: {
                    path: "M4 21c0-4 3.6-7 8-7s8 3 8 7",
                    circle: [12, 8, 4] as [number, number, number],
                  },
                },
                {
                  t: "Beginner to advanced",
                  d: "From GoHighLevel CRM training and workflow automation to SaaS Mode, AI agents and Voice AI. We cover the areas you need.",
                  icon: {
                    path: "M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15.5 14.5c3 .2 5.5 2.3 5.5 5.5",
                  },
                },
                {
                  t: "Tied to how you work",
                  d: "Contacts, pipelines, calendars, workflows and integrations, explained in plain language and linked to your real processes.",
                  icon: { path: "M8 7.5l3 8M16 7.5l-3 8M8.5 6h7" },
                },
                {
                  t: "Recordings, SOPs and lifetime support",
                  d: "Every engagement includes session recordings and customised SOPs. Lifetime support and doubt-solving sessions are available after training.",
                  icon: { path: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6" },
                },
              ].map((x) => (
                <li key={x.t} className="grid grid-cols-[44px_1fr] gap-[14px]">
                  <Icon {...x.icon} />
                  <div>
                    <h3 className="text-[1.02rem] m-0 mb-[2px] font-bold">{x.t}</h3>
                    <p className="m-0 text-[#4A5568] text-[.95rem]">{x.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================= 3. WHO IT IS FOR ================= */}
        <section id="who" className="py-[84px] bg-[#F4F7FA]">
          <div className="max-w-[1160px] mx-auto px-6">
            <div className="rv mb-[44px] max-w-[780px]">
              <Eyebrow>Who it is for</Eyebrow>
              <h2
                id="who-h"
                className="text-[clamp(1.65rem,3.2vw,2.35rem)] font-bold leading-[1.18] tracking-[-.01em] mb-4"
              >
                Who is GoHighLevel training for?
              </h2>
              <p className="text-[1.14rem] text-[#4A5568] max-w-[62ch]">
                Anyone who wants to learn GoHighLevel can join: individuals, business teams
                and agencies, one-to-one or in a group.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              {[
                {
                  tag: "Individuals",
                  t: "Individuals who want to learn GoHighLevel",
                  d: "Business owners, consultants and professionals who want to learn GoHighLevel from the start. You get structured GoHighLevel onboarding and hands-on practice instead of scattered videos and tutorials.",
                  primary: true,
                },
                {
                  tag: "Businesses and teams",
                  t: "Businesses and teams using GoHighLevel",
                  d: "Your team has access to the platform but is not using it well. GoHighLevel team training shows people how to work in it day to day, so the system you pay for gets used.",
                  primary: false,
                },
                {
                  tag: "Agencies",
                  t: "Marketing agencies",
                  d: "GoHighLevel agency training for owners and staff who manage client accounts, so not every question goes to one person.",
                  primary: false,
                },
                {
                  tag: "White label",
                  t: "Agencies onboarding staff or clients",
                  d: "Onboard new hires and train your existing team. Or have GHL Scale Up deliver white-label training to your agency's clients.",
                  primary: false,
                },
              ].map((c) => (
                <article
                  key={c.t}
                  className={`rv bg-white rounded-[14px] px-7 py-[26px] ${
                    c.primary
                      ? "border border-[#0E9BF0] shadow-[0_10px_30px_rgba(11,20,33,.10)]"
                      : "border border-[#E8EDF4]"
                  }`}
                >
                  <span className="text-[.72rem] font-bold tracking-[.1em] uppercase text-[#8A9BB0] block mb-[6px]">
                    {c.tag}
                  </span>
                  <h3 className="font-bold text-[1.18rem] leading-[1.18] tracking-[-.01em] mb-[.4em]">
                    {c.t}
                  </h3>
                  <p className="m-0 text-[#4A5568] text-[.96rem]">{c.d}</p>
                </article>
              ))}
            </div>

            <div className="rv mt-9 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7 bg-[#0B1421] text-white rounded-[14px] px-8 py-[30px]">
              <div>
                <Eyebrow dark>For agencies</Eyebrow>
                <h3 className="text-white text-[1.4rem] font-bold mb-2">
                  White-label GoHighLevel training for your clients
                </h3>
                <p className="text-[#C9D6E6] m-0 max-w-[62ch]">
                  GHL Scale Up provides white-label training for agencies that want to train
                  their own clients. You offer the training as part of your agency&apos;s
                  service, and our training partners deliver it, one-to-one or in a group,
                  remotely and in English.
                </p>
              </div>
              <a
                className="inline-flex items-center gap-2 font-bold text-base no-underline rounded-lg px-[26px] py-[14px] border-2 border-transparent bg-[#F8D000] text-[#0B1421] hover:bg-[#FFE44D] hover:-translate-y-[1px] transition-all whitespace-nowrap"
                href={BOOK_URL}
              >
                Ask About White-Label Training <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* ================= 4. WHAT YOU WILL LEARN ================= */}
        <section id="modules" className="py-[84px]">
          <div className="max-w-[1160px] mx-auto px-6">
            <div className="rv mb-[44px] max-w-[780px]">
              <Eyebrow>What you will learn</Eyebrow>
              <h2
                id="mod-h"
                className="text-[clamp(1.65rem,3.2vw,2.35rem)] font-bold leading-[1.18] tracking-[-.01em] mb-4"
              >
                What will you learn in GoHighLevel training?
              </h2>
              <p className="text-[1.14rem] text-[#4A5568] max-w-[62ch]">
                The course covers GoHighLevel from the basics to advanced features. Your
                learning roadmap is customised around the areas you need to understand and
                implement.
              </p>
            </div>

            <div className="rv mgroup mb-[34px]">
              <h3 className="text-[.82rem] tracking-[.12em] uppercase text-[#0A74B8] mb-[6px] font-bold">
                Foundations
              </h3>
              <p className="text-[#4A5568] text-[.95rem] mb-4">
                The platform and the everyday tools you work in.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { t: "Platform navigation" },
                  { t: "Agency account and sub-account management" },
                  {
                    t: "Contacts, conversations, CRM and opportunities",
                    href: "/services/crm-setup",
                  },
                  { t: "Pipelines and sales processes" },
                  { t: "Calendars and appointment management" },
                  { t: "Forms, websites and funnels" },
                  { t: "Email and SMS" },
                  { t: "Payments and integrations" },
                  { t: "Snapshots and account organisation" },
                ].map((m) => (
                  <div
                    key={m.t}
                    className="grid grid-cols-[26px_1fr] gap-3 items-start bg-[#F4F7FA] rounded-xl px-[18px] py-[14px]"
                  >
                    <span className="flex-none w-[22px] h-[22px] rounded-full bg-[#E3F4FE] grid place-items-center mt-[2px]">
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="w-[13px] h-[13px] stroke-[#0A74B8] fill-none stroke-[3] [stroke-linecap:round] [stroke-linejoin:round]"
                      >
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    </span>
                    <div>
                      <h4 className="m-0 text-[.98rem] font-semibold">{m.t}</h4>
                      {m.href && (
                        <a
                          href={m.href}
                          className="text-[.82rem] font-semibold inline-block mt-[2px] text-[#0A74B8]"
                        >
                          Related service →
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rv mgroup mb-[34px]">
              <h3 className="text-[.82rem] tracking-[.12em] uppercase text-[#0A74B8] mb-[6px] font-bold">
                Advanced
              </h3>
              <p className="text-[#4A5568] text-[.95rem] mb-4">
                For learners ready to automate, add AI or run GoHighLevel for clients.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  {
                    t: "SaaS Mode configuration and management",
                    href: "/services/gohighlevel-saas-mode",
                  },
                  { t: "White-label agency operations" },
                  {
                    t: "Advanced workflows and automation",
                    href: "/services/workflow-automation",
                  },
                  { t: "AI Studio" },
                  { t: "AI agents and conversational AI" },
                  { t: "Voice AI setup and implementation" },
                  { t: "A2P registration and compliance" },
                  { t: "Advanced integrations" },
                  { t: "Troubleshooting and workflow debugging" },
                  { t: "Account management and optimisation" },
                ].map((m) => (
                  <div
                    key={m.t}
                    className="grid grid-cols-[26px_1fr] gap-3 items-start bg-[#F4F7FA] rounded-xl px-[18px] py-[14px]"
                  >
                    <span className="flex-none w-[22px] h-[22px] rounded-full bg-[#E3F4FE] grid place-items-center mt-[2px]">
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="w-[13px] h-[13px] stroke-[#0A74B8] fill-none stroke-[3] [stroke-linecap:round] [stroke-linejoin:round]"
                      >
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    </span>
                    <div>
                      <h4 className="m-0 text-[.98rem] font-semibold">{m.t}</h4>
                      {m.href && (
                        <a
                          href={m.href}
                          className="text-[.82rem] font-semibold inline-block mt-[2px] text-[#0A74B8]"
                        >
                          Related service →
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rv mt-[26px] mb-0">
              <a
                className="inline-flex items-center gap-2 font-bold text-base no-underline rounded-lg px-[26px] py-[14px] border-2 border-transparent bg-[#0A74B8] text-white hover:bg-[#085f96] transition"
                href={BOOK_URL}
              >
                Tell Us What You Need to Learn <span aria-hidden="true">→</span>
              </a>
            </div>
            <p className="mt-[26px] text-[#4A5568] text-[.95rem] max-w-[70ch]">
              Nobody has to complete every module. The advanced areas are part of our
              training, not separate services to buy. We agree the scope with you during your
              consultation. Prefer us to build it for you? See{" "}
              <a className="text-[#0A74B8] hover:text-[#0B1421]" href="/services/crm-setup">
                GoHighLevel CRM setup
              </a>
              ,{" "}
              <a
                className="text-[#0A74B8] hover:text-[#0B1421]"
                href="/services/workflow-automation"
              >
                workflow automation
              </a>{" "}
              and{" "}
              <a
                className="text-[#0A74B8] hover:text-[#0B1421]"
                href="/services/gohighlevel-saas-mode"
              >
                GoHighLevel SaaS Mode
              </a>
              , or read our{" "}
              <a
                className="text-[#0A74B8] hover:text-[#0B1421]"
                href="/blog/gohighlevel-automation"
              >
                GoHighLevel automation guide
              </a>
              .
            </p>
          </div>
        </section>

        {/* ================= 5. PROCESS ================= */}
        <section id="process" className="py-[84px] bg-[#0B1421] text-white">
          <div className="max-w-[1160px] mx-auto px-6">
            <div className="rv mb-[44px] max-w-[780px]">
              <Eyebrow dark>How it works</Eyebrow>
              <h2
                id="proc-h"
                className="text-[clamp(1.65rem,3.2vw,2.35rem)] font-bold leading-[1.18] tracking-[-.01em] mb-4 text-white"
              >
                How does GoHighLevel training work?
              </h2>
              <p className="text-[1.14rem] text-[#C9D6E6] max-w-[62ch]">
                Six steps, from your first conversation to running GoHighLevel confidently on
                your own. Every plan is personalised, so no two engagements look the same.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-[30px] gap-y-[46px] mt-[10px]">
              {[
                {
                  n: "1",
                  t: "Understand your business and goals",
                  d: "We learn about you or your business and what you want to achieve with GoHighLevel.",
                },
                {
                  n: "2",
                  t: "Assess current knowledge",
                  d: "We find out what you already know, so sessions focus on what you still need.",
                },
                {
                  n: "3",
                  t: "Identify priority learning areas",
                  d: "Together we choose the features and systems you most need to learn and use.",
                },
                {
                  n: "4",
                  t: "Create a customised roadmap",
                  d: "You get a plan built around your goals, your level and your priorities.",
                },
                {
                  n: "5",
                  t: "Live, hands-on sessions",
                  d: "Live, remote sessions led by a GoHighLevel trainer from our training partners, scheduled with you, where you work through real tasks.",
                },
                {
                  n: "6",
                  t: "Recordings, SOPs and lifetime support",
                  d: "You receive session recordings and customised SOPs. After training, lifetime support and doubt-solving sessions are available.",
                },
              ].map((s) => (
                <div key={s.n} className="rv relative pr-[18px]">
                  <div className="w-14 h-14 rounded-full bg-[#0B1421] border-2 border-[#0E9BF0] grid place-items-center font-bold text-[1.1rem] mb-[18px] shadow-[0_0_0_6px_#0B1421]">
                    {s.n}
                  </div>
                  <h3 className="text-[1.08rem] text-white font-bold mb-2">{s.t}</h3>
                  <p className="text-[#C9D6E6] text-[.94rem] m-0">{s.d}</p>
                </div>
              ))}
            </div>
            <div className="rv mt-12 flex flex-wrap gap-5 items-center">
              <a
                className="inline-flex items-center gap-2 font-bold text-base no-underline rounded-lg px-[26px] py-[14px] border-2 border-transparent bg-[#F8D000] text-[#0B1421] hover:bg-[#FFE44D] hover:-translate-y-[1px] transition-all"
                href={BOOK_URL}
              >
                Book a Training Consultation <span aria-hidden="true">→</span>
              </a>
              <p className="m-0 text-[#C9D6E6]">
                Tell us about your goals and we will suggest a plan.
              </p>
            </div>
          </div>
        </section>

        {/* ================= 6. SCHEDULING ================= */}
        <section id="scheduling" className="py-[84px] bg-[#F4F7FA]">
          <div className="max-w-[1160px] mx-auto px-6 grid lg:grid-cols-[1fr_1.1fr] gap-14 items-start">
            <div className="rv">
              <Eyebrow>Scheduling</Eyebrow>
              <h3
                id="fmt-h"
                className="text-[clamp(1.65rem,3.2vw,2.35rem)] font-bold leading-[1.18] tracking-[-.01em] mb-4"
              >
                Live sessions scheduled around you
              </h3>
              <p className="text-[1.14rem] text-[#4A5568] max-w-[62ch]">
                We work with your time zone and availability to agree on suitable live
                training sessions. Since our training is personalised, sessions are scheduled
                through mutual discussion rather than a fixed classroom timetable. Complete
                training can take up to 10 weeks depending on your scope, generally with 2 to
                3 live sessions a week. The length is set by what you need, so not every
                engagement takes 10 weeks.
              </p>
            </div>
            <dl className="rv grid border-t border-[#E8EDF4] m-0">
              {[
                [
                  "One-to-one or group",
                  "Both formats are available. Sessions are delivered remotely, in English, and customised to your requirements.",
                ],
                [
                  "Trained by experienced partners",
                  "Training is delivered through GHL Scale Up's training partners, who have long-term experience in GoHighLevel services.",
                ],
                [
                  "Built around you",
                  "Sessions follow your roadmap, your goals and your existing knowledge, not a set public class.",
                ],
                [
                  "Your time zone",
                  "We agree session times with you, based on your time zone and our trainers' availability.",
                ],
                [
                  "If someone is unavailable",
                  "If a team member cannot attend, we can discuss adjusting or rescheduling the session based on mutual availability.",
                ],
                [
                  "Recordings for reference",
                  "You also receive session recordings, to look back on or in case someone misses a session.",
                ],
                [
                  "Your own account",
                  "Sessions are taught on your own GoHighLevel account, so what you learn applies straight away.",
                ],
              ].map(([dt, dd]) => (
                <div
                  key={dt}
                  className="grid md:grid-cols-[240px_1fr] gap-6 px-0 py-[18px] border-b border-[#E8EDF4]"
                >
                  <dt className="font-semibold">{dt}</dt>
                  <dd className="m-0 text-[#4A5568]">{dd}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ================= 7. AFTER TRAINING ================= */}
        <section id="after" className="py-[84px]">
          <div className="max-w-[1160px] mx-auto px-6">
            <div className="rv mb-[44px] max-w-[780px]">
              <Eyebrow>Included with every engagement</Eyebrow>
              <h3
                id="aft-h"
                className="text-[clamp(1.65rem,3.2vw,2.35rem)] font-bold leading-[1.18] tracking-[-.01em] mb-4"
              >
                What happens after the training?
              </h3>
              <p className="text-[1.14rem] text-[#4A5568] max-w-[62ch]">
                Training only helps if you keep using what you learn. Three things are
                included so that the knowledge stays with you.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                {
                  t: "Session recordings",
                  d: "You receive recordings of your sessions to refer back to later, or in case you miss one.",
                  sm: "Because training is personalised, we generally prefer to adjust or reschedule a session with you rather than use a recording as a replacement for a session.",
                  icon: {
                    path: "M8 21h8M12 17v4",
                    rect: [3, 5, 18, 12] as [number, number, number, number],
                  },
                },
                {
                  t: "Customised SOPs",
                  d: "Practical documentation tailored to your training requirements and workflows, so you can refer back to the processes you learned.",
                  sm: "Written around how your business actually uses GoHighLevel, not generic guides.",
                  icon: { path: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6" },
                },
                {
                  t: "Lifetime support and doubt-solving sessions",
                  d: "Lifetime support is provided after training, and doubt-solving sessions are available, so questions that come up when you apply what you learned do not go unanswered.",
                  sm: "This is support after the programme. It does not mean unlimited scheduled training sessions.",
                  icon: {
                    path: "M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15.5 14.5c3 .2 5.5 2.3 5.5 5.5",
                  },
                },
              ].map((c) => (
                <article
                  key={c.t}
                  className="rv bg-[#F4F7FA] rounded-[14px] p-7 border-t-4 border-[#0E9BF0]"
                >
                  <div className="mb-4">
                    <Icon {...c.icon} />
                  </div>
                  <h3 className="text-[1.2rem] font-bold mb-2">{c.t}</h3>
                  <p className="text-[#4A5568] text-[.96rem]">{c.d}</p>
                  <p className="text-[.86rem] text-[#8A9BB0] m-0">{c.sm}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 8. MAJOR MARKETING STORY ================= */}
        <section id="major-marketing" className="py-[84px] bg-[#F4F7FA]">
          <div className="max-w-[1160px] mx-auto px-6">
            <div className="rv mb-[44px] max-w-[780px]">
              <Eyebrow>Case study</Eyebrow>
              <h2
                id="story-h"
                className="text-[clamp(1.65rem,3.2vw,2.35rem)] font-bold leading-[1.18] tracking-[-.01em] mb-4"
              >
                How Major Marketing&apos;s Team Trained on GoHighLevel
              </h2>
              <p className="text-[1.14rem] text-[#4A5568] max-w-[62ch]">
                Not every team starts with GoHighLevel experience. Some know what they want
                to build and need the right guidance to get there. Major Marketing came to
                GHL Scale Up from Canada looking for GoHighLevel agency training: they wanted
                to learn the platform, build their own white-label agency and serve their
                clients with confidence.
              </p>
            </div>

            <div className="relative mt-[10px]">
              {[
                {
                  n: "1",
                  h: "The beginning: a team that wanted practical training",
                  p: "Muhammad Shahid wrote to Aryan after reading our articles. He was not from a technical background and had spent a month learning from YouTube and other online resources. He and his team wanted hands-on training and a clear roadmap, not more introductory videos.",
                  chips: [
                    "Agency and CRM setup",
                    "Sub-accounts",
                    "Workflows and automations",
                    "AI agents (voice and chat)",
                    "A2P registration",
                    "Snapshots",
                    "Payments",
                    "Integrations",
                    "AI search optimisation",
                  ],
                  img: STORY_IMAGES[0],
                },
                {
                  n: "2",
                  h: "What they wanted to achieve",
                  p: "Their follow-up showed the plan behind the learning. They wanted to offer smart websites, call-back and text automation, online booking, AI voice bots, chatbots, payment integrations and social media integration. They asked for a realistic timeline, a structured curriculum and two live sessions a week, and asked about pricing and whether our team could help with client projects while they learned.",
                  chips: [],
                  img: STORY_IMAGES[1],
                },
                {
                  n: "3",
                  h: "What the experience meant to them",
                  p: "We began guiding the team through the platform, helping them learn by working through practical requirements and their agency goals. Major Marketing later shared their experience in a Google review. They said they started completely new to the platform, were guided from scratch, gained considerable knowledge, and value the ongoing support and accessibility of the team.",
                  chips: [],
                  img: STORY_IMAGES[2],
                },
              ].map((c, i) => (
                <article
                  key={c.n}
                  className={`rv relative pl-0 md:pl-16 ${i < 2 ? "mb-16" : "mb-6"}`}
                >
                  {i < 2 && (
                    <span
                      aria-hidden="true"
                      className="hidden md:block absolute left-[21px] top-[46px] bottom-[-64px] w-[2px]"
                      style={{
                        background: "linear-gradient(#0E9BF0, #E8EDF4)",
                      }}
                    />
                  )}
                  <div className="hidden md:grid absolute left-0 top-0 w-11 h-11 rounded-full bg-[#0B1421] text-white font-bold place-items-center shadow-[0_0_0_6px_#F4F7FA]">
                    {c.n}
                  </div>
                  <div className="grid md:grid-cols-[.9fr_1.1fr] gap-x-10 gap-y-3 mb-[22px] items-start">
                    <h3 className="text-[1.4rem] font-bold m-0 flex items-center gap-2">
                      <span className="md:hidden inline-grid place-items-center w-[30px] h-[30px] rounded-full bg-[#0B1421] text-white text-[.85rem]">
                        {c.n}
                      </span>
                      {c.h}
                    </h3>
                    <div>
                      <p className="m-0 text-[#4A5568]">{c.p}</p>
                      {c.chips.length > 0 && (
                        <div
                          className="flex flex-wrap gap-2 mt-[14px]"
                          aria-label="Topics they wanted to learn"
                        >
                          {c.chips.map((ch) => (
                            <span
                              key={ch}
                              className="text-[.78rem] font-medium bg-white border border-[#E8EDF4] rounded-full px-3 py-1 text-[#1C2E4A]"
                            >
                              {ch}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <figure className="m-0">
                    <div className="md:overflow-visible overflow-x-auto rounded-xl">
                      <button
                        type="button"
                        className="block w-full p-0 border-0 bg-transparent cursor-zoom-in text-left"
                        onClick={() => openLightbox(c.img.id, c.img.cap)}
                        aria-label={`Open image full size: ${c.img.alt}`}
                      >
                        <span
                          className={`block relative rounded-xl overflow-hidden shadow-[0_10px_30px_rgba(11,20,33,.10)] border border-[#E8EDF4] bg-white ${
                            i === 2 ? "max-w-[760px]" : ""
                          } min-w-[700px] md:min-w-0`}
                        >
                          <Image
                            src={c.img.src}
                            alt={c.img.alt}
                            width={1000}
                            height={800}
                            className="w-full h-auto"
                          />
                          <span className="whitespace-nowrap absolute right-3 bottom-3 bg-[rgba(11,20,33,.88)] text-white text-[.74rem] font-semibold px-3 py-[6px] rounded-full flex gap-[6px] items-center">
                            <svg
                              viewBox="0 0 24 24"
                              className="w-[14px] h-[14px] fill-none stroke-current stroke-2"
                              aria-hidden="true"
                            >
                              <circle cx="11" cy="11" r="7" />
                              <path d="M21 21l-4.3-4.3M11 8v6M8 11h6" />
                            </svg>
                            View full size
                          </span>
                        </span>
                      </button>
                    </div>
                    <figcaption className="mt-3 text-[.9rem] text-[#4A5568] flex gap-[10px] items-baseline">
                      <span className="flex-none w-[18px] h-[2px] bg-[#F8D000] -translate-y-1" />
                      {c.img.cap}
                    </figcaption>
                  </figure>
                </article>
              ))}

              <div className="rv mt-12 bg-[#0B1421] text-white rounded-[14px] px-[38px] py-[34px] flex flex-col md:flex-row gap-6 items-center justify-between flex-wrap">
                <p className="m-0 text-[1.15rem] font-semibold max-w-[38ch]">
                  Want to build your GoHighLevel skills with practical guidance?
                </p>
                <a
                  className="inline-flex items-center gap-2 font-bold text-base no-underline rounded-lg px-[26px] py-[14px] border-2 border-transparent bg-[#F8D000] text-[#0B1421] hover:bg-[#FFE44D] hover:-translate-y-[1px] transition-all whitespace-nowrap"
                  href={BOOK_URL}
                >
                  Book a Training Consultation <span aria-hidden="true">→</span>
                </a>
              </div>
              <p className="text-[.8rem] text-[#8A9BB0] mt-[18px]">
                Personal contact details have been removed from these screenshots.
              </p>
            </div>
          </div>
        </section>

        {/* ================= 8b. ACTUAL TRAINING SESSIONS (VIDEOS) ================= */}
        <section id="videos" className="py-[84px] bg-white">
          <div className="max-w-[1160px] mx-auto px-6">
            <div className="rv mb-[44px] max-w-[780px]">
              <Eyebrow>Real training evidence</Eyebrow>
              <h2 className="text-[clamp(1.65rem,3.2vw,2.35rem)] font-bold leading-[1.18] tracking-[-.01em] mb-4">
                Watch the actual training sessions
              </h2>
              <p className="text-[1.14rem] text-[#4A5568] max-w-[62ch]">
                These are recordings from the Major Marketing training, published with the
                client&apos;s permission.
              </p>
            </div>

            <div
              className="grid gap-5"
              style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}
            >
              {[
                // ⚠️ REPLACE WITH YOUR REAL YOUTUBE VIDEO IDs
                // (the 11-character code after `v=` in the YouTube URL)
                {
                  id: "REPLACE_WITH_VIDEO_ID_1",
                  title: "Major Marketing GoHighLevel training session — part 1",
                },
                {
                  id: "REPLACE_WITH_VIDEO_ID_2",
                  title: "Major Marketing GoHighLevel training session — part 2",
                },
                {
                  id: "REPLACE_WITH_VIDEO_ID_3",
                  title: "Major Marketing GoHighLevel training session — part 3",
                },
              ].map((v, i) => (
                <div
                  key={i}
                  className="bg-white border border-[#E8EDF4] rounded-2xl p-[14px] shadow-[0_6px_18px_rgba(11,20,33,.06)]"
                >
                  <div className="relative aspect-video rounded-[10px] overflow-hidden bg-[#F4F7FA]">
                    <iframe
                      className="absolute inset-0 w-full h-full border-0"
                      src={`https://www.youtube-nocookie.com/embed/${v.id}?rel=0`}
                      title={v.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 text-center">
              <a
                className="inline-flex items-center gap-2 font-bold text-base no-underline rounded-lg px-[26px] py-[14px] border-2 border-transparent bg-[#0A74B8] text-white hover:bg-[#085f96] transition"
                href="/case-studies/gohighlevel-team-training"
              >
                Read the Full Training Case Study <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* ================= 9. COST / PRICING ================= */}
        <section id="cost" className="py-[84px] bg-[#F4F7FA]">
          <div className="max-w-[1160px] mx-auto px-6">
            <div className="rv mb-[44px] max-w-[780px]">
              <Eyebrow>Pricing</Eyebrow>
              <h2 className="text-[clamp(1.65rem,3.2vw,2.35rem)] font-bold leading-[1.18] tracking-[-.01em] mb-4">
                GoHighLevel training cost
              </h2>
              <p className="text-[1.14rem] text-[#4A5568] max-w-[62ch]">
                Training is typically $15 to $20 USD per hour. The final quote depends on your
                training requirements, the areas you want to cover and the level of guidance
                you need.
              </p>
            </div>
            <div className="flex flex-wrap gap-[10px] mt-[18px] mb-[26px]">
              {[
                "Your training requirements",
                "Areas you want to cover",
                "Level of guidance needed",
                "Complexity and scope",
              ].map((f) => (
                <span
                  key={f}
                  className="bg-white border border-[#E8EDF4] rounded-[10px] px-4 py-[9px] font-medium text-[.95rem]"
                >
                  {f}
                </span>
              ))}
            </div>
            <div className="rv grid lg:grid-cols-[1.2fr_.8fr] gap-[30px] items-center bg-white rounded-[14px] px-[38px] py-[34px] border border-[#E8EDF4]">
              <div>
                <p className="text-[#4A5568] mb-3">
                  We discuss the requirements first and recommend a suitable engagement model
                  during consultation.
                </p>
                <p className="text-[#4A5568] m-0">
                  Complete training can take up to 10 weeks depending on your scope, generally
                  with 2 to 3 live sessions a week.
                </p>
              </div>
              <div className="bg-[#0B1421] text-white rounded-[14px] p-[30px] text-center">
                <p className="text-[#C9D6E6] text-[.95rem] mb-1">Typical rate</p>
                <div className="text-[2.7rem] font-bold leading-[1.1] my-[2px]">
                  $15–$20
                </div>
                <p className="text-[#C9D6E6] text-[.95rem]">USD per hour</p>
                <p className="text-[.82rem] text-[#C9D6E6] mt-4 mb-5">
                  Final rate and engagement structure vary with scope and complexity. Quote
                  shared after consultation.
                </p>
                <a
                  className="inline-flex items-center justify-center w-full gap-2 font-bold text-base no-underline rounded-lg px-[26px] py-[14px] border-2 border-transparent bg-[#F8D000] text-[#0B1421] hover:bg-[#FFE44D] transition"
                  href={BOOK_URL}
                >
                  Book a Training Consultation →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 10. COMPARE ================= */}
        <section id="compare" className="py-[84px]">
          <div className="max-w-[1160px] mx-auto px-6">
            <div className="rv mb-[44px] max-w-[780px]">
              <Eyebrow>Choosing the right service</Eyebrow>
              <h2 className="text-[clamp(1.65rem,3.2vw,2.35rem)] font-bold leading-[1.18] tracking-[-.01em] mb-4">
                GoHighLevel training vs setup vs consulting
              </h2>
              <p className="text-[1.14rem] text-[#4A5568] max-w-[62ch]">
                They sound similar, but they solve different problems. This page is about
                training.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
              <article className="bg-white border border-[#E8EDF4] rounded-[14px] p-7 flex flex-col">
                <h3 className="font-bold text-[1.18rem] mb-[.3em]">Setup</h3>
                <p className="text-[#4A5568] text-[.95rem]">
                  We configure your GoHighLevel account and systems for you: the CRM,
                  pipelines, fields and automation your business needs.
                </p>
                <a
                  className="mt-auto font-semibold text-[.92rem] text-[#0A74B8]"
                  href="/services/crm-setup"
                >
                  GoHighLevel CRM setup →
                </a>
              </article>
              <article className="bg-[#0B1421] text-white border border-[#0B1421] rounded-[14px] p-7 flex flex-col lg:-translate-y-2 shadow-[0_10px_30px_rgba(11,20,33,.10)]">
                <span className="self-start text-[.7rem] font-bold tracking-[.08em] uppercase bg-[#F8D000] text-[#0B1421] px-[10px] py-[3px] rounded-full mb-3">
                  This page
                </span>
                <h3 className="font-bold text-[1.18rem] mb-[.3em]">Training</h3>
                <p className="text-[#C9D6E6] text-[.95rem]">
                  We teach you how to use GoHighLevel, on your own account, through live,
                  personalised sessions, so you can run it yourself.
                </p>
                <a
                  className="mt-auto font-semibold text-[.92rem] text-[#0E9BF0]"
                  href="#major-marketing"
                >
                  See a real training story →
                </a>
              </article>
              <article className="bg-white border border-[#E8EDF4] rounded-[14px] p-7 flex flex-col">
                <h3 className="font-bold text-[1.18rem] mb-[.3em]">Consulting</h3>
                <p className="text-[#4A5568] text-[.95rem]">
                  We help you decide what to build and how to approach it: strategy,
                  structure and implementation choices.
                </p>
                <a
                  className="mt-auto font-semibold text-[.92rem] text-[#0A74B8]"
                  href="#book"
                >
                  Talk to a GoHighLevel expert →
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* ================= 11. WHY ================= */}
        <section id="why" className="py-[84px] bg-[#F4F7FA]">
          <div className="max-w-[1160px] mx-auto px-6 grid lg:grid-cols-2 gap-14 items-start">
            <div className="rv">
              <Eyebrow>Why GHL Scale Up</Eyebrow>
              <h2 className="text-[clamp(1.65rem,3.2vw,2.35rem)] font-bold leading-[1.18] tracking-[-.01em] mb-8">
                Why choose GHL Scale Up?
              </h2>
              <ul className="list-none m-0 p-0 grid gap-4">
                {[
                  {
                    t: "A complete course, customised to you",
                    d: "Your roadmap is built around your goals, your current knowledge and your priorities.",
                  },
                  {
                    t: "Live, hands-on sessions on your own account",
                    d: "You practise on the setup you will really use.",
                  },
                  {
                    t: "An implementation team that also trains",
                    d: "GHL Scale Up builds and manages GoHighLevel systems, so training draws on real project work.",
                  },
                  {
                    t: "Experience with complete beginners",
                    d: "We have guided a team from the very beginning, as the Major Marketing story shows.",
                  },
                  {
                    t: "Recordings, customised SOPs and lifetime support",
                    d: "Included, so the knowledge stays with you.",
                  },
                  {
                    t: "Transparent pricing",
                    d: "A typical hourly range of $15 to $20 USD, shown up front.",
                  },
                ].map((x) => (
                  <li key={x.t} className="flex gap-[14px]">
                    <svg
                      className="w-5 h-5 text-[#25C97D] mt-1 flex-none"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="2.5"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <div>
                      <b className="block">{x.t}</b>
                      <span className="text-[#4A5568] text-[.95rem]">{x.d}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rv bg-[#0B1421] text-white rounded-[14px] p-[30px]">
              <div className="text-[#F8D000] tracking-[3px] text-[1.1rem] mb-2">
                ★★★★★
              </div>
              <h3 className="text-white text-[1.18rem] font-bold mb-3">
                A five-star Google review from Major Marketing
              </h3>
              <p className="text-[#C9D6E6]">
                They came to us completely new to GoHighLevel and wanted to learn it from
                scratch. Read the screenshots and their review in the story above.
              </p>
              <div className="mt-4">
                <a
                  className="text-[#0E9BF0] font-semibold block"
                  href="#major-marketing"
                >
                  Back to the Major Marketing story →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 12. FAQ ================= */}
        <section id="faq" className="py-[84px] bg-white">
          <div className="max-w-[860px] mx-auto px-6">
            <div className="rv mb-[44px]">
              <Eyebrow>Questions</Eyebrow>
              <h2 className="text-[clamp(1.65rem,3.2vw,2.35rem)] font-bold leading-[1.18] tracking-[-.01em] mb-4">
                GoHighLevel training: common questions
              </h2>
            </div>
            <div className="grid gap-3">
              {FAQS.map((f, i) => (
                <details
                  key={i}
                  className="group bg-white border border-[#E8EDF4] open:border-[#0E9BF0] rounded-xl"
                  open={i === 0}
                >
                  <summary className="list-none cursor-pointer px-[22px] py-[18px] font-semibold flex gap-4 justify-between items-center [&::-webkit-details-marker]:hidden">
                    <span className="flex-1">{f.q}</span>
                    <span className="text-[1.5rem] text-[#0A74B8] font-medium leading-none group-open:hidden">
                      +
                    </span>
                    <span className="text-[1.5rem] text-[#0A74B8] font-medium leading-none hidden group-open:inline">
                      −
                    </span>
                  </summary>
                  <div className="px-[22px] pb-5 text-[#4A5568]">
                    <p className="m-0 mb-[.6em]">{f.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 13. FINAL / BOOK ================= */}
        <section
          id="book"
          className="py-[84px] text-white"
          style={{ background: "linear-gradient(160deg, #0B1421 0%, #1C2E4A 100%)" }}
        >
          <div className="max-w-[1160px] mx-auto px-6 grid lg:grid-cols-[.9fr_1.1fr] gap-14 items-start">
            <div className="rv">
              <Eyebrow dark>Get started</Eyebrow>
              <h2 className="text-white text-[clamp(1.65rem,3.2vw,2.35rem)] font-bold leading-[1.18] tracking-[-.01em] mb-4">
                Ready to Help Your Team Get More Out of GoHighLevel?
              </h2>
              <p className="text-[#C9D6E6] mb-3">
                Tell us about your goals and how much GoHighLevel experience you have. We
                will suggest a training plan that fits.
              </p>
              <p className="text-[#C9D6E6] mb-6">
                This enquiry is for live, practical training, not a self-paced course.
              </p>
              <a
                className="inline-flex items-center gap-2 font-bold text-base no-underline rounded-lg px-[26px] py-[14px] border-2 border-transparent bg-[#F8D000] text-[#0B1421] hover:bg-[#FFE44D] hover:-translate-y-[1px] transition-all"
                href={BOOK_URL}
              >
                Book a Training Consultation <span aria-hidden="true">→</span>
              </a>
              <p className="mt-[22px] text-[#C9D6E6] text-[.95rem]">
                Prefer to talk first? Tell us about your goals and we&apos;ll suggest a plan.
              </p>
            </div>

            <form
              className="bg-white text-[#1C2E4A] rounded-[14px] p-[30px] shadow-[0_30px_60px_rgba(0,0,0,.3)] w-full"
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const msg = form.querySelector<HTMLDivElement>(".formmsg");
                if (msg) msg.style.display = "block";
              }}
            >
              <h3 className="font-bold text-[1.18rem] mb-[.2em]">Training enquiry</h3>
              <p className="text-[#4A5568] text-[.9rem] mb-[18px]">
                A few details help us understand your goals. It takes about a minute.
              </p>

              <div className="grid sm:grid-cols-2 gap-[14px]">
                <div className="flex flex-col gap-[5px]">
                  <label className="font-semibold text-[.84rem]" htmlFor="tr-name">
                    Name <span className="text-[#B3261E]">*</span>
                  </label>
                  <input
                    id="tr-name"
                    type="text"
                    required
                    className="text-[.95rem] px-3 py-[11px] border-[1.5px] border-[#C9D3E0] rounded-[9px] bg-white text-[#1C2E4A] focus:outline-none focus:border-[#0E9BF0] focus:ring-[3px] focus:ring-[rgba(14,155,240,.35)]"
                  />
                </div>
                <div className="flex flex-col gap-[5px]">
                  <label className="font-semibold text-[.84rem]" htmlFor="tr-email">
                    Email <span className="text-[#B3261E]">*</span>
                  </label>
                  <input
                    id="tr-email"
                    type="email"
                    required
                    className="text-[.95rem] px-3 py-[11px] border-[1.5px] border-[#C9D3E0] rounded-[9px] bg-white text-[#1C2E4A] focus:outline-none focus:border-[#0E9BF0] focus:ring-[3px] focus:ring-[rgba(14,155,240,.35)]"
                  />
                </div>
                <div className="flex flex-col gap-[5px]">
                  <label className="font-semibold text-[.84rem]" htmlFor="tr-company">
                    Company name
                  </label>
                  <input
                    id="tr-company"
                    type="text"
                    className="text-[.95rem] px-3 py-[11px] border-[1.5px] border-[#C9D3E0] rounded-[9px] bg-white text-[#1C2E4A] focus:outline-none focus:border-[#0E9BF0] focus:ring-[3px] focus:ring-[rgba(14,155,240,.35)]"
                  />
                </div>
                <div className="flex flex-col gap-[5px]">
                  <label className="font-semibold text-[.84rem]" htmlFor="tr-learners">
                    Number of learners
                  </label>
                  <select
                    id="tr-learners"
                    className="text-[.95rem] px-3 py-[11px] border-[1.5px] border-[#C9D3E0] rounded-[9px] bg-white text-[#1C2E4A] focus:outline-none focus:border-[#0E9BF0] focus:ring-[3px] focus:ring-[rgba(14,155,240,.35)]"
                  >
                    <option>Select</option>
                    <option>1</option>
                    <option>2-5</option>
                    <option>6-15</option>
                    <option>16+</option>
                  </select>
                </div>
              </div>

              <fieldset className="border-0 p-0 mt-4">
                <legend className="font-semibold text-[.84rem] mb-2">
                  Who needs training?
                </legend>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {[
                    "Owner or manager",
                    "Sales",
                    "Marketing",
                    "Operations or admin",
                    "Support or client-facing",
                  ].map((r) => (
                    <label
                      key={r}
                      className="font-medium flex gap-[7px] items-center text-[.9rem]"
                    >
                      <input type="checkbox" className="accent-[#0E9BF0]" /> {r}
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="border-0 p-0 mt-4">
                <legend className="font-semibold text-[.84rem] mb-2">
                  Do you already use GoHighLevel?
                </legend>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {["Yes", "Setting up now", "Not yet"].map((o) => (
                    <label
                      key={o}
                      className="font-medium flex gap-[7px] items-center text-[.9rem]"
                    >
                      <input type="radio" name="ghl_status" className="accent-[#0E9BF0]" />{" "}
                      {o}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="flex flex-col gap-[5px] mt-4">
                <label className="font-semibold text-[.84rem]" htmlFor="tr-tz">
                  Your time zone
                </label>
                <input
                  id="tr-tz"
                  type="text"
                  placeholder="For example: Eastern Time, GMT+5:30"
                  className="text-[.95rem] px-3 py-[11px] border-[1.5px] border-[#C9D3E0] rounded-[9px] bg-white text-[#1C2E4A] focus:outline-none focus:border-[#0E9BF0] focus:ring-[3px] focus:ring-[rgba(14,155,240,.35)]"
                />
              </div>

              <div className="flex flex-col gap-[5px] mt-4">
                <label className="font-semibold text-[.84rem]" htmlFor="tr-goals">
                  What would you like to learn?
                </label>
                <textarea
                  id="tr-goals"
                  placeholder="A few lines about your goals and where you are starting from"
                  className="text-[.95rem] px-3 py-[11px] border-[1.5px] border-[#C9D3E0] rounded-[9px] bg-white text-[#1C2E4A] min-h-[96px] resize-y focus:outline-none focus:border-[#0E9BF0] focus:ring-[3px] focus:ring-[rgba(14,155,240,.35)]"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 font-bold text-base no-underline rounded-lg px-[26px] py-[14px] border-2 border-transparent bg-[#0A74B8] text-white hover:bg-[#085f96] transition mt-[6px]"
              >
                Send my training enquiry
              </button>
              <div
                className="formmsg mt-3 text-[.9rem] px-[14px] py-3 rounded-[9px] bg-[#E7F8F0] text-[#0B5C37]"
                style={{ display: "none" }}
              >
                Thanks — we&apos;ll be in touch shortly.
              </div>
              <p className="mt-[22px] text-[#4A5568] text-[.95rem]">
                Or book a call directly:{" "}
                <a className="text-[#0A74B8] font-semibold" href={BOOK_URL}>
                  Book a Training Consultation →
                </a>
              </p>
            </form>
          </div>
        </section>
      </main>

      {/* ================= LIGHTBOX ================= */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-[rgba(10,18,32,.92)] z-[300] flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
        >
          <div className="flex justify-between items-center gap-4 px-5 py-[14px] text-white text-[.9rem]">
            <span>{lightbox.cap}</span>
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="font-semibold bg-white text-[#0B1421] border-0 rounded-[8px] px-4 py-2 cursor-pointer"
            >
              Close
            </button>
          </div>
          <div className="flex-1 overflow-auto px-5 pb-[30px] flex justify-center items-start">
            <Image
              src={
                STORY_IMAGES.find((s) => s.id === lightbox.id)?.src ??
                STORY_IMAGES[0].src
              }
              alt=""
              width={1600}
              height={1280}
              className="max-w-none h-auto rounded-[8px] bg-white"
            />
          </div>
        </div>
      )}
    </>
  );
}