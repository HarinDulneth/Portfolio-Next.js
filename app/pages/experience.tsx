"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { HEADER_GAP, SECTION_X, SECTION_Y, SectionHeading } from "../components/ui/section-heading";

interface ExperienceItem {
  period: string;
  org: string;
  description: string;
  role: string;
  place?: string;
  link?: { href: string; label: string };
  /** Original illustration in /public/experience */
  image: string;
  /** Card gradient and text colour, in the style of the reference hero cards */
  bg: string;
  ink: string;
}

const items: ExperienceItem[] = [
  {
    period: "2026 – Present",
    org: "Codimite",
    description: "Building and shipping production software as part of the engineering team at Codimite.",
    role: "Associate Software Engineer",
    link: { href: "https://codimite.ai/", label: "Visit website" },
    image: "/experience/codimite-dark.jpg",
    bg: "linear-gradient(209deg, #F5F1FF 4%, #EAE3FF 100%)",
    ink: "#2A1466",
  },
  {
    period: "2023 – Present",
    org: "University of Kelaniya",
    description: "Studying computer science, with a focus on software engineering, AI and building real-world projects.",
    role: "BSc. in Computer Science (Hons)",
    place: "Faculty of Computing and Technology",
    link: { href: "https://fct.kln.ac.lk/", label: "Visit website" },
    image: "/experience/kelaniya-dark.jpg",
    bg: "linear-gradient(209deg, #EEF3FE 4%, #DFEAFF 100%)",
    ink: "#192967",
  },
  {
    period: "2008 – 2022",
    org: "Isipathana College",
    description: "Completed primary and secondary education, from Grade 1 through the G.C.E. Advanced Level.",
    role: "Grade 01 – A/Ls",
    place: "Colombo 05",
    image: "/experience/isipathana-dark.jpg",
    bg: "linear-gradient(209deg, #ECF7F3 4%, #DDF1E9 100%)",
    ink: "#003936",
  },
];

// Desktop geometry, measured from the reference carousel at 1296px
const COLLAPSED = 306; // width of an upcoming card
const SLIDE_GAP = 24; // gap between slides
const INNER_GAP = 8; // gap between the active card and its media
const EASE = "cubic-bezier(0.79, 0.04, 0.54, 0.96)";
const DURATION = "1000ms";

function Chevron({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden fill="currentColor">
      <path d={dir === "next" ? "M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" : "M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z"} />
    </svg>
  );
}

function Media({ item }: { item: ExperienceItem }) {
  return <img src={item.image} alt="" className="h-full w-full object-cover" loading="lazy" />;
}

