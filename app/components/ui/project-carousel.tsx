"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

export interface CarouselProject {
  name: string;
  tagline: string;
  description: string;
  image: string;
  imagePosition?: string;
  sourceUrl: string;
}

/**
 * Horizontal project rail. One card is expanded at a time to show the details
 * beside its image; the next/previous buttons (or clicking a collapsed card)
 * move the expansion. On small screens the cards stack with details always
 * visible.
 */
export default function ProjectCarousel({ projects }: { projects: CarouselProject[] }) {
  const [active, setActive] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  const go = (next: number) => {
    const i = Math.max(0, Math.min(projects.length - 1, next));
    setActive(i);

    // Scroll to where card i will sit once the layout settles. Only one card is
    // ever expanded, so every card before i ends up collapsed: its offset is
    // i × (collapsed width + gap). Scrolling straight there runs alongside the
    // width animation instead of snapping after it.
    const rail = railRef.current;
    const collapsed = imageRef.current?.offsetWidth ?? 338;
    if (!rail) return;
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 32;
    rail.scrollTo({ left: i * (collapsed + gap), behavior: "smooth" });
  };

  return (
    <div>
      <div className="relative">
      <div
        ref={railRef}
        className="flex flex-col gap-6 md:flex-row md:gap-8 md:overflow-x-auto md:px-[max(40px,calc((100vw-1296px)/2))] md:pb-4 [&::-webkit-scrollbar]:hidden"
        style={{ scrollbarWidth: "none" }}
        role="list"
        aria-label="Projects"
      >
        {projects.map((p, i) => {
          const isActive = i === active;
          return (
            <article
              key={p.name}
              role="listitem"
              tabIndex={0}
              aria-expanded={isActive}
              aria-label={`${p.name}: ${p.tagline}`}
              onClick={() => !isActive && go(i)}
              onKeyDown={(e) => {
                if (!isActive && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  go(i);
                }
              }}
              className={`mx-6 flex shrink-0 flex-col overflow-hidden rounded-3xl border border-black/10 bg-white outline-none transition-[width,box-shadow] duration-500 ease-[cubic-bezier(0.2,0,0,1)] focus-visible:ring-2 focus-visible:ring-black md:mx-0 md:h-[606px] md:flex-row md:rounded-[30px] ${
                isActive
                  ? "md:w-[min(840px,calc(100vw-6rem))] md:shadow-[0_1px_3px_rgba(0,0,0,0.08),0_8px_24px_rgba(0,0,0,0.06)]"
                  : "md:w-[300px] md:cursor-pointer lg:w-[338px]"
              }`}
            >
              {/* Image panel keeps the same width collapsed or expanded */}
              <div
                ref={i === 0 ? imageRef : undefined}
                className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#F3F3F7] md:aspect-auto md:h-full md:w-[300px] lg:w-[338px]">
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 338px"
                  className={`object-cover transition-transform duration-700 ${isActive ? "md:scale-[1.04]" : ""}`}
                  style={{ objectPosition: p.imagePosition }}
                />
                {/* Name tag on collapsed cards */}
                <div
                  className={`absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-black/75 via-black/30 to-transparent p-6 pt-16 text-white transition-opacity duration-300 md:block ${
                    isActive ? "md:opacity-0" : "md:opacity-100"
                  }`}
                >
                  <p className="text-2xl leading-8 font-medium">{p.name}</p>
                  <p className="mt-1 text-sm leading-5 text-white/85">{p.tagline}</p>
                </div>
              </div>

              {/* Details panel */}
              <div
                className={`flex min-w-0 flex-1 flex-col justify-center p-7 sm:p-8 md:w-[500px] md:flex-none md:p-12 md:transition-opacity ${
                  isActive ? "md:opacity-100 md:duration-300 md:delay-200" : "md:pointer-events-none md:opacity-0 md:duration-100"
                }`}
              >
                <h3 className="text-[28px] leading-9 font-normal tracking-[-0.25px] text-[#202124] md:text-4xl md:leading-[44px]">
                  {p.name}
                </h3>
                <p className="mt-2 text-lg leading-7 text-[#5F6368]">{p.tagline}</p>
                <p className="mt-4 text-base leading-6 text-[#3C4043]">{p.description}</p>
                <div className="mt-8">
                  <a
                    href={p.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isActive ? 0 : -1}
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-black px-6 text-base font-medium text-white transition-colors hover:bg-[#3C4043]"
                  >
                    Source code
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Prev / next: Google-style floating buttons (desktop) */}
      <CarouselButton direction="prev" hidden={active === 0} onClick={() => go(active - 1)} />
      <CarouselButton
        direction="next"
        hidden={active === projects.length - 1}
        onClick={() => go(active + 1)}
      />
      </div>

      {/* Progress: thin pills on a 48px pitch (like the reference dots); the card in view gets a wider one */}
      <div className="mt-9 hidden items-center justify-center md:flex">
        {projects.map((p, i) => (
          <button
            key={p.name}
            type="button"
            onClick={() => go(i)}
            aria-label={`Show ${p.name}`}
            aria-current={i === active || undefined}
            className="group grid h-12 w-12 place-items-center outline-none"
          >
            <span
              className={`block h-[3px] rounded-full transition-[width,background-color] duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-focus-visible:ring-2 group-focus-visible:ring-black group-focus-visible:ring-offset-2 ${
                i === active ? "w-8 bg-[#202124]" : "w-3 bg-[#DADCE0] group-hover:bg-[#BDC1C6]"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Matches the carousel arrows on about.google: a 64px white circle at 75%
 * opacity with a black 32px chevron, a soft grey shadow on hover and a 2px blue
 * black ring on focus. Hidden (faded out) at either end of the rail.
 */
function CarouselButton({
  direction,
  hidden,
  onClick,
}: {
  direction: "prev" | "next";
  hidden: boolean;
  onClick: () => void;
}) {
  const isNext = direction === "next";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={hidden}
      aria-label={isNext ? "Next project" : "Previous project"}
      className={`absolute top-[271px] z-10 hidden h-16 w-16 place-items-center rounded-[34px] border-2 border-transparent bg-white text-black opacity-75 outline-none transition-opacity duration-250 hover:shadow-[0_1px_2px_0_rgba(60,64,67,0.3),0_1px_3px_1px_rgba(60,64,67,0.15)] focus-visible:shadow-[0_0_0_2px_#000] md:grid ${
        isNext ? "right-8" : "left-8"
      } ${hidden ? "pointer-events-none md:opacity-0" : ""}`}
    >
      <svg width="32" height="32" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        <path
          d={isNext ? "M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" : "M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z"}
        />
      </svg>
    </button>
  );
}
