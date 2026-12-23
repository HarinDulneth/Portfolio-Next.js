"use client";

import React, { useEffect, useRef, useState } from "react";
import { CARD_VIEWBOX, DevCardArt, DevCardDefs } from "./dev-card";

/*
 * Loading screen in the hero's style: the pale blue page with the black developer card in the
 * middle, scanning while the site loads (the contactless waves light up, then a scan line sweeps
 * down the card and lights its plus grid), over a thin bar in the headline's gradient.
 *
 * When the page is ready, the card finishes its scan, glides to its place in the hero and the
 * screen fades away around it, so the card simply stays where it lands. If the hero card is not
 * fully on screen (say the page was reloaded further down) or the visitor prefers reduced motion,
 * the screen just fades. Styles are in globals.css ("Preloader").
 */

/** Length of the scan loop (globals.css, .pre-beam), in ms */
const CYCLE = 1600;
/** Within each cycle, nothing on the card is lit from REST_FROM until REST_TO into the next one */
const REST_FROM = 1320;
const REST_TO = 60;
/** Aim for the middle of that quiet spell */
const REST_AIM = 1450;
/** Stop waiting for fonts and images after this long */
const MAX_WAIT = 6000;

/** Milliseconds until the card is at rest after at least one whole scan */
function msToRest(card: HTMLElement | null, elapsed: number) {
  const anim = card?.querySelector(".pre-beam")?.getAnimations?.()[0];
  const time = Number(anim?.currentTime);
  if (!anim || !Number.isFinite(time)) return Math.max(0, 2000 - elapsed);
  const scanned = time - Number(anim.effect?.getTiming().delay ?? 0); // since the first scan began
  const into = ((scanned % CYCLE) + CYCLE) % CYCLE;
  if (scanned >= REST_FROM && (into >= REST_FROM || into < REST_TO)) return 0;
  const cycle = Math.max(1, Math.ceil((scanned - REST_AIM) / CYCLE) + 1);
  return (cycle - 1) * CYCLE + REST_AIM - scanned;
}

/** Where the hero card is on screen: same maths as the hero SVG (1440 × 780, xMidYMin slice) */
function heroCardRect() {
  const art = document.querySelector<HTMLElement>(".hero-art");
  if (!art) return null;
  const r = art.getBoundingClientRect();
  if (!r.width || !r.height) return null;
  const s = Math.max(r.width / 1440, r.height / 780);
  return {
    left: r.left + (r.width - 1440 * s) / 2 + 605 * s,
    top: r.top + 33 * s,
    width: 229 * s,
    height: 366 * s,
  };
}

type Phase = "loading" | "landing" | "leaving";

const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const completed = useRef(false);
  const [phase, setPhase] = useState<Phase>("loading");

  const complete = () => {
    if (completed.current) return;
    completed.current = true;
    onComplete();
  };

  useEffect(() => {
    let cancelled = false;
    let left = false;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(() => !cancelled && fn(), ms));
    };
    const start = performance.now();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const leave = () => {
      if (left) return;
      left = true;
      setPhase("leaving");
      later(complete, 800); // in case the fade's transitionend never comes (a background tab, say)
    };

    const land = () => {
      // Run the bar to the end; it then fades (CSS)
      const fill = fillRef.current;
      fill?.animate([{ transform: getComputedStyle(fill).transform }, { transform: "scaleX(1)" }], {
        duration: 250,
        easing: "ease-out",
        fill: "forwards",
      });
      setPhase("landing");

      const card = cardRef.current;
      const from = card?.getBoundingClientRect();
      const to = heroCardRect();
      const onScreen =
        to !== null &&
        to.top >= 0 &&
        to.left >= 0 &&
        to.top + to.height <= window.innerHeight &&
        to.left + to.width <= window.innerWidth;
      if (!card || !from || !to || !onScreen || reduceMotion) {
        later(leave, 400);
        return;
      }

      const dx = to.left + to.width / 2 - (from.left + from.width / 2);
      const dy = to.top + to.height / 2 - (from.top + from.height / 2);
      const scale = to.width / from.width;
      const glide = card.animate(
        [{ transform: "none" }, { transform: `translate(${dx}px, ${dy}px) scale(${scale})` }],
        { duration: 750, delay: 200, easing: "cubic-bezier(0.3, 0, 0.2, 1)", fill: "forwards" }
      );
      const landed = () => {
        if (cancelled || left) return;
        // The hero shows its own card at once (no rise) under this one, so the hand-over is invisible
        document.documentElement.dataset.heroCard = "landed";
        leave();
      };
      glide.finished.then(landed, landed);
      later(landed, 1300); // in case the animation never reports back
    };

    const pageLoaded =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) => window.addEventListener("load", () => resolve(), { once: true }));
    const fontsLoaded = document.fonts ? document.fonts.ready.then(() => undefined) : Promise.resolve();
    const timeout = new Promise<void>((resolve) => later(resolve, MAX_WAIT));

    Promise.race([Promise.all([pageLoaded, fontsLoaded]), timeout]).then(() => {
      if (cancelled) return;
      later(land, msToRest(cardRef.current, performance.now() - start));
    });

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
    // Runs once: the loader only ever plays on the first load
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className={phase === "loading" ? "preloader" : `preloader is-${phase}`}
      onTransitionEnd={(e) => {
        if (phase === "leaving" && e.target === e.currentTarget && e.propertyName === "opacity") complete();
      }}
      role="status"
    >
      <span className="sr-only">Loading Harin Dulneth&apos;s portfolio</span>
      <div className="preloader-stack" aria-hidden>
        <div ref={cardRef} className="preloader-card">
          <svg viewBox={CARD_VIEWBOX} fill="none" stroke="none" focusable="false">
            <defs>
              <DevCardDefs prefix="pre" />
            </defs>
            <DevCardArt prefix="pre" />
          </svg>
        </div>
        <div className="preloader-bar">
          <span ref={fillRef} className="preloader-bar-fill" />
        </div>
      </div>
    </div>
  );
};

export default Preloader;
