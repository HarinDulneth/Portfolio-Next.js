"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

/*
 * Looping intro animation for the About band, in the spirit of the reference
 * promo: a glowing glyph morphs from step to step while a label chip underneath
 * names the task. The steps follow a piece of work from idea to production.
 */

const STEP_MS = 2400;
const MORPH = "cubic-bezier(0.2, 0.9, 0.3, 1.15)"; // slight overshoot, like a spring

type Step = { label: string; glow: string; glyph: React.ReactNode };

const S = { fill: "none", stroke: "url(#intro-ink)", strokeWidth: 5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const STEPS: Step[] = [
  {
    label: "Let's build!",
    glow: "#FF6082",
    // Sparkle
    glyph: <path d="M48 8c2.5 18 9.5 25.5 32 32-22.5 6.5-29.5 14-32 32-2.5-18-9.5-25.5-32-32 22.5-6.5 29.5-14 32-32Z" fill="url(#intro-ink)" />,
  },
  {
    label: "Designing the API",
    glow: "#E52592",
    // Code brackets
    glyph: (
      <g {...S}>
        <path d="M32 24 12 44l20 20M64 24l20 20-20 20" />
        <path d="M54 18 42 70" />
      </g>
    ),
  },
  {
    label: "Training a model",
    glow: "#12B5CB",
    // Small neural network
    glyph: (
      <g>
        <g stroke="url(#intro-ink)" strokeWidth="3.5" opacity="0.7">
          <path d="M18 26 48 16M18 26l30 28M18 62l30-46M18 62l30-8M48 16l30 28M48 54l30-10M48 72l30-28M18 26l30 46M18 62l30 10" />
        </g>
        <g fill="url(#intro-ink)">
          <circle cx="18" cy="26" r="8" />
          <circle cx="18" cy="62" r="8" />
          <circle cx="48" cy="16" r="7" />
          <circle cx="48" cy="54" r="7" />
          <circle cx="48" cy="72" r="6" />
          <circle cx="78" cy="44" r="9" />
        </g>
      </g>
    ),
  },
  {
    label: "Shipping to production",
    glow: "#FA903E",
    // Stacked layers
    glyph: (
      <g {...S}>
        <path d="M48 12 84 30 48 48 12 30Z" />
        <path d="M12 46 48 64 84 46" />
        <path d="M12 62 48 80 84 62" strokeWidth="9" />
      </g>
    ),
  },
  {
    label: "Merging a pull request",
    glow: "#FF6082",
    // Git branch
    glyph: (
      <g>
        <g {...S}>
          <path d="M28 20v56" />
          <path d="M68 32c0 22-40 16-40 40" />
        </g>
        <g fill="url(#intro-ink)">
          <circle cx="28" cy="16" r="9" />
          <circle cx="28" cy="80" r="9" />
          <circle cx="68" cy="26" r="9" />
        </g>
      </g>
    ),
  },
  {
    label: "All tests passed",
    glow: "#12B5CB",
    // Check
    glyph: (
      <g {...S} strokeWidth="6">
        <circle cx="48" cy="46" r="34" strokeWidth="5" />
        <path d="m32 47 11 11 21-23" />
      </g>
    ),
  },
];

export default function IntroAnimation() {
  const rootRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const [widths, setWidths] = useState<number[]>([]);

  // Respect reduced motion: show the first step, still
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  // Only run while on screen
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % STEPS.length), STEP_MS);
    return () => window.clearInterval(id);
  }, [playing, visible]);

  // Chip widths per label, so the chip can animate its width between steps
  useLayoutEffect(() => {
    const el = measureRef.current;
    if (el) setWidths([...el.children].map((c) => (c as HTMLElement).offsetWidth));
  }, []);

  const current = STEPS[step];

  return (
    <div ref={rootRef} className="relative mx-auto aspect-[503/290] w-full max-w-[503px] select-none">
      <svg width="0" height="0" className="absolute" aria-hidden>
        <defs>
          <linearGradient id="intro-ink" x1="0" y1="0" x2="96" y2="96" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#C58AF9" />
            <stop offset="0.45" stopColor="#F882C0" />
            <stop offset="0.75" stopColor="#FCAD70" />
            <stop offset="1" stopColor="#78D9EC" />
          </linearGradient>
        </defs>
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center" aria-hidden>
        {/* Glyph stage with a soft glow that shifts colour per step */}
        <div className="relative h-24 w-24 md:h-28 md:w-28">
          <div
            className="absolute -inset-10 rounded-full opacity-45 blur-[44px] transition-[background-color] duration-700"
            style={{ backgroundColor: current.glow }}
          />
          {STEPS.map((s, i) => {
            const on = i === step;
            return (
              <svg
                key={s.label}
                viewBox="0 0 96 96"
                className="absolute inset-0 h-full w-full"
                style={{
                  opacity: on ? 1 : 0,
                  transform: on ? "scale(1) rotate(0deg)" : "scale(0.4) rotate(-25deg)",
                  filter: on ? "blur(0px)" : "blur(6px)",
                  transition: `opacity 0.45s ease, transform 0.7s ${MORPH}, filter 0.45s ease`,
                }}
              >
                {s.glyph}
              </svg>
            );
          })}
        </div>

        {/* Label chip */}
        <div
          className="relative mt-6 h-12 overflow-hidden rounded-full border border-white/15 bg-white/[0.08] backdrop-blur-sm"
          style={{ width: widths[step] ? widths[step] : "auto", transition: `width 0.5s ${MORPH}` }}
        >
          {STEPS.map((s, i) => (
            <span
              key={s.label}
              className="absolute inset-0 flex items-center justify-center px-6 text-lg leading-7 whitespace-nowrap text-white"
              style={{
                opacity: i === step ? 1 : 0,
                transform: `translateY(${i === step ? 0 : i < step ? -14 : 14}px)`,
                transition: "opacity 0.35s ease, transform 0.45s ease",
              }}
            >
              {s.label}
            </span>
          ))}
        </div>
      </div>

      {/* Hidden copies to measure chip widths */}
      <div ref={measureRef} className="pointer-events-none invisible absolute top-0 left-0 flex flex-col" aria-hidden>
        {STEPS.map((s) => (
          <span key={s.label} className="inline-block w-max border px-6 text-lg leading-7 whitespace-nowrap">
            {s.label}
          </span>
        ))}
      </div>

      {/* Pause / play, like the reference's ambient-video control */}
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? "Pause animation" : "Play animation"}
        className="absolute right-0 bottom-0 grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
          <path d={playing ? "M6 19h4V5H6v14zm8-14v14h4V5h-4z" : "M8 5v14l11-7z"} />
        </svg>
      </button>
    </div>
  );
}
