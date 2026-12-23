"use client";

import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import AgentLoop from "@/app/components/ui/agent-loop";
import { HEADER_BUTTON_ON_DARK, SECTION_X } from "@/app/components/ui/section-heading";

interface FocusCard {
  text: string;
  image: string;
  href: string;
}

// Three focus areas, written like the reference cards: one sentence each, opening with a verb
const CARDS: FocusCard[] = [
  {
    text: "Explore my AI and machine learning work, from PyTorch models to LLM-powered apps",
    image: "/about/ai.jpg",
    href: "https://github.com/HarinDulneth?tab=repositories",
  },
  {
    text: "See how I design, build and ship production-grade software as an engineer at Codimite",
    image: "/about/production.jpg",
    href: "https://github.com/harin-dulneth-codimite",
  },
  {
    text: "Learn how I keep releases reliable with Git, Docker and CI/CD pipelines",
    image: "/about/devops.jpg",
    href: "https://github.com/harin-dulneth-codimite",
  },
];

/** Arrow-outward glyph used by the reference cards (24px) */
function ArrowOutward() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden fill="currentColor">
      <path d="M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z" />
    </svg>
  );
}

export default function About() {
  // Cards fade up one after another the first time they scroll into view (1s, staggered 0.3s)
  const listRef = useRef<HTMLUListElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(list);
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* Focus cards (reference colours: white cards, #DADCE0 border, #202124 text, black arrow) */}
      <div data-theme="light" className={`bg-white pt-[60px] pb-[60px] lg:pt-[72px] lg:pb-20 ${SECTION_X}`}>
        <ul ref={listRef} className="mx-auto grid max-w-[1296px] gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-16">
          {CARDS.map((card, i) => (
            <li
              key={card.image}
              style={{
                opacity: shown ? 1 : 0,
                transform: shown ? "none" : "translateY(60px)",
                transition: `opacity 1s ease-in-out ${0.3 * (i + 1)}s, transform 1s ease-in-out ${0.3 * (i + 1)}s`,
              }}
            >
              <a
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col overflow-hidden rounded-lg bg-white outline-none transition-shadow duration-300 hover:shadow-[0_4px_16px_rgba(60,64,67,0.08),0_16px_40px_-8px_rgba(60,64,67,0.16)] focus-visible:shadow-[0_0_0_2px_#000]"
              >
                {/* 1px border that fades out on hover, as on the reference */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-10 rounded-lg border border-[#DADCE0] transition-colors duration-300 group-hover:border-transparent"
                />
                <div className="aspect-[389/218] overflow-hidden rounded-t-lg">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col px-6 pt-6 pb-8">
                  <p className="text-xl leading-7 font-normal text-[#202124]">{card.text}</p>
                  <span className="mt-auto self-end pt-[15px] text-black">
                    <ArrowOutward />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Introduction (reference: black promo with text on the left and an animation on the right) */}
      <div className={`bg-black py-[92px] lg:py-[120px] ${SECTION_X}`}>
        <div className="mx-auto grid max-w-[1070px] items-center gap-12 md:grid-cols-2 md:gap-16">
          <div className="md:max-w-[503px]">
            <h2 className="text-balance text-[28px] leading-9 font-normal tracking-[-0.5px] text-white sm:text-[40px] sm:leading-[48px] lg:text-[48px] lg:leading-[56px]">
              Turning AI ideas into production software
            </h2>
            <p className="mt-4 text-base leading-6 text-white md:text-lg md:leading-7">
              I&apos;m Harin Dulneth, a Computer Science undergraduate specialising in AI and an Associate Software
              Engineer at Codimite. I enjoy working with a team to solve complex problems and ship reliable products.
            </p>
            <div className="mt-6">
              <a href="/Harin_Dulneth.pdf" download="Harin_Dulneth_CV.pdf" className={`group ${HEADER_BUTTON_ON_DARK}`}>
                Download my CV
                {/* The download arrow drops in on hover (or keyboard focus): the slot opens, then the arrow
                    slides down into it. -ml-2 cancels the button's gap while the slot is closed */}
                <span
                  aria-hidden
                  className="-ml-2 flex w-0 overflow-hidden transition-[width,margin] duration-300 ease-out group-hover:ml-0 group-hover:w-4 group-focus-visible:ml-0 group-focus-visible:w-4 motion-reduce:transition-none"
                >
                  <Download className="h-4 w-4 shrink-0 -translate-y-2 opacity-0 transition duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-hover:delay-75 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none" />
                </span>
              </a>
            </div>
          </div>

          <div className="h-[280px] md:h-[320px]">
            <AgentLoop />
          </div>
        </div>
      </div>
    </>
  );
}
