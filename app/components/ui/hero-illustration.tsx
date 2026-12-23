"use client";

import React, { useEffect, useRef } from "react";
import { usePreloaderDone } from "./page-wrapper";
import { DevCardArt, DevCardDefs } from "./dev-card";

/*
 * Line-art scene under the hero headline: a black developer card in the centre, a phone on each
 * side (one typing code, one showing a chat), a database under each phone and a to-go coffee cup
 * on each outer edge. Drawn in a 1440 × 780 box with room to spare at the bottom, so nothing is
 * cut off at the end of the hero.
 *
 * Once the preloader has gone, the strokes draw themselves in and the card rises. Then, on loops:
 * wisps of steam grow up out of the cups, rise and fade; the card's contactless waves light up one
 * after another and a scan line sweeps down the card, lighting the plus grid as it passes; the left
 * phone types code; the right phone shows a short chat; dots of data run up from each database to
 * its phone. The card and phones float, and while the page scrolls the side objects drift up a
 * little.
 *
 * The card is shared with the preloader (dev-card.tsx): the preloader's copy glides into this
 * one's place, and then this card shows at once instead of rising.
 *
 * Narrow screens: below 1024px the cups are hidden; below 640px the phones and databases tuck in
 * behind the card so the whole group fits the width. Styles live in globals.css ("Hero").
 */

/** CSS custom properties for the animation timings */
const vars = (v: Record<string, string | number>) => v as React.CSSProperties;

const roundRect = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;

