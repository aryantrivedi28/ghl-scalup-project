"use client";

import { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ *
 * IMAGE MANIFEST
 * Edit these paths to match /public/case-study/kajabi.
 * Every <img> in the page goes through this object, so this is the
 * only place you need to rename files.
 * ------------------------------------------------------------------ */
const IMG = {
      products: "/case-study/kajabi/products-library.png",
      silverOutline: "/case-study/kajabi/silver-course-outline.png",
      wfQuizWebinar: "/case-study/kajabi/workflows-w01-w03.png",
      wfLead: "/case-study/kajabi/workflows-w05-w09.png",
      wfRoadshowGold: "/case-study/kajabi/workflows-w10-w12.png",
      wfMembership: "/case-study/kajabi/workflows-w13-w16.png",
      wfAssessment: "/case-study/kajabi/workflows-w18-w22.png",
      emailTemplates: "/case-study/kajabi/email-templates-library.png",
      websitesList: "/case-study/kajabi/websites-list.png",
      pageList: "/case-study/kajabi/page-list.png",
      homeHero: "/case-study/kajabi/home-hero.png",
      homeQuiz: "/case-study/kajabi/home-quiz-cta.png",
      homeMedia: "/case-study/kajabi/home-media.png",
      contactPage: "/case-study/kajabi/contact-page.png",
};

type Shot = {
      src: string;
      alt: string;
      caption: string;
      width: number;
      height: number;
      maxWidth?: number;
};

function ShotFigure({ shot }: { shot: Shot }) {
      return (
            <figure
                  className="my-[26px] min-w-0 [&:not(:first-child)]:mt-0"
                  style={shot.maxWidth ? { maxWidth: shot.maxWidth } : undefined}
            >
                  <button
                        type="button"
                        className="zoom block w-full cursor-zoom-in overflow-hidden rounded-xl border border-[#e2e8f0] bg-white p-0 shadow-[0_18px_40px_-28px_rgba(11,20,33,0.5)]"
                        aria-label={`Enlarge: ${shot.alt}`}
                  >
                        <img
                              src={shot.src}
                              alt={shot.alt}
                              width={shot.width}
                              height={shot.height}
                              loading="lazy"
                              className="block h-auto w-full max-w-full"
                        />
                  </button>
                  <figcaption className="mt-2.5 text-[13.5px] text-[#4a5568]">
                        {shot.caption}
                  </figcaption>
            </figure>
      );
}

function Gallery({ tabs, shots }: { tabs: string[]; shots: Shot[] }) {
      const [active, setActive] = useState(0);

      return (
            <div className="gal my-7">
                  <div
                        className="gt mb-3.5 flex flex-wrap gap-2"
                        role="group"
                        aria-label="Screenshot gallery"
                  >
                        {tabs.map((t, i) => (
                              <button
                                    key={t}
                                    type="button"
                                    aria-pressed={i === active}
                                    onClick={() => setActive(i)}
                                    className={`cursor-pointer rounded-full border px-4 py-2 font-['Poppins',ui-sans-serif,system-ui,sans-serif] text-[13.5px] font-semibold transition-colors ${i === active
                                          ? "border-[#0b1421] bg-[#0b1421] text-white"
                                          : "border-[#e2e8f0] bg-white text-[#4a5568] hover:border-[#0b1421]"
                                          }`}
                              >
                                    {t}
                              </button>
                        ))}
                  </div>

                  {/* Render ONLY the active image — no vertical stacking */}
                  <ShotFigure key={shots[active].src} shot={shots[active]} />
            </div>
      );
}

/* ------------------------------------------------------------------ *
 * PAGE
 * ------------------------------------------------------------------ */
export default function CaseStudyContent() {
      const rootRef = useRef<HTMLDivElement>(null);
      const dialogRef = useRef<HTMLDialogElement>(null);
      const dialogImgRef = useRef<HTMLImageElement>(null);

      useEffect(() => {
            const root = rootRef.current;
            const dialog = dialogRef.current;
            const dialogImg = dialogImgRef.current;
            if (!root || !dialog || !dialogImg) return;

            /* ---------- lightbox ---------- */
            const onZoomClick = (b: HTMLButtonElement) => {
                  const s = b.querySelector("img");
                  if (!s) return;
                  dialogImg.src = s.getAttribute("src") || "";
                  dialogImg.alt = s.getAttribute("alt") || "";
                  if (typeof dialog.showModal === "function") dialog.showModal();
            };
            const onDialogClick = (e: MouseEvent) => {
                  const t = e.target as HTMLElement;
                  if (t === dialog || t.tagName === "BUTTON") dialog.close();
            };

            /* ---------- TOC sticky fallback (in case an ancestor has overflow:hidden) ---------- */
const toc = root.querySelector<HTMLElement>(".toc");
let tocTop = 0;
let tocH = 0;
let tocFixed = false;
if (toc) {
  const rect = toc.getBoundingClientRect();
  tocTop = rect.top + window.scrollY;
  tocH = rect.height;
}
const applyStickyFallback = () => {
  if (!toc) return;
  if (window.scrollY > tocTop && !tocFixed) {
    tocFixed = true;
    toc.style.position = "fixed";
    toc.style.top = "0";
    toc.style.left = "0";
    toc.style.right = "0";
    toc.style.width = "100%";
    toc.style.zIndex = "30";
    // prevent layout jump by adding spacer
    const spacer = document.createElement("div");
    spacer.id = "__toc_spacer__";
    spacer.style.height = `${tocH}px`;
    toc.parentElement?.insertBefore(spacer, toc);
  } else if (window.scrollY <= tocTop && tocFixed) {
    tocFixed = false;
    toc.style.position = "";
    toc.style.top = "";
    toc.style.left = "";
    toc.style.right = "";
    toc.style.width = "";
    toc.style.zIndex = "";
    document.getElementById("__toc_spacer__")?.remove();
  }
};

/* hook it into the existing scroll listener */
const onScrollWithToc = () => {
  applyStickyFallback();
  if (!tick) {
    tick = true;
    requestAnimationFrame(mark);
  }
};
window.removeEventListener("scroll", onScrollWithToc);
document.getElementById("__toc_spacer__")?.remove();
window.addEventListener("scroll", onScrollWithToc, { passive: true });
applyStickyFallback();
            const zoomButtons = Array.from(
                  root.querySelectorAll<HTMLButtonElement>(".zoom")
            );
            const zoomHandlers = zoomButtons.map((b) => () => onZoomClick(b));
            zoomButtons.forEach((b, i) => b.addEventListener("click", zoomHandlers[i]));
            dialog.addEventListener("click", onDialogClick);

            /* ---------- gallery filter ---------- */

            /* ---------- TOC scroll-spy ---------- */
            const links = Array.from(
                  root.querySelectorAll<HTMLAnchorElement>(".toc a")
            );
            const bar = root.querySelector<HTMLElement>(".toc ul");
            let tick = false;
            const mark = () => {
                  tick = false;
                  let cur: HTMLAnchorElement | null = null;
                  links.forEach((a) => {
                        const id = a.hash.slice(1);
                        const s = document.getElementById(id);
                        if (s && s.getBoundingClientRect().top < 140) cur = a;
                  });
                  links.forEach((a) => {
                        if (a === cur) {
                              if (!a.hasAttribute("aria-current")) {
                                    a.setAttribute("aria-current", "true");
                                    if (bar) bar.scrollLeft = a.offsetLeft - bar.offsetLeft - 60;
                              }
                        } else {
                              a.removeAttribute("aria-current");
                        }
                  });
            };
            const onScroll = () => {
                  if (!tick) {
                        tick = true;
                        requestAnimationFrame(mark);
                  }
            };
            window.addEventListener("scroll", onScroll, { passive: true });
            mark();

            return () => {
                  zoomButtons.forEach((b, i) =>
                        b.removeEventListener("click", zoomHandlers[i])
                  );
                  dialog.removeEventListener("click", onDialogClick);
                  window.removeEventListener("scroll", onScroll);

            };
      }, []);

      /* ---------- shared class constants ---------- */
      const kicker =
            "mb-2 font-[Poppins,sans-serif] text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0569a8]";
      const h2 =
            "mb-[22px] max-w-[24em] font-[Poppins,sans-serif] text-[clamp(25px,3vw,35px)] font-bold leading-[1.25] tracking-[-0.01em]";
      const h3 = "mb-2.5 font-[Poppins,sans-serif] text-[19px] font-semibold leading-[1.4]";
      const sectionWrap = "mx-auto w-[min(1080px,100%-40px)]";
      const tableCls =
            "w-full overflow-hidden rounded-xl border border-[#e2e8f0] bg-white text-[15px] leading-[1.5] [border-collapse:separate] [border-spacing:0]";
      const thCls =
            "bg-[#0b1421] px-4 py-[13px] text-left font-[Poppins,sans-serif] text-[13.5px] font-semibold text-white";
      const tdCls =
            "border-t border-[#e2e8f0] px-4 py-3 align-top [tbody_tr:nth-child(even)_&]:bg-[#fbfcfe]";
      const btn =
            "inline-block rounded-lg bg-[#f8d000] px-[22px] py-[13px] font-[Poppins,sans-serif] text-[15px] font-semibold leading-[1.2] text-[#111827] no-underline hover:brightness-[1.07]";
      const btnGhost =
            "inline-block rounded-lg border border-[#475569] bg-transparent px-[22px] py-[13px] font-[Poppins,sans-serif] text-[15px] font-semibold leading-[1.2] text-white no-underline hover:brightness-[1.07]";

      return (
            <div ref={rootRef} className="bg-white text-[#1a202c] [overflow-wrap:break-word]">
                  {/* global scoped helpers we can't express inline */}
                  <style jsx>{`
        /* flow counter + arrows */
        .flow { counter-reset: f; }
        .flow > li { counter-increment: f; }
        .flow > li::before {
          content: counter(f);
          display: grid;
          place-items: center;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: #f8d000;
          color: #1a202c;
          font: 700 14px "Poppins", sans-serif;
          margin-bottom: 12px;
        }
        .flow > li + li::after {
          content: "→";
          position: absolute;
          left: -22px;
          top: 42%;
          color: #94a3b8;
        }
        .flow.five-f > li + li::after { left: -18px; }
        @media (max-width: 960px) {
          .flow > li + li::after { display: none; }
        }

        /* intake counter */
        .intake { counter-reset: s; }
        .intake > li { counter-increment: s; }
        .intake > li::before {
          content: counter(s);
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: #0b1421;
          color: #fff;
          display: grid;
          place-items: center;
          font: 600 12px "Poppins", sans-serif;
        }

        /* check marks */
        .chk > li::before {
          content: "✓";
          position: absolute;
          left: 0;
          color: #25c97d;
          font-weight: 700;
        }

        /* breadcrumbs separator */
        .crumbs li + li::before { content: "›"; margin-right: 8px; }

        /* details +/- */
        details > summary::after {
          content: "+";
          position: absolute;
          right: 0;
          top: 50%;
          translate: 0 -50%;
          font: 500 24px "Poppins", sans-serif;
          color: #0569a8;
        }
        details[open] > summary::after { content: "−"; }
        details > summary::-webkit-details-marker { display: none; }

        /* TOC active underline */
        .toc a[aria-current] {
          color: #1a202c;
          font-weight: 600;
          border-color: #f8d000;
        }

        /* mobile table stacking: show data-l label */
        @media (max-width: 640px) {
          table.stack thead { position: absolute; left: -9999px; }
          table.stack,
          table.stack tbody,
          table.stack tr,
          table.stack td { display: block; width: 100% !important; }
          table.stack tr { border-top: 1px solid #e2e8f0; padding: 10px 0; }
          table.stack td { border: 0; padding: 3px 16px; }
          table.stack:not(.kv) td::before {
            content: attr(data-l);
            display: block;
            font: 600 11px "Poppins", sans-serif;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: #64748b;
          }
        }

        /* lightbox */
        dialog::backdrop { background: rgba(5, 10, 20, 0.85); }

        /* reduced motion */
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
        }
      `}</style>

                  <a
                        href="#main"
                        className="absolute -left-[999px] focus:left-3 focus:top-3 focus:z-[99] focus:bg-[#f8d000] focus:px-3.5 focus:py-2 focus:text-[#1a202c]"
                  >
                        Skip to content
                  </a>

                  <main id="main">
                        {/* ================= HERO ================= */}
                        <div
                              className="relative bg-[#0b1628] pt-[34px] text-white"
                              style={{
                                    background:
                                          "radial-gradient(900px 500px at 88% -10%, #12365a 0, transparent 65%), #0b1628",
                              }}
                        >
                              <div className={sectionWrap}>
                                    {/* Breadcrumbs */}
                                    <nav
                                          aria-label="Breadcrumb"
                                          className="text-[13px] text-[#94a3b8]"
                                    >
                                          <ol className="m-0 flex list-none flex-wrap gap-2 p-0">
                                                <li>
                                                      <a
                                                            href="/"
                                                            className="!text-[#cbd5e1] no-underline hover:!text-white"
                                                      >
                                                            Home
                                                      </a>
                                                </li>
                                                <li
                                                      className="before:mr-2 before:text-[#94a3b8] before:content-['›']"
                                                      aria-hidden="true"
                                                />
                                                <li>
                                                      <a
                                                            href="/case-studies"
                                                            className="!text-[#cbd5e1] no-underline hover:!text-white"
                                                      >
                                                            Case Studies
                                                      </a>
                                                </li>
                                                <li
                                                      className="before:mr-2 before:text-[#94a3b8] before:content-['›']"
                                                      aria-hidden="true"
                                                />
                                                <li aria-current="page" className="!text-[#94a3b8]">
                                                      NAIL-IT
                                                </li>
                                          </ol>
                                    </nav>

                                    {/* Tags */}
                                    <ul className="m-0 mb-[18px] mt-[34px] flex list-none flex-wrap gap-2 p-0">
                                          {[
                                                "GoHighLevel case study",
                                                "Kajabi migration",
                                                "Leadership and wellbeing training",
                                                "Completed project",
                                          ].map((t) => (
                                                <li
                                                      key={t}
                                                      className="rounded-full border border-[rgba(37,201,125,0.45)] bg-[rgba(37,201,125,0.1)] px-[13px] py-[3px] text-[12.5px] !text-[#6ee7b1]"
                                                >
                                                      {t}
                                                </li>
                                          ))}
                                    </ul>

                                    {/* H1 Heading */}
                                    <h1 className="!m-0 max-w-[19.5em] !text-left font-['Poppins',ui-sans-serif,system-ui,sans-serif] text-[clamp(30px,4.6vw,52px)] font-extrabold leading-[1.16] tracking-[-0.015em] !text-white">
                                          Kajabi to GoHighLevel Migration Case Study:{" "}
                                          <span className="!text-[#f8d000]">
                                                Rebuilding a Training Business for NAIL-IT
                                          </span>
                                    </h1>

                                    {/* Paragraphs */}
                                    <p className="mt-5 max-w-[46em] !text-[19px] !text-[#e2e8f0]">
                                          This Kajabi to GoHighLevel migration case study shows how GHL Scale Up
                                          moved Dr Rana Al-Falaki&apos;s NAIL-IT, a leadership and wellbeing
                                          training business for dental professionals, off Kajabi. We rebuilt its
                                          courses, memberships, workflows, email templates, quiz, event booking and
                                          websites in one GoHighLevel account.
                                    </p>
                                    <p className="mt-5 max-w-[46em] !text-[#cbd5e1]">
                                          It was not a like-for-like copy. Overlapping automations were
                                          consolidated, and the old platform was treated as read-only throughout.
                                    </p>

                                    {/* Action Buttons */}
                                    <div className="mb-[46px] mt-[30px] flex flex-wrap gap-3">
                                          <a
                                                href="/book-a-call"
                                                className="inline-block rounded-lg !bg-[#f8d000] px-[22px] py-[13px] font-['Poppins',ui-sans-serif,system-ui,sans-serif] text-[15px] font-semibold leading-[1.2] !text-[#111827] no-underline hover:brightness-[1.07] max-[640px]:px-4 max-[640px]:py-[11px]"
                                          >
                                                Book a free migration assessment
                                          </a>
                                          <a
                                                href="#built"
                                                className="inline-block rounded-lg border border-[#475569] !bg-transparent px-[22px] py-[13px] font-['Poppins',ui-sans-serif,system-ui,sans-serif] text-[15px] font-semibold leading-[1.2] !text-white no-underline hover:brightness-[1.07] max-[640px]:px-4 max-[640px]:py-[11px]"
                                          >
                                                See what we built
                                          </a>
                                    </div>

                                    {/* Stats Strip */}
                                    <ul className="m-0 grid list-none grid-cols-4 border-t border-white/10 p-0 max-[640px]:grid-cols-2">
                                          {[
                                                ["18", "products in the original Kajabi library"],
                                                [
                                                      "109 → 28",
                                                      "Kajabi automations reviewed, consolidated to core workflows",
                                                ],
                                                ["46", "website pages rebuilt across two sites"],
                                                ["52", "email templates in 7 folders"],
                                          ].map(([n, label], i) => (
                                                <li
                                                      key={label}
                                                      className={[
                                                            "pb-7 pr-5 pt-6",
                                                            i > 0 ? "border-l border-white/10 pl-[22px]" : "",
                                                            i === 2 ? "max-[640px]:border-l-0 max-[640px]:pl-0" : "",
                                                      ].join(" ")}
                                                >
                                                      <b className="block whitespace-nowrap font-['Poppins',ui-sans-serif,system-ui,sans-serif] text-[34px] font-bold leading-[1.1] !text-[#f8d000] max-[640px]:text-[26px]">
                                                            {n}
                                                      </b>
                                                      <span className="mt-1.5 block text-[13.5px] leading-[1.45] !text-[#a8b6ca]">
                                                            {label}
                                                      </span>
                                                </li>
                                          ))}
                                    </ul>
                              </div>
                        </div>

                                                {/* ================= TOC ================= */}
                        <nav
                               aria-label="On this page"
  className="toc sticky z-30 border-b border-[#e2e8f0] bg-white/95 backdrop-blur-sm"
  style={{ position: "sticky", top: "64px" }}
                        >
                              <div className={sectionWrap}>
                                    <ul className="m-0 flex list-none gap-1 overflow-x-auto p-0 [scrollbar-width:none]">
                                          {[
                                                ["#reviews", "Testimonial"],
                                                ["#glance", "Overview"],
                                                ["#challenge", "Challenge"],
                                                ["#approach", "Approach"],
                                                ["#built", "What we built"],
                                                ["#challenges", "Challenges"],
                                                ["#results", "Results"],
                                                ["#faq", "FAQs"],
                                          ].map(([href, label]) => (
                                                <li key={href} className="flex-none">
                                                      <a
                                                            href={href}
                                                            className="block whitespace-nowrap border-b-[3px] border-transparent px-[11px] py-[13px] text-[14px] !text-[#4a5568] no-underline hover:!text-[#1a202c]"
                                                      >
                                                            {label}
                                                      </a>
                                                </li>
                                          ))}
                                    </ul>
                              </div>
                        </nav>

                        {/* ================= REVIEWS ================= */}
                        <section
                              id="reviews"
                              aria-labelledby="reviews-h"
                              className="scroll-mt-[46px] bg-[#f8f9fb] py-14 max-[640px]:py-[52px]"
                        >
                              <div className={sectionWrap}>
                                    <p className={kicker}>Client testimonial</p>
                                    <h2 id="reviews-h" className={`${h2} max-w-none [text-wrap:balance]`}>
                                          What Dr Rana Al-Falaki says about working with us
                                    </h2>
                                    <figure className="mx-auto my-0 max-w-[860px] rounded-[14px] border border-[#e2e8f0] border-l-[5px] border-l-[#f8d000] bg-white p-[30px] shadow-[0_14px_36px_-26px_rgba(11,20,33,0.45)] max-[640px]:p-[22px]">
                                          <div className="flex items-center gap-3.5">
                                                <span
                                                      aria-hidden="true"
                                                      className="grid h-[52px] w-[52px] flex-none place-items-center rounded-full bg-[#0b1421] font-[Poppins,sans-serif] text-[16px] font-bold text-[#f8d000]"
                                                >
                                                      RA
                                                </span>
                                                <div>
                                                      <strong className="block font-[Poppins,sans-serif] text-[17px] font-semibold">
                                                            Dr Rana Al-Falaki
                                                      </strong>
                                                      <span className="block text-[14px] leading-[1.4] text-[#4a5568]">
                                                            Founder, Executive Coach &amp; Performance Strategist, NAIL
                                                            - IT
                                                      </span>
                                                </div>
                                          </div>
                                          <blockquote className="mb-4 mt-5">
                                                <p className="max-w-none font-[Poppins,sans-serif] text-[19px] font-medium leading-[1.65] text-[#1a202c] max-[640px]:text-[17px]">
                                                      &ldquo;GHL Scale Up brought a thoughtful approach to our
                                                      digital needs. Their ability to organize our online processes
                                                      and create practical solutions made a real difference to how
                                                      we manage our business. I appreciated having a team that
                                                      focused on the details while keeping our bigger goals in
                                                      mind.&rdquo;
                                                </p>
                                          </blockquote>
                                          <ul className="flex list-none flex-wrap gap-2">
                                                {[
                                                      "GHL CRM Setup",
                                                      "Workflow Automation",
                                                      "More organized digital operations",
                                                ].map((p) => (
                                                      <li
                                                            key={p}
                                                            className="rounded-full border border-[#e2e8f0] bg-[#f8f9fb] px-3 py-[3px] text-[12.5px] text-[#4a5568]"
                                                      >
                                                            {p}
                                                      </li>
                                                ))}
                                          </ul>
                                          <figcaption className="mt-4 text-left text-[13.5px] text-[#4a5568]">
                                                Testimonial as published on our{" "}
                                                <a href="/testimonials" className="text-[#0569a8]">
                                                      client testimonials page
                                                </a>
                                                .
                                          </figcaption>
                                    </figure>
                              </div>
                        </section>



                        {/* ================= GLANCE ================= */}
                        <section
                              id="glance"
                              aria-labelledby="glance-h"
                              className="scroll-mt-[46px] py-[76px] max-[640px]:py-[52px]"
                        >
                              <div className={sectionWrap}>
                                    <p className={kicker}>Client and project</p>
                                    <h2 id="glance-h" className={h2}>
                                          Project at a glance
                                    </h2>

                                    <div className="grid grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] items-start gap-[34px] max-[960px]:grid-cols-1">
                                          <div className="my-7 mt-1.5">
                                                <table className={`stack kv ${tableCls}`}>
                                                      <thead>
                                                            <tr>
                                                                  <th scope="col" className={thCls}>
                                                                        Item
                                                                  </th>
                                                                  <th scope="col" className={thCls}>
                                                                        Detail
                                                                  </th>
                                                            </tr>
                                                      </thead>
                                                      <tbody>
                                                            {[
                                                                  ["Client", "Dr Rana Al-Falaki, founder of NAIL-IT"],
                                                                  [
                                                                        "Business",
                                                                        "Leadership and wellbeing training, coaching and speaking for dental professionals, UK",
                                                                  ],
                                                                  [
                                                                        "Project",
                                                                        "Full platform migration from Kajabi to GoHighLevel",
                                                                  ],
                                                                  ["Delivered by", "GHL Scale Up"],
                                                                  ["Status", "Completed and delivered"],
                                                                  [
                                                                        "GoHighLevel setup",
                                                                        "A NAIL-IT sub-account, plus a separate Perio Courses sub-account",
                                                                  ],
                                                                  [
                                                                        "Scope",
                                                                        "Products and courses, memberships, automations, email templates, quiz, events, two websites, contacts, payment configuration",
                                                                  ],
                                                            ].map(([k, v]) => (
                                                                  <tr key={k}>
                                                                        <td
                                                                              data-l="Item"
                                                                              className={`${tdCls} w-[34%] font-semibold`}
                                                                        >
                                                                              {k}
                                                                        </td>
                                                                        <td data-l="Detail" className={tdCls}>
                                                                              {v}
                                                                        </td>
                                                                  </tr>
                                                            ))}
                                                      </tbody>
                                                </table>
                                          </div>

                                          <aside
                                                aria-label="What was rebuilt"
                                                className="mt-1.5 rounded-xl border border-[#e2e8f0] bg-[#f8f9fb] p-6"
                                          >
                                                <h3 className={h3}>Rebuilt in GoHighLevel</h3>
                                                <ul className="chk mt-3 list-none">
                                                      {[
                                                            "Courses, memberships and products",
                                                            "Automations and reminder workflows",
                                                            "Branded email templates",
                                                            "Onboarding quiz and course access logic",
                                                            "Event booking",
                                                            "Two websites and landing pages",
                                                            "Contacts and payment configuration",
                                                      ].map((c) => (
                                                            <li
                                                                  key={c}
                                                                  className="relative border-b border-[#e2e8f0] py-1.5 pl-7 text-[15px] last:border-0"
                                                            >
                                                                  {c}
                                                            </li>
                                                      ))}
                                                </ul>
                                          </aside>
                                    </div>

                                    <h3 className={`${h3} mt-[46px]`}>The scope in numbers</h3>
                                    <ul className="mt-4 grid list-none grid-cols-3 gap-4 max-[640px]:grid-cols-2 max-[640px]:gap-2.5">
                                          {[
                                                ["18", "products in the original Kajabi library"],
                                                ["109", "Kajabi automations reviewed"],
                                                [
                                                      "28",
                                                      "core GoHighLevel workflows, plus supporting reminder workflows",
                                                ],
                                                [
                                                      "46",
                                                      "website pages rebuilt: 27 on NAIL-IT and 19 on Dr Rana Al-Falaki",
                                                ],
                                                ["52", "email templates across 7 folders in the rebuilt library"],
                                                ["65", "lessons in the original Silver course, across 8 modules"],
                                          ].map(([n, label]) => (
                                                <li
                                                      key={label}
                                                      className="rounded-xl border border-[#e2e8f0] border-t-4 border-t-[#f8d000] bg-white px-[22px] py-5 shadow-[0_8px_24px_-18px_rgba(11,20,33,0.35)] max-[640px]:p-4"
                                                >
                                                      <b className="font-[Poppins,sans-serif] text-[42px] font-extrabold leading-[1.1] max-[640px]:text-[32px]">
                                                            {n}
                                                      </b>
                                                      <span className="mt-1.5 block text-[14.5px] leading-[1.45] text-[#4a5568]">
                                                            {label}
                                                      </span>
                                                </li>
                                          ))}
                                    </ul>
                                    <p className="mt-3.5 text-[14px] text-[#4a5568]">
                                          These figures describe the scope of the work. They are counts from
                                          the Kajabi audit and the GoHighLevel account, not performance
                                          results.
                                    </p>
                              </div>
                        </section>

                        {/* ================= CHALLENGE ================= */}
                        <section
                              id="challenge"
                              aria-labelledby="challenge-h"
                              className="scroll-mt-[46px] bg-[#f8f9fb] py-[76px] max-[640px]:py-[52px]"
                        >
                              <div className={sectionWrap}>
                                    <p className={kicker}>The starting point</p>
                                    <h2 id="challenge-h" className={h2}>
                                          Why NAIL-IT needed one platform
                                    </h2>
                                    <p className="max-w-[48em] text-[20px] leading-[1.65] text-[#2d3748]">
                                          NAIL-IT ran its whole business on Kajabi: courses, memberships,
                                          quizzes, events, email automations and websites. Over time that
                                          grew into two Kajabi sites, 18 products, around 140 email
                                          templates and 109 automations, many of them overlapping.
                                    </p>
                                    <p className="mt-4 max-w-[48em] text-[#2d3748]">
                                          Dr Rana wanted a single platform that she controlled, with a
                                          simpler library and lower tooling cost, and she needed the move
                                          done before her Kajabi Pro subscription ended in January. Dr Rana
                                          found GHL Scale Up through a Google search while looking for
                                          migration support.
                                    </p>

                                    <h3 className={`${h3} mt-[46px]`}>What could have gone wrong</h3>
                                    <ul className="my-6 grid list-none grid-cols-2 gap-4 max-[640px]:grid-cols-1">
                                          {[
                                                [
                                                      "Undocumented automation logic",
                                                      "Overlapping and obsolete automations meant nobody had a full picture of what each one did.",
                                                ],
                                                [
                                                      "Broken member access",
                                                      "Course locking, memberships and purchase tags all had to keep working for paying members.",
                                                ],
                                                [
                                                      "Emails that did not match the brand",
                                                      "Templates needed the NAIL-IT logo and signature, not a generic look.",
                                                ],
                                                [
                                                      "Missing footers and unsubscribe links",
                                                      "Every email needed a proper footer with unsubscribe and view-in-browser links.",
                                                ],
                                          ].map(([t, d]) => (
                                                <li
                                                      key={t}
                                                      className="rounded-xl border border-[#e2e8f0] bg-white p-[22px]"
                                                >
                                                      <strong className="mb-2 block font-[Poppins,sans-serif] text-[16px] font-semibold leading-[1.4]">
                                                            {t}
                                                      </strong>
                                                      <span className="block text-[15px] leading-[1.55] text-[#4a5568]">
                                                            {d}
                                                      </span>
                                                </li>
                                          ))}
                                    </ul>

                                    <p className="max-w-[48em] text-[#2d3748]">
                                          The brief was a rebuild of a whole digital ecosystem, not a switch
                                          of tools. If you are comparing platforms first, read our guide to{" "}
                                          <a href="/blog/kajabi-vs-gohighlevel" className="text-[#0569a8]">
                                                Kajabi vs GoHighLevel
                                          </a>
                                          .
                                    </p>
                              </div>
                        </section>

                        {/* ================= APPROACH ================= */}
                        <section
                              id="approach"
                              aria-labelledby="approach-h"
                              className="scroll-mt-[46px] py-[76px] max-[640px]:py-[52px]"
                        >
                              <div className={sectionWrap}>
                                    <p className={kicker}>Our migration approach</p>
                                    <h2 id="approach-h" className={h2}>
                                          Plan first, build in Draft, test before moving contacts
                                    </h2>
                                    <p className="max-w-[48em] text-[#2d3748]">
                                          Before building anything, we set five ground rules and kept to
                                          them throughout.
                                    </p>

                                    <ol className="flow five-f my-[30px] grid list-none grid-cols-5 gap-[22px] max-[960px]:grid-cols-2 max-[640px]:grid-cols-1 max-[640px]:gap-3">
                                          {[
                                                ["Kajabi is read-only", "Only GoHighLevel was changed."],
                                                [
                                                      "Match Kajabi",
                                                      "Tag names, products and offers copied, not reinvented.",
                                                ],
                                                ["Build in Draft", "Publish only after review."],
                                                [
                                                      "Plan on paper",
                                                      "A spreadsheet mapped every automation and email sequence.",
                                                ],
                                                [
                                                      "Test, then move",
                                                      "Test in GoHighLevel before contacts; payment last.",
                                                ],
                                          ].map(([t, d]) => (
                                                <li
                                                      key={t}
                                                      className="relative rounded-xl bg-[#0b1421] p-[22px] text-white max-[640px]:px-3.5 max-[640px]:py-[18px]"
                                                >
                                                      <strong className="block font-[Poppins,sans-serif] text-[15px] font-semibold">
                                                            {t}
                                                      </strong>
                                                      <span className="mt-1.5 block text-[13.5px] leading-[1.5] text-[#cbd5e1]">
                                                            {d}
                                                      </span>
                                                </li>
                                          ))}
                                    </ol>

                                    <p className="max-w-[48em] text-[#2d3748]">
                                          The work followed a phased runbook, with a tech lead reviewing the
                                          developers&apos; work and a project manager tracking progress.
                                    </p>

                                    <figure className="mig mt-[30px] grid grid-cols-[1fr_auto_1fr_auto_1.25fr] items-stretch gap-3.5 rounded-2xl bg-[#0b1421] p-7 text-white max-[960px]:grid-cols-1 max-[640px]:p-4">
                                          <div className="rounded-xl border border-[#26395a] bg-[#14233a] p-[18px]">
                                                <h3 className="mb-2.5 font-[Poppins,sans-serif] text-[16px] font-semibold text-white">
                                                      Kajabi (read-only source)
                                                </h3>
                                                <ul className="list-none text-[14px] leading-[1.5] text-[#cbd5e1]">
                                                      {[
                                                            "2 sites",
                                                            "18 products",
                                                            "109 automations",
                                                            "About 140 email templates",
                                                            "Onboarding quiz",
                                                            "Events and webinars",
                                                      ].map((x) => (
                                                            <li key={x} className="block py-[3px]">
                                                                  {x}
                                                            </li>
                                                      ))}
                                                </ul>
                                          </div>
                                          <div
                                                aria-hidden="true"
                                                className="self-center text-[26px] text-[#f8d000] max-[960px]:rotate-90 max-[960px]:text-center"
                                          >
                                                →
                                          </div>
                                          <div className="rounded-xl border border-[#26395a] bg-[#14233a] p-[18px]">
                                                <h3 className="mb-2.5 font-[Poppins,sans-serif] text-[16px] font-semibold text-white">
                                                      Migration plan
                                                </h3>
                                                <ul className="list-none text-[14px] leading-[1.5] text-[#cbd5e1]">
                                                      {[
                                                            "Automation-to-workflow map",
                                                            "Email-sequence-to-template map",
                                                            "Page tracker",
                                                            "Review before publishing",
                                                      ].map((x) => (
                                                            <li key={x} className="block py-[3px]">
                                                                  {x}
                                                            </li>
                                                      ))}
                                                </ul>
                                          </div>
                                          <div
                                                aria-hidden="true"
                                                className="self-center text-[26px] text-[#f8d000] max-[960px]:rotate-90 max-[960px]:text-center"
                                          >
                                                →
                                          </div>
                                          <div className="rounded-xl border border-[#f8d000] bg-[#14233a] p-[18px]">
                                                <h3 className="mb-2.5 font-[Poppins,sans-serif] text-[16px] font-semibold text-white">
                                                      GoHighLevel
                                                </h3>
                                                <p className="my-1.5 max-w-none font-[Poppins,sans-serif] text-[12px] font-semibold uppercase tracking-[0.08em] text-[#f8d000]">
                                                      NAIL-IT sub-account
                                                </p>
                                                <ul className="list-none text-[14px] leading-[1.5] text-[#cbd5e1]">
                                                      {[
                                                            "28 core workflows plus reminders",
                                                            "52 email templates, 7 folders",
                                                            "2 websites, 46 pages",
                                                            "Class Booking event calendars",
                                                            "Memberships and onboarding quiz",
                                                      ].map((x) => (
                                                            <li key={x} className="block py-[3px]">
                                                                  {x}
                                                            </li>
                                                      ))}
                                                </ul>
                                                <p className="mb-1.5 mt-3.5 max-w-none font-[Poppins,sans-serif] text-[12px] font-semibold uppercase tracking-[0.08em] text-[#f8d000]">
                                                      Perio Courses sub-account
                                                </p>
                                                <ul className="list-none text-[14px] leading-[1.5] text-[#cbd5e1]">
                                                      <li className="block py-[3px]">
                                                            Perio and Laser Perio Masterclass
                                                      </li>
                                                </ul>
                                          </div>
                                          <figcaption className="col-span-full mt-3 text-[12.5px] text-[#94a3b8]">
                                                Illustration of the migration design from the project
                                                documentation. It is not a screenshot.
                                          </figcaption>
                                    </figure>

                                    <h3 className={`${h3} mt-[46px]`}>The runbook, in order</h3>
                                    <ol
                                          aria-label="Runbook phases in order"
                                          className="intake my-[26px] flex list-none flex-wrap gap-2.5"
                                    >
                                          {[
                                                "Account foundation",
                                                "Contacts",
                                                "Websites and landing pages",
                                                "Courses and memberships",
                                                "Quiz",
                                                "Automations and email templates",
                                                "QA",
                                          ].map((x) => (
                                                <li
                                                      key={x}
                                                      className="flex items-center gap-[9px] rounded-full border border-[#e2e8f0] bg-white py-[7px] pl-2 pr-[18px] text-[15px]"
                                                >
                                                      {x}
                                                </li>
                                          ))}
                                          <li className="flex items-center gap-[9px] rounded-full border border-[#f8d000] bg-[#f8d000] py-[7px] pl-2 pr-[18px] text-[15px] font-semibold">
                                                Cutover
                                          </li>
                                    </ol>

                                    <p className="max-w-[48em] text-[#2d3748]">
                                          Reviewing, restructuring, consolidating, configuring and validating
                                          the workflows was part of the QA phase. Our general guidance is in
                                          our{" "}
                                          <a
                                                href="/blog/gohighlevel-migration-checklist"
                                                className="text-[#0569a8]"
                                          >
                                                GoHighLevel migration checklist
                                          </a>{" "}
                                          and the{" "}
                                          <a href="/blog/ghl-migration-mistakes" className="text-[#0569a8]">
                                                migration mistakes guide
                                          </a>
                                          .
                                    </p>
                              </div>
                        </section>

                        {/* ================= BEFORE / AFTER ================= */}
                        <section
                              id="before-after"
                              aria-labelledby="before-after-h"
                              className="scroll-mt-[46px] py-[76px] max-[640px]:py-[52px]"
                        >
                              <div className={sectionWrap}>
                                    <p className={kicker}>Before and after</p>
                                    <h2 id="before-after-h" className={h2}>
                                          Kajabi setup and GoHighLevel setup side by side
                                    </h2>
                                    <p className="max-w-[48em] text-[#2d3748]">
                                          The table compares documented counts and set-ups. Some items were
                                          consolidated rather than copied one for one, so the numbers are
                                          not a like-for-like conversion.
                                    </p>
                                    <div className="my-7">
                                          <table className={`stack ${tableCls}`}>
                                                <thead>
                                                      <tr>
                                                            <th scope="col" className={thCls}>
                                                                  Area
                                                            </th>
                                                            <th scope="col" className={thCls}>
                                                                  In Kajabi
                                                            </th>
                                                            <th scope="col" className={thCls}>
                                                                  In GoHighLevel
                                                            </th>
                                                      </tr>
                                                </thead>
                                                <tbody>
                                                      {[
                                                            [
                                                                  "Sites and accounts",
                                                                  "Two sites: NAIL IT with Dr Rana Al-Falaki, and Dr Rana Al-Falaki",
                                                                  "One NAIL-IT sub-account, with a separate Perio Courses sub-account",
                                                            ],
                                                            [
                                                                  "Products and courses",
                                                                  "18 products, including the Silver course with 65 lessons across 8 modules",
                                                                  "Rebuilt in GoHighLevel Memberships, with publish states and lock rules copied from Kajabi",
                                                            ],
                                                            [
                                                                  "Automations",
                                                                  "109, many overlapping",
                                                                  "28 core workflows, plus supporting reminder workflows",
                                                            ],
                                                            [
                                                                  "Email templates",
                                                                  "Around 140",
                                                                  "52 templates across 7 folders in the rebuilt library",
                                                            ],
                                                            [
                                                                  "Onboarding quiz",
                                                                  "Six-question quiz that gates locked modules",
                                                                  "Recreated with every response copied exactly",
                                                            ],
                                                            [
                                                                  "Events",
                                                                  "Webinars and roadshows",
                                                                  "Class Booking calendars linked to event workflows",
                                                            ],
                                                            [
                                                                  "Websites",
                                                                  "Two Kajabi sites",
                                                                  "Two GoHighLevel websites: 27 and 19 pages",
                                                            ],
                                                      ].map(([a, k, g]) => (
                                                            <tr key={a}>
                                                                  <td data-l="Area" className={tdCls}>
                                                                        {a}
                                                                  </td>
                                                                  <td data-l="In Kajabi" className={tdCls}>
                                                                        {k}
                                                                  </td>
                                                                  <td data-l="In GoHighLevel" className={tdCls}>
                                                                        {g}
                                                                  </td>
                                                            </tr>
                                                      ))}
                                                </tbody>
                                          </table>
                                    </div>
                              </div>
                        </section>

                        {/* ================= BUILT ================= */}
                        <section
                              id="built"
                              aria-labelledby="built-h"
                              className="scroll-mt-[46px] py-[76px] max-[640px]:py-[52px]"
                        >
                              <div className={sectionWrap}>
                                    <p className={kicker}>What we built</p>
                                    <h2 id="built-h" className={h2}>
                                          The implementation, piece by piece
                                    </h2>

                                    <div className="mt-[10px]">
                                          <h3 className="mb-3 font-[Poppins,sans-serif] text-[22px] font-semibold max-[640px]:text-[19px]">
                                                1. Sub-account structure
                                          </h3>
                                          <p className="max-w-[48em] text-[#2d3748]">
                                                The two Kajabi sites were merged into one GoHighLevel
                                                sub-account, NAIL-IT. Automations sit in two folders there: NAIL
                                                IT Automations and Dr. Rana Al Falaki Site Automations. The
                                                Perio Masterclass and Laser Perio Masterclass products live in a
                                                separate Perio Courses sub-account, so that content and its
                                                automations stay isolated.
                                          </p>
                                    </div>

                                    <div className="mt-11">
                                          <h3 className="mb-3 font-[Poppins,sans-serif] text-[22px] font-semibold max-[640px]:text-[19px]">
                                                2. Products, courses and memberships
                                          </h3>
                                          <p className="max-w-[48em] text-[#2d3748]">
                                                The product library was recreated in GoHighLevel Memberships. It
                                                includes the Silver, Gold, Titanium (with and without CPD) and
                                                Platinum tiers, the Perio Masterclass, the DiSC and ELI
                                                assessments and the webinar products.
                                          </p>
                                          <p className="mt-4 max-w-[48em] text-[#2d3748]">
                                                The Silver course, &ldquo;Wellbeing Mastery: The 7 Forms of
                                                Health&rdquo;, has 65 lessons across 8 modules in its original
                                                structure. In GoHighLevel it was rebuilt module by module with
                                                video embeds, thumbnails, descriptions and downloadable files.
                                                Publish states and lock rules were copied from Kajabi, so
                                                modules stay locked behind the &ldquo;tell us a little about
                                                you&rdquo; lesson. The Titanium course without CPD content was
                                                created by cloning the CPD version and removing the CPD-only
                                                material.
                                          </p>
                                          <ShotFigure
                                                shot={{
                                                      src: IMG.products,
                                                      alt: "Products library in GoHighLevel Memberships showing Gold, Titanium and Platinum membership products",
                                                      caption:
                                                            "Products library in GoHighLevel Memberships (part of the library)",
                                                      width: 1192,
                                                      height: 548,
                                                      maxWidth: 1192,
                                                }}
                                          />
                                          <ShotFigure
                                                shot={{
                                                      src: IMG.silverOutline,
                                                      alt: "Silver membership course outline in GoHighLevel showing 8 modules with published and locked status",
                                                      caption:
                                                            "Silver course outline: modules, lessons, and publish and lock status",
                                                      width: 1192,
                                                      height: 708,
                                                      maxWidth: 1192,
                                                }}
                                          />
                                    </div>

                                    <div className="mt-11">
                                          <h3 className="mb-3 font-[Poppins,sans-serif] text-[22px] font-semibold max-[640px]:text-[19px]">
                                                3. Automations: 109 reviewed, 28 core workflows
                                          </h3>
                                          <p className="max-w-[48em] text-[#2d3748]">
                                                Each of the 109 Kajabi automations was reviewed against the
                                                migration plan. Overlapping ones were consolidated, so one
                                                GoHighLevel workflow often covers several Kajabi offers. The
                                                Gold membership purchase workflow handles four offers, the
                                                Titanium workflow handles two, and one roadshow ticket workflow
                                                covers Essex, Birmingham, London and Manchester.
                                          </p>
                                          <p className="mt-4 max-w-[48em] text-[#2d3748]">
                                                The result is 28 core workflows, W01 to W28, plus supporting
                                                reminder workflows. They fall into four groups:
                                          </p>
                                          <div className="my-7">
                                                <table className={`stack kv ${tableCls}`}>
                                                      <thead>
                                                            <tr>
                                                                  <th scope="col" className={thCls}>
                                                                        Group
                                                                  </th>
                                                                  <th scope="col" className={thCls}>
                                                                        What it covers
                                                                  </th>
                                                                  <th scope="col" className={thCls}>
                                                                        Examples
                                                                  </th>
                                                            </tr>
                                                      </thead>
                                                      <tbody>
                                                            {[
                                                                  [
                                                                        "Quiz and lead flows",
                                                                        "Burnout Risk Quiz with a seven-day email follow-up, the Optimal Performer Questionnaire, Prysm and Lumoral leads",
                                                                        "W01, W04, W05, W06, W07",
                                                                  ],
                                                                  [
                                                                        "Webinar and event flows",
                                                                        "Registration and reminders for Prysm, Densura and the London roadshow",
                                                                        "W02, W03, W10, plus reminder workflows",
                                                                  ],
                                                                  [
                                                                        "Course and lesson completion",
                                                                        "Completion triggers for Silver, Team Wellbeing and Performance Psychology",
                                                                        "W08, W09",
                                                                  ],
                                                                  [
                                                                        "Purchase flows",
                                                                        "Every membership tier, assessment and training pack, with tag-only products handled together",
                                                                        "W11 to W22",
                                                                  ],
                                                            ].map(([g, c, e]) => (
                                                                  <tr key={g}>
                                                                        <td data-l="Group" className={tdCls}>
                                                                              {g}
                                                                        </td>
                                                                        <td data-l="What it covers" className={tdCls}>
                                                                              {c}
                                                                        </td>
                                                                        <td data-l="Examples" className={tdCls}>
                                                                              {e}
                                                                        </td>
                                                                  </tr>
                                                            ))}
                                                      </tbody>
                                                </table>
                                          </div>
                                          <p className="max-w-[48em] text-[#2d3748]">
                                                A full audit of the build found gaps in nine workflows, such as
                                                missing dates and reminders and tags and offers to be aligned
                                                with Kajabi. Each was fixed one at a time.
                                          </p>
                                          <p className="mt-3.5 max-w-[48em] text-[14px] text-[#4a5568]">
                                                Screenshots were captured during implementation, in the first
                                                half of December 2026, so some workflows still show Draft status
                                                in them.
                                          </p>
                                          <Gallery
                                                tabs={[
                                                      "W01 to W03a",
                                                      "W05 to W09",
                                                      "W10 to W12",
                                                      "W13 to W16",
                                                      "W18 to W22",
                                                ]}
                                                shots={[
                                                      {
                                                            src: IMG.wfQuizWebinar,
                                                            alt: "Workflow list in GoHighLevel: W01 Burnout Risk Quiz, W02 Prysm webinar registration and reminders, W03 Densura webinar",
                                                            caption:
                                                                  "NAIL IT Automations folder: quiz and webinar workflows",
                                                            width: 1192,
                                                            height: 708,
                                                            maxWidth: 1192,
                                                      },
                                                      {
                                                            src: IMG.wfLead,
                                                            alt: "Workflow list showing W05 to W09: lead, assessment and course completion workflows",
                                                            caption:
                                                                  "Lead, assessment and course-completion workflows",
                                                            width: 1192,
                                                            height: 708,
                                                            maxWidth: 1192,
                                                      },
                                                      {
                                                            src: IMG.wfRoadshowGold,
                                                            alt: "Workflow list showing W10 to W12: roadshow registration, London reminders, roadshow ticket purchase and Gold membership purchase",
                                                            caption: "Roadshow and Gold membership workflows",
                                                            width: 1192,
                                                            height: 708,
                                                            maxWidth: 1192,
                                                      },
                                                      {
                                                            src: IMG.wfMembership,
                                                            alt: "Workflow list showing W13 to W16: Silver, Titanium and Platinum membership purchase and ELI assessment purchase",
                                                            caption: "Membership and assessment purchase workflows",
                                                            width: 1192,
                                                            height: 708,
                                                            maxWidth: 1192,
                                                      },
                                                      {
                                                            src: IMG.wfAssessment,
                                                            alt: "Workflow list showing W18 to W22: Five Behaviours, Team Training, Team Wellbeing Pack and tag-only product purchases",
                                                            caption:
                                                                  "Assessment, training pack and tag-only purchase workflows",
                                                            width: 1192,
                                                            height: 708,
                                                            maxWidth: 1192,
                                                      },
                                                ]}
                                          />
                                    </div>

                                    <div className="mt-11">
                                          <h3 className="mb-3 font-[Poppins,sans-serif] text-[22px] font-semibold max-[640px]:text-[19px]">
                                                4. Events and booking calendars
                                          </h3>
                                          <p className="max-w-[48em] text-[#2d3748]">
                                                Each Kajabi event was rebuilt in GoHighLevel as a Class Booking
                                                calendar linked to its registration and reminder workflows. Two
                                                calendars were created: NAIL-IT Roadshow London and NAIL-IT
                                                Densura Webinar. Dates, times, venues and Zoom links are held in
                                                custom values, so a future event needs only a cloned calendar
                                                and updated values.
                                          </p>
                                    </div>

                                    <div className="mt-11">
                                          <h3 className="mb-3 font-[Poppins,sans-serif] text-[22px] font-semibold max-[640px]:text-[19px]">
                                                5. Email templates and branding
                                          </h3>
                                          <p className="max-w-[48em] text-[#2d3748]">
                                                Following Dr Rana&apos;s review, the email templates were
                                                reworked so that each carries the NAIL-IT logo at the top, a
                                                signature image at the bottom, and a footer with unsubscribe and
                                                view-in-browser links. The Burnout Risk Quiz emails were
                                                consolidated to NAIL-IT only, and the Optimal Performer
                                                Questionnaire sequences were checked against Kajabi. The rebuilt
                                                library holds 52 templates across 7 folders, down from around
                                                140 in Kajabi.
                                          </p>
                                          <ShotFigure
                                                shot={{
                                                      src: IMG.emailTemplates,
                                                      alt: "Email templates library in GoHighLevel showing 52 templates and 7 folders in the design editor",
                                                      caption:
                                                            "Email templates library: 52 templates, 7 folders (editor names removed)",
                                                      width: 1192,
                                                      height: 708,
                                                      maxWidth: 1192,
                                                }}
                                          />
                                    </div>

                                    <div className="mt-11">
                                          <h3 className="mb-3 font-[Poppins,sans-serif] text-[22px] font-semibold max-[640px]:text-[19px]">
                                                6. Onboarding quiz and course access
                                          </h3>
                                          <p className="max-w-[48em] text-[#2d3748]">
                                                The six-question Kajabi quiz &ldquo;Please tell us a little
                                                about you&rdquo; was rebuilt in GoHighLevel with every response
                                                copied exactly. It acts as the gate for locked course content,
                                                which is why the access rules in the Silver course outline
                                                matter.
                                          </p>
                                    </div>

                                    <div className="mt-11">
                                          <h3 className="mb-3 font-[Poppins,sans-serif] text-[22px] font-semibold max-[640px]:text-[19px]">
                                                7. Websites and landing pages
                                          </h3>
                                          <p className="max-w-[48em] text-[#2d3748]">
                                                Both Kajabi sites were rebuilt as GoHighLevel websites: NAIL-IT
                                                with 27 pages and Dr Rana Al-Falaki with 19. Pages were tracked
                                                row by row in a shared tracker. Kajabi animation settings were
                                                matched, for example zoom-up became fade-up, with direction
                                                labels flipped where needed to keep the same movement. Forms
                                                were renamed per site and are edited centrally in GoHighLevel
                                                Forms, so one change applies on every page that embeds the form.
                                          </p>
                                          <Gallery
                                                tabs={[
                                                      "Websites list",
                                                      "Page list",
                                                      "Home page",
                                                      "Burnout quiz call to action",
                                                      "Media section",
                                                      "Contact page",
                                                ]}
                                                shots={[
                                                      {
                                                            src: IMG.websitesList,
                                                            alt: "Websites list in GoHighLevel showing NAIL-IT with 27 pages and Dr. Rana Al-Falaki with 19 pages",
                                                            caption:
                                                                  "Two websites: NAIL-IT (27 pages) and Dr. Rana Al-Falaki (19 pages)",
                                                            width: 1192,
                                                            height: 756,
                                                            maxWidth: 1192,
                                                      },
                                                      {
                                                            src: IMG.pageList,
                                                            alt: "Page list of the Dr. Rana Al-Falaki website in GoHighLevel with thumbnails for Home and Contact",
                                                            caption:
                                                                  "Page list for the Dr. Rana Al-Falaki website",
                                                            width: 1192,
                                                            height: 708,
                                                            maxWidth: 1192,
                                                      },
                                                      {
                                                            src: IMG.homeHero,
                                                            alt: "Home page of the Dr. Rana Al-Falaki website in the GoHighLevel builder, shown live",
                                                            caption: "Home page hero in the GoHighLevel builder",
                                                            width: 1192,
                                                            height: 756,
                                                            maxWidth: 1192,
                                                      },
                                                      {
                                                            src: IMG.homeQuiz,
                                                            alt: "Home page section inviting visitors to take the two-minute Burnout Risk Quiz",
                                                            caption: "Home page: Burnout Risk Quiz call to action",
                                                            width: 1192,
                                                            height: 756,
                                                            maxWidth: 1192,
                                                      },
                                                      {
                                                            src: IMG.homeMedia,
                                                            alt: "Home page media section with a download media kit button, third-party logos blurred",
                                                            caption:
                                                                  "Home page media section (third-party logos blurred here)",
                                                            width: 1192,
                                                            height: 756,
                                                            maxWidth: 1192,
                                                      },
                                                      {
                                                            src: IMG.contactPage,
                                                            alt: "Contact page in the GoHighLevel builder with a Get In Touch form",
                                                            caption: "Contact page with form",
                                                            width: 1192,
                                                            height: 756,
                                                            maxWidth: 1192,
                                                      },
                                                ]}
                                          />
                                    </div>

                                    <div className="mt-11">
                                          <h3 className="mb-3 font-[Poppins,sans-serif] text-[22px] font-semibold max-[640px]:text-[19px]">
                                                8. Contacts and payments
                                          </h3>
                                          <p className="max-w-[48em] text-[#2d3748]">
                                                Contacts were moved after testing inside GoHighLevel, and the
                                                payment method was connected once outstanding errors had been
                                                cleared, so the new account was not taking payments before it
                                                had been checked.
                                          </p>
                                    </div>

                                    <div className="mt-[30px] flex flex-wrap items-center gap-x-[22px] gap-y-3.5 rounded-xl border border-[#e2e8f0] bg-[#f8f9fb] px-[26px] py-[22px]">
                                          <strong className="font-[Poppins,sans-serif] text-[18px] font-semibold">
                                                Planning a similar move?
                                          </strong>
                                          <a className={btn} href="/book-a-call">
                                                Book a free migration assessment
                                          </a>
                                          <span>
                                                Or read about our{" "}
                                                <a
                                                      href="/kajabi-to-gohighlevel"
                                                      className="text-[#0569a8]"
                                                >
                                                      Kajabi to GoHighLevel migration service
                                                </a>
                                                .
                                          </span>
                                    </div>
                              </div>
                        </section>

                        {/* ================= CHALLENGES ================= */}
                        <section
                              id="challenges"
                              aria-labelledby="challenges-h"
                              className="scroll-mt-[46px] bg-[#f8f9fb] py-[76px] max-[640px]:py-[52px]"
                        >
                              <div className={sectionWrap}>
                                    <p className={kicker}>Challenges and how we handled them</p>
                                    <h2 id="challenges-h" className={h2}>
                                          Where the project needed judgement
                                    </h2>
                                    <p className="max-w-[48em] text-[#2d3748]">
                                          A migration of this size is mostly a set of small decisions.
                                          These were the main ones.
                                    </p>
                                    <div className="my-7">
                                          <table className={`stack ${tableCls}`}>
                                                <thead>
                                                      <tr>
                                                            <th scope="col" className={thCls}>
                                                                  Challenge
                                                            </th>
                                                            <th scope="col" className={thCls}>
                                                                  How we handled it
                                                            </th>
                                                      </tr>
                                                </thead>
                                                <tbody>
                                                      {[
                                                            [
                                                                  "Undocumented, overlapping automations",
                                                                  "We built a mapping spreadsheet first and reviewed it before rebuilding anything, then consolidated overlapping automations into core workflows.",
                                                            ],
                                                            [
                                                                  "Kajabi events needed a GoHighLevel equivalent",
                                                                  "Each event became a Class Booking calendar with custom values and a cloneable pattern.",
                                                            ],
                                                            [
                                                                  "Platform differences in course status, locking and module counts",
                                                                  "We documented each difference and matched outcomes rather than screens.",
                                                            ],
                                                            [
                                                                  "Branding and footers on every email",
                                                                  "Templates were reworked with the NAIL-IT logo, signature image, and a footer with unsubscribe and view-in-browser links.",
                                                            ],
                                                            [
                                                                  "Information only the client could supply",
                                                                  "We asked short, specific questions and kept the affected workflows in Draft until each was answered.",
                                                            ],
                                                            [
                                                                  "Feedback after the first delivery",
                                                                  "Dr Rana reviewed the migrated account and raised branding, template and form points. We moved into a structured remediation phase and fixed them, rather than defending the first delivery.",
                                                            ],
                                                      ].map(([c, h]) => (
                                                            <tr key={c}>
                                                                  <td data-l="Challenge" className={tdCls}>
                                                                        {c}
                                                                  </td>
                                                                  <td data-l="How we handled it" className={tdCls}>
                                                                        {h}
                                                                  </td>
                                                            </tr>
                                                      ))}
                                                </tbody>
                                          </table>
                                    </div>
                                    <p className="mt-3.5 max-w-[48em] text-[14px] text-[#4a5568]">
                                          Why it worked: a written plan before building, read-only handling
                                          of the source system, drafts reviewed before publishing, and short
                                          questions to the client.
                                    </p>
                              </div>
                        </section>

                        {/* ================= RESULTS ================= */}
                        <section
                              id="results"
                              aria-labelledby="results-h"
                              className="scroll-mt-[46px] py-[76px] max-[640px]:py-[52px]"
                        >
                              <div className={sectionWrap}>
                                    <p className={kicker}>Results</p>
                                    <h2 id="results-h" className={h2}>
                                          What was delivered
                                    </h2>
                                    <div className="mt-2 grid grid-cols-3 gap-7 max-[960px]:grid-cols-1">
                                          {[
                                                {
                                                      title: "Delivered",
                                                      border: "border-t-[#25c97d]",
                                                      items: [
                                                            "One GoHighLevel account replaces two Kajabi sites",
                                                            "109 Kajabi automations reviewed and consolidated into 28 core workflows plus reminder workflows",
                                                            "Courses, memberships, products, quiz, event booking and two websites rebuilt",
                                                      ],
                                                },
                                                {
                                                      title: "Operational value",
                                                      border: "border-t-[#0e9bf0]",
                                                      items: [
                                                            "One platform to manage, instead of two separate Kajabi sites",
                                                            "A simpler set of workflows to understand and maintain",
                                                            "A repeatable pattern for adding future events",
                                                      ],
                                                },
                                                {
                                                      title: "Not reported here",
                                                      border: "border-t-[#94a3b8]",
                                                      muted: true,
                                                      items: [
                                                            "Contact counts",
                                                            "Cost savings, revenue or enrolment changes",
                                                            "Conversion or time-saved figures",
                                                      ],
                                                },
                                          ].map((b) => (
                                                <div
                                                      key={b.title}
                                                      className={`rounded-xl border border-[#e2e8f0] border-t-4 bg-white p-6 ${b.border
                                                            } ${b.muted ? "bg-transparent" : ""}`}
                                                >
                                                      <h3 className={h3}>{b.title}</h3>
                                                      <ul className="list-disc pl-[18px] text-[15.5px]">
                                                            {b.items.map((i) => (
                                                                  <li key={i} className="mb-2">
                                                                        {i}
                                                                  </li>
                                                            ))}
                                                      </ul>
                                                </div>
                                          ))}
                                    </div>
                                    <p className="mt-4 max-w-[48em] text-[#2d3748]">
                                          Operational value describes how the setup works now. It is not a
                                          measured saving. If you want to see what Dr Rana says about
                                          working with us, the{" "}
                                          <a href="#reviews" className="text-[#0569a8]">
                                                client testimonial
                                          </a>{" "}
                                          is at the top of this page.
                                    </p>
                              </div>
                        </section>

                        {/* ================= LESSONS ================= */}
                        <section
                              id="lessons"
                              aria-labelledby="lessons-h"
                              className="scroll-mt-[46px] py-[76px] max-[640px]:py-[52px]"
                        >
                              <div className={sectionWrap}>
                                    <p className={kicker}>What this shows</p>
                                    <h2 id="lessons-h" className={h2}>
                                          Four things to take from this migration
                                    </h2>
                                    <p className="max-w-[48em] text-[#2d3748]">
                                          A Kajabi to GoHighLevel migration is mostly a mapping exercise
                                          before it is a build. Four decisions made the biggest difference
                                          here.
                                    </p>
                                    <ul className="my-6 grid list-none grid-cols-2 gap-4 max-[640px]:grid-cols-1">
                                          {[
                                                [
                                                      "Document the logic before you rebuild it.",
                                                      "Overlapping automations are easier to consolidate on paper than inside a live account.",
                                                ],
                                                [
                                                      "Treat the old platform as read-only.",
                                                      "Nothing in Kajabi changed, so it stayed a reliable reference for matching.",
                                                ],
                                                [
                                                      "Build in Draft, publish after review.",
                                                      "Draft is a real status, and publishing follows testing.",
                                                ],
                                                [
                                                      "Match outcomes, not screens.",
                                                      "Course locking and publish rules work differently, so the aim is the same member experience.",
                                                ],
                                          ].map(([t, d]) => (
                                                <li
                                                      key={t}
                                                      className="rounded-xl border border-[#e2e8f0] bg-white p-[22px]"
                                                >
                                                      <strong className="mb-2 block font-[Poppins,sans-serif] text-[16px] font-semibold leading-[1.4]">
                                                            {t}
                                                      </strong>
                                                      <span className="block text-[15px] leading-[1.55] text-[#4a5568]">
                                                            {d}
                                                      </span>
                                                </li>
                                          ))}
                                    </ul>
                                    <p className="max-w-[48em] text-[#2d3748]">
                                          For the wider picture, see{" "}
                                          <a
                                                href="/blog/kajabi-to-gohighlevel-migration"
                                                className="text-[#0569a8]"
                                          >
                                                what transfers when you move from Kajabi to GoHighLevel
                                          </a>
                                          ,{" "}
                                          <a href="/blog/ghl-migration-timeline" className="text-[#0569a8]">
                                                migration timelines
                                          </a>{" "}
                                          and our{" "}
                                          <a
                                                href="/case-studies/gohighlevel-account-migration-collective-travel-design"
                                                className="text-[#0569a8]"
                                          >
                                                Collective Travel Design migration case study
                                          </a>
                                          .
                                    </p>
                              </div>
                        </section>

                        {/* ================= FAQ ================= */}
                        <section
                              id="faq"
                              aria-labelledby="faq-h"
                              className="scroll-mt-[46px] bg-[#f8f9fb] py-[76px] max-[640px]:py-[52px]"
                        >
                              <div className={sectionWrap}>
                                    <p className={kicker}>FAQs</p>
                                    <h2 id="faq-h" className={h2}>
                                          Questions about this migration
                                    </h2>

                                    {[
                                          {
                                                q: "Why did NAIL-IT move from Kajabi to GoHighLevel?",
                                                a: "Dr Rana Al-Falaki wanted one platform she controlled, a simpler product and email library and lower tooling cost, and she needed to move before her Kajabi Pro subscription ended in January. The move was a consolidation decision for her business, not a verdict on Kajabi.",
                                                open: true,
                                          },
                                          {
                                                q: "What did the Kajabi to GoHighLevel migration include?",
                                                a: "Two Kajabi sites merged into one NAIL-IT sub-account, with the Perio Masterclass products in a separate Perio Courses sub-account. The work covered the product and course library, memberships, automations, email templates, an onboarding quiz, event booking, two websites, contacts and payment configuration.",
                                          },
                                          {
                                                q: "What happened to the 109 Kajabi automations?",
                                                a: "They were reviewed one by one against a migration plan and consolidated into 28 core GoHighLevel workflows, plus supporting reminder workflows. Several GoHighLevel workflows cover more than one Kajabi offer, for example the Gold membership purchase workflow handles four offers. The numbers are a consolidation, not a like-for-like copy.",
                                          },
                                          {
                                                q: "Can a Kajabi quiz be moved to GoHighLevel?",
                                                a: "In this project the six-question onboarding quiz was recreated in GoHighLevel with every response copied exactly, and it gates the locked course modules. The Burnout Risk Quiz and its seven-day email follow-up were rebuilt as workflows. This describes what was done for NAIL-IT; each quiz needs checking on its own.",
                                          },
                                          {
                                                q: "How were events such as webinars and roadshows handled?",
                                                a: "Each event was set up as a Class Booking calendar linked to its registration and reminder workflows. Dates, times, venues and Zoom links sit in custom values, so a future event needs a cloned calendar and updated values.",
                                          },
                                          {
                                                q: "Was the new account tested before contacts were moved?",
                                                a: "Yes. Everything was built in Draft first, reviewed, and tested inside GoHighLevel before contacts were moved. The client's payment method was connected only after outstanding errors were cleared. Kajabi was treated as read-only throughout.",
                                          },
                                    ].map(({ q, a, open }) => (
                                          <details
                                                key={q}
                                                open={open}
                                                className="mb-3 max-w-[820px] rounded-xl border border-[#e2e8f0] bg-white px-6"
                                          >
                                                <summary className="relative cursor-pointer list-none py-[18px] pr-7 [&::-webkit-details-marker]:hidden">
                                                      <h3 className="m-0 font-[Poppins,sans-serif] text-[17px] font-semibold">
                                                            {q}
                                                      </h3>
                                                </summary>
                                                <p className="max-w-[48em] pb-5 text-[#2d3748]">{a}</p>
                                          </details>
                                    ))}
                              </div>
                        </section>

                        {/* ================= SERVICES ================= */}
                        <section
                              id="services"
                              aria-labelledby="services-h"
                              className="scroll-mt-[46px] py-[76px] max-[640px]:py-[52px]"
                        >
                              <div className={sectionWrap}>
                                    <p className={kicker}>Related resources</p>
                                    <h2 id="services-h" className={h2}>
                                          Where to go next
                                    </h2>
                                    <ul className="my-6 grid list-none grid-cols-3 gap-4 max-[640px]:grid-cols-1">
                                          {[
                                                [
                                                      "/kajabi-to-gohighlevel",
                                                      "Kajabi to GoHighLevel migration",
                                                      "Our migration service for Kajabi users.",
                                                ],
                                                [
                                                      "/blog/kajabi-to-gohighlevel-migration",
                                                      "What transfers from Kajabi",
                                                      "What moves, and what you rebuild.",
                                                ],
                                                [
                                                      "/blog/gohighlevel-migration-checklist",
                                                      "Migration checklist",
                                                      "A step-by-step list for planning your move.",
                                                ],
                                                [
                                                      "/blog/ghl-migration-mistakes",
                                                      "Migration mistakes",
                                                      "What to avoid before you start.",
                                                ],
                                                [
                                                      "/blog/ghl-migration-timeline",
                                                      "Migration timeline",
                                                      "How migration work is paced.",
                                                ],
                                                [
                                                      "/case-studies/gohighlevel-account-migration-collective-travel-design",
                                                      "Another migration case study",
                                                      "Collective Travel Design.",
                                                ],
                                          ].map(([href, title, desc]) => (
                                                <li
                                                      key={href}
                                                      className="rounded-xl border border-[#e2e8f0] bg-white p-0 hover:border-[#0e9bf0]"
                                                >
                                                      <a
                                                            href={href}
                                                            className="block h-full rounded-xl p-[22px] text-inherit no-underline"
                                                      >
                                                            <strong className="mb-2 block font-[Poppins,sans-serif] text-[16px] font-semibold leading-[1.4]">
                                                                  {title}
                                                            </strong>
                                                            <span className="block text-[15px] leading-[1.55] text-[#4a5568]">
                                                                  {desc}
                                                            </span>
                                                            <em
                                                                  aria-hidden="true"
                                                                  className="mt-2.5 block text-[20px] not-italic text-[#0569a8]"
                                                            >
                                                                  →
                                                            </em>
                                                      </a>
                                                </li>
                                          ))}
                                    </ul>
                              </div>
                        </section>

                        {/* ================= FINAL CTA ================= */}
                        <section
                              aria-labelledby="cta-h"
                              className="scroll-mt-[46px] py-[84px] text-center text-white"
                              style={{
                                    background:
                                          "radial-gradient(700px 400px at 50% 0, #12365a, transparent 70%), #0b1628",
                              }}
                        >
                              <div className={sectionWrap}>
                                    <h2
                                          id="cta-h"
                                          className="!mx-auto mb-[22px] max-w-[24em] !text-center font-['Poppins',ui-sans-serif,system-ui,sans-serif] text-[clamp(25px,3vw,35px)] font-bold leading-[1.25] tracking-[-0.01em] !text-white [text-wrap:balance]"
                                    >
                                          Thinking about leaving Kajabi?
                                    </h2>
                                    <p className="!mx-auto mt-4 max-w-[40em] !text-[17px] !text-[#cbd5e1]">
                                          Book a free migration assessment and we will talk through what to
                                          rebuild, what to consolidate and how to protect member access.
                                    </p>
                                    <div className="!mx-auto mb-0 mt-[30px] flex flex-wrap justify-center gap-3">
                                          <a
                                                href="/book-a-call"
                                                className="inline-block rounded-lg !bg-[#f8d000] px-[22px] py-[13px] font-['Poppins',ui-sans-serif,system-ui,sans-serif] text-[15px] font-semibold leading-[1.2] !text-[#111827] no-underline hover:brightness-[1.07] max-[640px]:px-4 max-[640px]:py-[11px]"
                                          >
                                                Book a free migration assessment
                                          </a>
                                          <a
                                                href="/kajabi-to-gohighlevel"
                                                className="inline-block rounded-lg border border-[#475569] !bg-transparent px-[22px] py-[13px] font-['Poppins',ui-sans-serif,system-ui,sans-serif] text-[15px] font-semibold leading-[1.2] !text-white no-underline hover:brightness-[1.07] max-[640px]:px-4 max-[640px]:py-[11px]"
                                          >
                                                Kajabi to GoHighLevel migration service
                                          </a>
                                    </div>
                              </div>
                        </section>
                  </main>

                  {/* lightbox dialog */}
                  <dialog
                        id="lb"
                        ref={dialogRef}
                        aria-label="Enlarged screenshot"
                        className="m-auto max-h-[92vh] w-fit max-w-[96vw] overflow-auto rounded-xl border-0 p-0"
                  >
                        <button
                              type="button"
                              aria-label="Close"
                              className="sticky top-2 z-[2] float-right -mb-12 ml-2 mt-2 mr-2 h-10 w-10 cursor-pointer rounded-full border-0 bg-[#0b1421] text-[20px] text-white"
                        >
                              ×
                        </button>
                        <img ref={dialogImgRef} src="data:," alt="" className="block" />
                  </dialog>
            </div>
      );
}