function CardText({ item, active }: { item: ExperienceItem; active: boolean }) {
  return (
    <>
      <div>
        <p className="text-sm leading-6 font-medium">{item.period}</p>
        <h3
          className="mt-3 font-normal"
          style={{
            fontSize: active ? 36 : 28,
            lineHeight: active ? "44px" : "36px",
            transition: `font-size ${DURATION} ${EASE}, line-height ${DURATION} ${EASE}`,
          }}
        >
          {item.org}
        </h3>
        <p className="mt-3 text-base leading-7">{item.description}</p>
      </div>

      <div className="mt-6">
        {/* Byline */}
        <p className="text-sm leading-6 font-medium">{item.role}</p>
        {item.place && <p className="text-sm leading-6">{item.place}</p>}

        {item.link && (
          <a
            href={item.link.href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={active ? 0 : -1}
            aria-label={`${item.link.label}: ${item.org}`}
            className={`mt-6 inline-flex h-12 items-center gap-2 rounded-full border border-current px-7 text-base font-medium transition-colors hover:bg-white/50 ${
              active ? "" : "pointer-events-none"
            }`}
          >
            {item.link.label}
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden fill="currentColor">
              <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
            </svg>
          </a>
        )}
      </div>
    </>
  );
}

export default function Experience() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [active, setActive] = useState(0);
  const last = items.length - 1;

  useEffect(() => {
    const el = viewportRef.current;
    const ro = new ResizeObserver(() => el && setWidth(el.clientWidth));
    if (el) ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const go = useCallback((i: number) => setActive(Math.max(0, Math.min(last, i))), [last]);

  // Active card ≈ one third of the row; media fills the rest
  const activeCard = Math.round(Math.min(427, Math.max(300, width * 0.33)));
  const media = Math.max(0, width - activeCard - INNER_GAP);
  const offset = active * (COLLAPSED + SLIDE_GAP);

  return (
    <section data-theme="light" className={`overflow-x-clip bg-[#F8F9FA] ${SECTION_Y} ${SECTION_X}`}>
      <SectionHeading
        title="Where I've studied and worked"
        subtitle="From school in Colombo to university and my first role as a software engineer."
      />

      <div className={`mx-auto max-w-[1296px] ${HEADER_GAP}`}>
        {/* Mobile: stacked cards */}
        <div className="flex flex-col gap-6 md:hidden">
          {items.map((item) => (
            <article key={item.org} style={{ color: item.ink }}>
              <div className="aspect-[3/2] overflow-hidden rounded-3xl">
                <Media item={item} />
              </div>
              <div className="mt-2 flex flex-col justify-between rounded-3xl p-6" style={{ background: item.bg }}>
                <CardText item={item} active />
              </div>
            </article>
          ))}
        </div>

        {/* Desktop: expanding carousel */}
        <div ref={viewportRef} className="relative hidden md:block" style={{ clipPath: "inset(-100vh -100vw -100vh 0)" }}>
          <div
            className="flex h-[574px]"
            style={{ gap: SLIDE_GAP, transform: `translateX(-${offset}px)`, transition: `transform ${DURATION} ${EASE}` }}
          >
            {items.map((item, i) => {
              const isActive = i === active;
              return (
                <div key={item.org} className="flex h-full shrink-0" style={{ color: item.ink }}>
                  <div
                    role={isActive ? undefined : "button"}
                    tabIndex={isActive ? -1 : 0}
                    aria-label={isActive ? undefined : `Show ${item.org}`}
                    onClick={() => !isActive && go(i)}
                    onKeyDown={(e) => {
                      if (!isActive && (e.key === "Enter" || e.key === " ")) {
                        e.preventDefault();
                        go(i);
                      }
                    }}
                    className={`flex h-full shrink-0 flex-col justify-between overflow-hidden rounded-3xl p-6 outline-none focus-visible:ring-2 focus-visible:ring-black ${
                      isActive ? "" : "cursor-pointer hover:brightness-[0.98]"
                    }`}
                    style={{
                      width: isActive ? activeCard : COLLAPSED,
                      background: item.bg,
                      transition: `width ${DURATION} ${EASE}`,
                    }}
                  >
                    <CardText item={item} active={isActive} />
                  </div>
                  <div
                    className="h-full shrink-0 overflow-hidden rounded-3xl"
                    style={{
                      width: isActive ? media : 0,
                      marginLeft: isActive ? INNER_GAP : 0,
                      transition: `width ${DURATION} ${EASE}, margin-left ${DURATION} ${EASE}`,
                    }}
                    aria-hidden
                  >
                    <div className="h-full" style={{ width: media || "100%" }}>
                      <Media item={item} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Controls: joined prev/next pill and a progress line */}
          <div className="mt-6 flex items-center gap-6">
            <div className="flex overflow-hidden rounded-full">
              <button
                type="button"
                onClick={() => go(active - 1)}
                disabled={active === 0}
                aria-label="Previous"
                className="grid h-12 w-12 place-items-center bg-[#EEEAF5] text-[#202124] transition-colors hover:bg-[#E2DBEF] disabled:cursor-default disabled:text-[#202124]/30 disabled:hover:bg-[#EEEAF5]"
              >
                <Chevron dir="prev" />
              </button>
              <button
                type="button"
                onClick={() => go(active + 1)}
                disabled={active === last}
                aria-label="Next"
                className="grid h-12 w-12 place-items-center border-l border-white bg-[#EEEAF5] text-[#202124] transition-colors hover:bg-[#E2DBEF] disabled:cursor-default disabled:text-[#202124]/30 disabled:hover:bg-[#EEEAF5]"
              >
                <Chevron dir="next" />
              </button>
            </div>
            <div className="relative h-0.5 w-[294px] rounded-full bg-black/10">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-black"
                style={{ width: `${((active + 1) / items.length) * 100}%`, transition: `width ${DURATION} ${EASE}` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
