"use client";

import React, { useEffect, useRef } from "react";
import { usePreloaderDone } from "./page-wrapper";
import { DevCardArt, DevCardDefs } from "./dev-card";

/*
 * Line-art scene under the hero headline: a black developer card in the centre, a phone on each
 * side (one typing code, one showing a chat), both charging from one cable that comes up from the
 * bottom centre and splits in two, and a to-go coffee cup on each outer edge. Drawn in a
 * 1440 × 780 box with room to spare at the bottom, so nothing is cut off at the end of the hero.
 *
 * Once the preloader has gone, the strokes draw themselves in and the card rises. Then, on loops:
 * wisps of steam grow up out of the cups, rise and fade; the card's contactless waves light up one
 * after another and a scan line sweeps down the card, lighting the plus grid as it passes; the left
 * phone types code; the right phone shows a short chat; both charging plugs are pulled out and
 * pushed back in together. The card floats, and while the page scrolls the side objects drift up a
 * little.
 *
 * The card is shared with the preloader (dev-card.tsx): the preloader's copy glides into this
 * one's place, and then this card shows at once instead of rising.
 *
 * Narrow screens: below 1024px the cups are hidden; below 640px the phones tuck in behind the
 * card so the whole group fits the width, and the cable's branches get shorter to match. Styles
 * live in globals.css ("Hero").
 */

/** CSS custom properties for the animation timings */
const vars = (v: Record<string, string | number>) => v as React.CSSProperties;

const roundRect = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;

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

/* ---------- Charging cable (bottom centre to both phones) ---------- */

/*
 * One lead comes up from the bottom centre into a Y-splitter, and from there a branch runs up to a
 * USB-C plug in the bottom of each phone. On a loop both plugs together slide out of their ports,
 * drop and tilt (the wires bend behind them), settle, line up under the ports again and are pushed
 * back in. A bolt shows in each phone's status bar while it is plugged in. SVG animation (SMIL)
 * moves the plugs and reshapes their wires in step: HeroIllustration restarts its clock when the
 * scene starts, and stops it for reduced motion. Each side is drawn for the left phone and
 * mirrored across x = 720 for the right one.
 */

const PORT_Y = 540; // bottom edge of both phones
const PORT_X = 447.5; // middle of the left phone
const PORT_X_NARROW = PORT_X + 95; // below 640px the phones tuck in by 95 (globals.css)
const SPLITTER = { x: 706, y: 694, w: 28, h: 32 };
const BOOT = 54; // from the port to the end of the plug, where the wire comes out

/** A plug's place against plugged in (tilt in degrees), and how far the middle of its wire gives */
type Pose = { dx: number; dy: number; tilt: number; slack: [number, number] };
const PLUGGED: Pose = { dx: 0, dy: 0, tilt: 0, slack: [0, 0] };
const CLEAR: Pose = { dx: 0, dy: 14, tilt: 0, slack: [-2, 3] }; // straight under the port, tip just out
const PULLED: Pose = { dx: -4.5, dy: 30, tilt: -11, slack: [-5, 6] }; // dropped and tilted
const HANGING: Pose = { dx: -3, dy: 27, tilt: -7, slack: [-4, 5] }; // settled

const CYCLE = 7; // seconds
const OUT = 2.8; // when the plug starts to come out
const IN = 5.95; // when it is back in
const LINEAR = "0 0 1 1";
/** One cycle: where the plug is at each time, and the easing on the way there */
const STEPS = [
  { at: 0, pose: PLUGGED, ease: "" },
  { at: OUT, pose: PLUGGED, ease: LINEAR }, // charging
  { at: OUT + 0.25, pose: CLEAR, ease: "0.5 0 0.9 0.6" }, // slides out of the port, speeding up
  { at: OUT + 0.65, pose: PULLED, ease: "0.1 0.56 0.4 1" }, // free of it: drops and tilts
  { at: OUT + 1.15, pose: HANGING, ease: "0.4 0 0.4 1" }, // settles
  { at: IN - 0.75, pose: HANGING, ease: LINEAR },
  { at: IN - 0.3, pose: CLEAR, ease: "0.4 0 0.2 1" }, // lines up under the port
  { at: IN, pose: PLUGGED, ease: "0.5 0 0.8 0.7" }, // pushed in, ending with a click
  { at: CYCLE, pose: PLUGGED, ease: LINEAR },
];
const BEGIN = "1.2s"; // after the scene starts

