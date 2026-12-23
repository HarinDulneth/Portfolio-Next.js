"use client";

import { useEffect, useState } from "react";
import { BrainCircuit, Code2, Container, GitMerge, Rocket, ServerCog, type LucideIcon } from "lucide-react";

/*
 * "Agent at work" loop, modelled on the reference promo animation: one glossy,
 * glowing icon at a time with a dark status pill underneath. Each step blurs and
 * scales out while the next one blurs in. Reduced-motion visitors see the first step only.
 */
interface Step {
  icon: LucideIcon;
  label: string;
  /** Two-stop gradient for the icon, in the site's purple family */
  from: string;
  to: string;
}

const STEPS: Step[] = [
  { icon: BrainCircuit, label: "Training a model", from: "#C58AF9", to: "#7BAAF7" },
  { icon: Code2, label: "Writing clean code", from: "#7BAAF7", to: "#5BD1C6" },
  { icon: GitMerge, label: "Reviewing a pull request", from: "#F28BB8", to: "#C58AF9" },
  { icon: ServerCog, label: "Building the API", from: "#5BD1C6", to: "#7BAAF7" },
  { icon: Container, label: "Packaging with Docker", from: "#7BAAF7", to: "#C58AF9" },
  { icon: Rocket, label: "Shipping to production", from: "#F6AEA9", to: "#C58AF9" },
];

const HOLD = 2600; // ms each step stays on screen
const FADE = 600; // ms for the blur cross-fade

export default function AgentLoop() {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let fadeTimer: ReturnType<typeof setTimeout>;
    const tick = setInterval(() => {
      setLeaving(true);
      fadeTimer = setTimeout(() => {
        setIndex((i) => (i + 1) % STEPS.length);
        setLeaving(false);
      }, FADE);
    }, HOLD + FADE);
    return () => {
      clearInterval(tick);
      clearTimeout(fadeTimer);
    };
  }, []);

  const step = STEPS[index];
  const Icon = step.icon;
  const gradientId = "agent-loop-gradient";

  const motion = {
    transition: `opacity ${FADE}ms ease, filter ${FADE}ms ease, transform ${FADE}ms cubic-bezier(0.2, 0, 0, 1)`,
    opacity: leaving ? 0 : 1,
    filter: leaving ? "blur(10px)" : "blur(0px)",
  } as const;

  return (
    <div className="relative flex h-full min-h-[280px] w-full flex-col items-center justify-center" aria-hidden>
      {/* Soft glow behind the icon, tinted by the current step */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-[62%] rounded-full blur-3xl"
        style={{ background: `radial-gradient(circle, ${step.from}55, ${step.to}22 55%, transparent 72%)`, transition: `background ${FADE}ms ease` }}
      />

      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="2" y1="2" x2="22" y2="22">
            <stop offset="0" stopColor={step.from} />
            <stop offset="1" stopColor={step.to} />
          </linearGradient>
        </defs>
      </svg>

      <div style={{ ...motion, transform: leaving ? "scale(0.82)" : "scale(1)" }}>
        <Icon
          className="h-24 w-24 drop-shadow-[0_0_18px_rgba(197,138,249,0.45)] md:h-28 md:w-28"
          strokeWidth={1.6}
          color={`url(#${gradientId})`}
        />
      </div>

      {/* Status pill */}
      <div
        className="relative mt-6 rounded-full border border-white/10 bg-[#1F1F1F]/90 px-6 py-3 text-lg leading-6 text-white/90 shadow-[0_8px_32px_rgba(0,0,0,0.6)] backdrop-blur"
        style={{ ...motion, transform: leaving ? "translateY(6px)" : "translateY(0)" }}
      >
        {step.label}
      </div>
    </div>
  );
}