const ellipse = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx} ${cy}A${rx} ${ry} 0 1 0 ${cx + rx} ${cy}A${rx} ${ry} 0 1 0 ${cx - rx} ${cy}Z`;

/** A stroke that draws itself in, starting `delay` seconds after the scene starts */
function Line({ d, delay }: { d: string; delay: number }) {
  return <path d={d} pathLength={1} className="hero-draw" style={vars({ "--d": `${delay}s` })} />;
}

/* ---------- Coffee cups (outer edges) ---------- */

/** Long steam wisps, drawn bottom to top so each one grows up out of the cup */
const STEAM = [
  { d: "M150 314c-16-22-4-40 0-48s16-26 0-48s-14-28 2-46", time: 4.4, offset: 0 },
  { d: "M184 312c-22-26-6-48 0-56s20-30 0-56s-18-34 2-54", time: 5, offset: 1.5 },
  { d: "M218 314c-16-22-4-40 0-48s16-26 0-48s-14-28 2-46", time: 4.2, offset: 2.8 },
];

function Cup({ delay }: { delay: number }) {
  return (
    <g>
      <g className="hero-sway">
        {STEAM.map((s) => (
          <path
            key={s.d}
            d={s.d}
            pathLength={1}
            className="hero-steam"
            style={vars({ "--d": `${delay + 1.2 + s.offset}s`, "--t": `${s.time}s` })}
          />
        ))}
      </g>
      <Line d={roundRect(71, 330, 226, 34, 10)} delay={delay} />
      <Line d="M86 364 112 722h144l26-358" delay={delay + 0.2} />
      <Line d="M95 480h178" delay={delay + 0.55} />
      <Line d="M103 600h162" delay={delay + 0.65} />
    </g>
  );
}

/* ---------- Phones ---------- */

function PhoneFrame({ x, delay }: { x: number; delay: number }) {
  return (
    <>
      <Line d={roundRect(x, 178, 225, 362, 28)} delay={delay} />
      <Line d={roundRect(x + 85, 194, 56, 12, 6)} delay={delay + 0.6} />
      <Line d={`M${x + 77} 522h72`} delay={delay + 0.7} />
    </>
  );
}

/** Left phone: lines of code typing in, as [indent, length] */
const CODE: [number, number][] = [
  [25, 70],
  [43, 104],
  [61, 84],
  [61, 118],
  [43, 58],
  [43, 92],
  [25, 34],
];

function CodeLines({ x }: { x: number }) {
  return (
    <g stroke="#C8CDD3" strokeWidth="6" strokeLinecap="round">
      {CODE.map(([indent, length], i) => (
        <path
          key={i}
          d={`M${x + indent} ${252 + i * 26}h${length}`}
          pathLength={1}
          className="hero-type"
          style={vars({ "--i": i })}
        />
      ))}
    </g>
  );
}

/** Right phone: a short chat; received messages are outlined, sent ones filled */
const CHAT = [
  { x: 25, y: 246, w: 118, sent: false },
  { x: 82, y: 294, w: 118, sent: true },
  { x: 25, y: 342, w: 146, sent: false },
  { x: 112, y: 390, w: 88, sent: true },
];

function Chat({ x }: { x: number }) {
  return (
    <g>
      {CHAT.map((m, i) => (
        <path
          key={i}
          d={roundRect(x + m.x, m.y, m.w, 34, 17)}
          className="hero-chat"
          style={vars({ "--i": i })}
          fill={m.sent ? "#E1E5EA" : "none"}
          stroke={m.sent ? "none" : undefined}
        />
      ))}
    </g>
  );
}

/* ---------- Databases (under the phones) ---------- */

function Database({ cx, delay }: { cx: number; delay: number }) {
  const left = cx - 112;
  const right = cx + 112;
  return (
    <>
      <Line d={ellipse(cx, 626, 112, 24)} delay={delay} />
      <Line d={`M${left} 626V716M${right} 626V716`} delay={delay + 0.25} />
      <Line d={`M${left} 671c0 13 50 24 112 24s112-11 112-24`} delay={delay + 0.4} />
      <Line d={`M${left} 716c0 13 50 24 112 24s112-11 112-24`} delay={delay + 0.5} />
      {/* Data dots running up to the phone */}
      <path d={`M${cx} 594V552`} className="hero-flow" strokeWidth="3" strokeLinecap="round" />
    </>
  );
}

/* ---------- Developer card (centre) ---------- */

function DevCard() {
  return (
    <g className="hero-rise">
      <g className="hero-bob hero-bob--card" stroke="none">
        <DevCardArt prefix="hero" />
      </g>
    </g>
  );
}

export default function HeroIllustration() {
  const ready = usePreloaderDone();
  const ref = useRef<HTMLDivElement>(null);

  // Scroll progress through the scene (0 at the top, 1 once it has scrolled away), read by the CSS
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const end = el.getBoundingClientRect().bottom + window.scrollY;
      const p = Math.min(Math.max(window.scrollY / Math.max(end, 1), 0), 1);
      el.style.setProperty("--hero-p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`hero-art relative mx-auto mt-8 aspect-[620/780] max-h-[560px] w-full max-w-[1440px] overflow-hidden sm:aspect-auto sm:h-[560px] md:mt-10 lg:aspect-[1440/780] lg:h-auto lg:max-h-none ${
        ready ? "is-ready" : ""
      }`}
      aria-hidden
    >
      <svg
        viewBox="0 0 1440 780"
        preserveAspectRatio="xMidYMin slice"
        className="absolute inset-0 h-full w-full"
        fill="none"
        stroke="#8B9094"
        focusable="false"
      >
        <defs>
          <DevCardDefs prefix="hero" />
        </defs>

        {/* Cups: drawn a shade lighter, like the outer objects on the reference */}
        <g className="hero-cups hero-par" stroke="#9A9FA3" style={vars({ "--k": 30 })}>
          <Cup delay={0.6} />
          <g transform="translate(1440 0) scale(-1 1)">
            <Cup delay={0.7} />
          </g>
        </g>

        {/* Phones with a database under each */}
        <g className="hero-par" style={vars({ "--k": 60 })}>
          <g className="hero-shift-l">
            <g className="hero-bob" style={vars({ "--fd": "-1s" })}>
              <PhoneFrame x={335} delay={0.3} />
              <CodeLines x={335} />
            </g>
            <Database cx={447} delay={0.9} />
          </g>
          <g className="hero-shift-r">
            <g className="hero-bob" style={vars({ "--fd": "-4.5s" })}>
              <PhoneFrame x={880} delay={0.4} />
              <Chat x={880} />
            </g>
            <Database cx={993} delay={1.0} />
          </g>
        </g>

        <DevCard />
      </svg>
    </div>
  );
}