/** Rounded, for shorter path strings */
const n = (v: number, digits = 1) => +v.toFixed(digits);
const keyTimes = (times: number[]) => times.map((t) => n(t / CYCLE, 4)).join(";");

/** SMIL timing shared by both plugs and both wires, so they all move together */
const LOOP = {
  dur: `${CYCLE}s`,
  begin: BEGIN,
  repeatCount: "indefinite",
  calcMode: "spline",
  keyTimes: keyTimes(STEPS.map((s) => s.at)),
  keySplines: STEPS.slice(1)
    .map((s) => s.ease)
    .join(";"),
};

/**
 * The wire from the splitter up to a plug, in one pose: it leaves the splitter going up, runs level
 * for a moment and turns up into the end of the plug along the plug's axis, so when the plug tilts
 * the wire bends to follow it
 */
function branchPath(portX: number, { dx, dy, tilt, slack }: Pose) {
  const a = (tilt * Math.PI) / 180;
  const ux = -Math.sin(a); // along the plug, towards its wire end
  const uy = Math.cos(a);
  // The wire ends 3 inside the plug's boot, which covers the join
  const ex = portX + dx + ux * (BOOT - 3);
  const ey = PORT_Y + dy + uy * (BOOT - 3);
  const sx = SPLITTER.x + 8;
  const sy = SPLITTER.y + 4;
  const span = sx - portX;
  const mx = portX + 0.57 * span + slack[0];
  const my = 652 + slack[1];
  return (
    `M${sx} ${sy}C${sx} ${sy - 30} ${n(mx + 0.19 * span)} ${my} ${n(mx)} ${my}` +
    `C${n(mx - 0.26 * span)} ${my} ${n(ex + ux * 46)} ${n(ey + uy * 46)} ${n(ex)} ${n(ey)}`
  );
}

/** A wire, drawn as a tube: a wide line-coloured stroke with a core in the page colour (globals.css) */
function Wire({ d, delay, animate }: { d: string; delay: number; animate?: React.SVGProps<SVGAnimateElement> }) {
  return (
    <>
      {["hero-wire", "hero-wire-core"].map((c) => (
        <path key={c} d={d} pathLength={1} className={`hero-draw ${c}`} style={vars({ "--d": `${delay}s` })}>
          {animate && <animate attributeName="d" {...animate} />}
        </path>
      ))}
    </>
  );
}

function Branch({ portX, delay }: { portX: number; delay: number }) {
  return (
    <Wire
      d={branchPath(portX, PLUGGED)}
      animate={{ values: STEPS.map((s) => branchPath(portX, s.pose)).join(";"), ...LOOP }}
      delay={delay}
    />
  );
}

/** USB-C plug: metal tip, body and boot, turning about the port. While it is in, the tip is hidden in the phone */
function Plug({ portX, delay }: { portX: number; delay: number }) {
  return (
    <g clipPath="url(#hero-port-clip)">
      <g transform={`translate(${portX} ${PORT_Y})`} fill="#F4F9FF">
        <animateTransform
          attributeName="transform"
          type="translate"
          values={STEPS.map(({ pose }) => `${portX + pose.dx} ${PORT_Y + pose.dy}`).join(";")}
          {...LOOP}
        />
        <animateTransform
          attributeName="transform"
          type="rotate"
          additive="sum"
          values={STEPS.map(({ pose }) => pose.tilt).join(";")}
          {...LOOP}
        />
        {/* The tip's sides run on into the body, which covers them, so they meet its rounded corners */}
        <Line d="M-9 2V-9a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3V2" delay={delay} />
        <Line d={`M-7 40-4.5 ${BOOT}h9L7 40`} delay={delay + 0.15} />
        <Line d={roundRect(-13, 0, 26, 40, 6)} delay={delay} />
      </g>
    </g>
  );
}

/** Charging bolt in the phone's status bar: off as the plug comes out, on again just after it clicks in */
function ChargeBolt({ x }: { x: number }) {
  const cx = x + 188;
  const cy = 200;
  return (
    <g className="hero-charge" fill="#8B9094" stroke="none">
      <path d={`M${cx + 2} ${cy - 8}L${cx - 5} ${cy + 1}H${cx}L${cx - 2} ${cy + 8}L${cx + 5} ${cy - 1}H${cx}Z`}>
        <animate
          attributeName="opacity"
          values="1;1;0;0;1;1"
          keyTimes={keyTimes([0, OUT, OUT + 0.2, IN + 0.15, IN + 0.35, CYCLE])}
          dur={LOOP.dur}
          begin={BEGIN}
          repeatCount="indefinite"
        />
      </path>
    </g>
  );
}

/** The lead from the bottom (it starts past the edge, so the scroll drift never shows its end), the branches and the splitter */
function Cable() {
  const branches = (portX: number) => (
    <>
      <Branch portX={portX} delay={1.3} />
      <g transform="translate(1440 0) scale(-1 1)">
        <Branch portX={portX} delay={1.3} />
      </g>
    </>
  );
  return (
    <>
      <Wire d={`M720 860V${SPLITTER.y + SPLITTER.h - 4}`} delay={0.8} />
      <g className="hero-cable-wide">{branches(PORT_X)}</g>
      <g className="hero-cable-narrow">{branches(PORT_X_NARROW)}</g>
      <g fill="#F4F9FF">
        <Line d={roundRect(SPLITTER.x, SPLITTER.y, SPLITTER.w, SPLITTER.h, 7)} delay={1.2} />
      </g>
    </>
  );
}

/* ---------- Developer card (centre) ---------- */

function DevCard() {
  return (
    <g className="hero-rise">
      <g className="hero-bob" stroke="none">
        <DevCardArt prefix="hero" />
      </g>
    </g>
  );
}

export default function HeroIllustration() {
  const ready = usePreloaderDone();
  const ref = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // The plugs run on the SVG's own animation clock: start it over when the scene starts, so the first
  // unplug comes after the cable has drawn itself in. With reduced motion the plugs stay in.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !ready) return;
    svg.setCurrentTime(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) svg.pauseAnimations();
  }, [ready]);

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
        ref={svgRef}
        viewBox="0 0 1440 780"
        preserveAspectRatio="xMidYMin slice"
        className="absolute inset-0 h-full w-full"
        fill="none"
        stroke="#8B9094"
        focusable="false"
      >
        <defs>
          <DevCardDefs prefix="hero" />
          {/* Hides whatever of a plug is above the phones' bottom edge, i.e. the tip while it is in the port */}
          <clipPath id="hero-port-clip">
            <rect x="-2000" y={PORT_Y + 1} width="5440" height="600" />
          </clipPath>
        </defs>

        {/* Cups: drawn a shade lighter, like the outer objects on the reference */}
        <g className="hero-cups hero-par" stroke="#9A9FA3" style={vars({ "--k": 30 })}>
          <Cup delay={0.6} />
          <g transform="translate(1440 0) scale(-1 1)">
            <Cup delay={0.7} />
          </g>
        </g>

        {/* Phones, charging from one cable that splits in two */}
        <g className="hero-par" style={vars({ "--k": 60 })}>
          <Cable />
          <g className="hero-shift-l">
            <PhoneFrame x={335} delay={0.3} />
            <CodeLines x={335} />
            <ChargeBolt x={335} />
            <Plug portX={PORT_X} delay={1.6} />
          </g>
          <g className="hero-shift-r">
            <PhoneFrame x={880} delay={0.4} />
            <Chat x={880} />
            <ChargeBolt x={880} />
            <g transform="translate(1440 0) scale(-1 1)">
              <Plug portX={PORT_X} delay={1.6} />
            </g>
          </g>
        </g>

        <DevCard />
      </svg>
    </div>
  );
}
