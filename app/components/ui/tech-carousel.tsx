"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { HEADER_GAP, SECTION_X } from "./section-heading";

export interface TechItem {
  name: string;
  category: string;
  /** Short headline that ends with the technology's name */
  headline: string;
  /** Monochrome logo in /public/tech */
  logo: string;
  /** Official site, opened from the card */
  url: string;
  /** Pastel card colour for the category */
  surface: string;
  /** Slightly deeper tone of the same hue, used for the logo shape */
  shape: string;
}

/*
 * Motion, measured from the reference "Quick tips" carousel:
 *  - two rows drift endlessly in opposite directions (~30px/s)
 *  - scrolling the page adds a horizontal parallax (~0.1px per px scrolled)
 *  - hovering or focusing a card pauses the drift, grows the card 36px and fans its
 *    neighbours out (32px, rotated 2deg next to it and 1.5deg beyond), 0.45s ease
 *  - previous/next pause the carousel and glide both rows to the next column,
 *    0.45s cubic-bezier(0.25, 1, 0.5, 1)
 */
const SPEED = 30;
const PARALLAX = 0.1;
const STEP_MS = 450;
const SHIFT = 32;
const TILT_NEAR = 2;
const TILT_FAR = 1.5;
const GROW = 36;
const DIRECTION = [1, -1]; // upper row moves right, lower row moves left
const START = [0.55, 0.15]; // how much of a card each row starts shifted by

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4); // same curve as cubic-bezier(0.25, 1, 0.5, 1)
const mod = (a: number, n: number) => ((a % n) + n) % n;

type Hover = { row: number; index: number } | null;
type Tween = { from: number; to: number; start: number };

function Icon({ d, size = 24 }: { d: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden fill="currentColor">
      <path d={d} />
    </svg>
  );
}

const ICONS = {
  pause: "M6 19h4V5H6v14zm8-14v14h4V5h-4z",
  play: "M8 5v14l11-7z",
  prev: "M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z",
  next: "M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z",
  outward: "M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z",
};

export default function TechCarousel({ rows }: { rows: TechItem[][] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const columnRef = useRef<HTMLDivElement>(null);
  const trackRefs = useRef<(HTMLUListElement | null)[]>([]);

  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState<Hover>(null);

  // Animation state lives in refs so the frame loop never re-renders React
  const pos = useRef(rows.map(() => 0));
  const tweens = useRef<(Tween | null)[]>(rows.map(() => null));
  const geo = useRef({ step: 352, left: 72, start: rows.map(() => 0) });
  const moving = useRef(true);
  const reduced = useRef(false);
  const lastPar = useRef(0);

  // Drift only while playing and nothing is hovered or focused
  useEffect(() => {
    moving.current = playing && hover === null && !reduced.current;
  }, [playing, hover]);

  /** Card spacing and the content column's left edge, used for alignment */
  const measure = useCallback(() => {
    const first = trackRefs.current[0]?.children;
    if (first && first.length > 1) {
      geo.current.step = (first[1] as HTMLElement).offsetLeft - (first[0] as HTMLElement).offsetLeft;
    }
    geo.current.left = columnRef.current?.getBoundingClientRect().left ?? 72;
    const { step, left } = geo.current;
    // Offset each row so the first card sits partly off the content edge, staggered between rows
    geo.current.start = rows.map((_, i) => mod(-(left - START[i] * step), rows[i].length * step));
  }, [rows]);

  /** Current screen-space position of a row: x = -((start - displacement) mod rowLength) */
  const rowX = useCallback((i: number, parallax: number) => {
    const { step, start } = geo.current;
    const length = rows[i].length * step;
    const displacement = DIRECTION[i] * (pos.current[i] + parallax);
    return -mod(start[i] - displacement, length);
  }, [rows]);

  // Frame loop: drift, parallax and tweens, only while the section is on screen
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced.current) setPlaying(false);
    measure();

    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      const parallax = reduced.current ? 0 : -root.getBoundingClientRect().top * PARALLAX;
      lastPar.current = parallax;
      rows.forEach((_, i) => {
        const tween = tweens.current[i];
        if (tween) {
          const t = Math.min(1, (now - tween.start) / STEP_MS);
          pos.current[i] = tween.from + (tween.to - tween.from) * easeOutQuart(t);
          if (t >= 1) tweens.current[i] = null;
        } else if (moving.current) {
          pos.current[i] += SPEED * dt;
        }
        const track = trackRefs.current[i];
        if (track) track.style.transform = `translate3d(${rowX(i, parallax)}px,0,0)`;
      });
      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(raf);
        if (entry.isIntersecting) {
          last = performance.now();
          raf = requestAnimationFrame(frame);
        }
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(root);
    window.addEventListener("resize", measure);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
  }, [measure, rowX, rows]);

  /** Glide every row to the next column boundary: forward (next) or backward (previous) */
  const step = useCallback((forward: boolean) => {
    setPlaying(false);
    const { step: s, left, start } = geo.current;
    const align = mod(-left, s);
    const now = performance.now();
    rows.forEach((_, i) => {
      const dir = DIRECTION[i];
      const parallax = lastPar.current;
      const u = start[i] - dir * (pos.current[i] + parallax);
      // Moving forward shifts u against the row's direction; keep at least a fifth of a card of travel
      const towards = forward ? -dir : dir;
      const target =
        towards < 0
          ? align + s * Math.floor((u - 0.2 * s - align) / s)
          : align + s * Math.ceil((u + 0.2 * s - align) / s);
      const to = dir * (start[i] - target) - parallax;
      tweens.current[i] = { from: pos.current[i], to, start: now };
    });
  }, [rows]);

  /** Keyboard focus: slide the focused card into view if it is off screen */
  const revealCard = useCallback((row: number, el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    const { left } = geo.current;
    const right = window.innerWidth - left;
    if (rect.left >= left && rect.right <= right) return;
    const delta = left - rect.left;
    tweens.current[row] = { from: pos.current[row], to: pos.current[row] + DIRECTION[row] * delta, start: performance.now() };
  }, []);

  const fan = (row: number, j: number) => {
    if (!hover || hover.row !== row || hover.index === j) return "none";
    const side = j < hover.index ? -1 : 1;
    const tilt = Math.abs(j - hover.index) === 1 ? TILT_NEAR : TILT_FAR;
    return `translateX(${side * SHIFT}px) rotate(${side * tilt}deg)`;
  };

  const showPause = playing && hover === null;

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Technologies"
      className="[--card-h:336px] [--card-w:256px] md:[--card-h:420px] md:[--card-w:320px]"
    >
      <div className={`flex flex-col gap-5 md:gap-8 ${HEADER_GAP}`}>
        {rows.map((items, r) => (
          <div
            key={r}
            className="h-[var(--card-h)]"
            style={{
              transform: `translateY(${hover && hover.row !== r ? (r === 0 ? -GROW / 2 : GROW / 2) : 0}px)`,
              transition: "transform 0.45s ease",
            }}
          >
            <ul
              ref={(el) => {
                trackRefs.current[r] = el;
              }}
              aria-label={r === 0 ? "Technologies, first row" : "Technologies, second row"}
              className="flex h-full w-max items-center gap-5 will-change-transform md:gap-8"
              style={{ transform: `translate3d(${-(START[r] * 352 - 72)}px,0,0)` }}
            >
              {[...items, ...items].map((tech, j) => {
                const copy = j >= items.length;
                const grown = hover?.row === r && hover.index === j;
                return (
                  <li
                    key={`${tech.name}-${copy ? 1 : 0}`}
                    aria-hidden={copy || undefined}
                    className="relative w-[var(--card-w)] shrink-0"
                    style={{
                      height: grown ? `calc(var(--card-h) + ${GROW}px)` : "var(--card-h)",
                      transform: fan(r, j),
                      transition: "height 0.45s ease, transform 0.45s ease",
                    }}
                    // Mouse only: on touch screens a tap would otherwise leave the fan stuck open
                    onPointerEnter={(e) => e.pointerType === "mouse" && setHover({ row: r, index: j })}
                    onPointerLeave={(e) => e.pointerType === "mouse" && setHover(null)}
                  >
                    <a
                      href={tech.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={copy ? -1 : undefined}
                      aria-label={`${tech.headline}. Opens the ${tech.name} website in a new tab`}
                      onFocus={(e) => {
                        setHover({ row: r, index: j });
                        revealCard(r, e.currentTarget);
                      }}
                      onBlur={() => setHover(null)}
                      className="group relative flex h-full w-full flex-col justify-end overflow-hidden rounded-3xl p-5 text-[#202124] outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F9FA] md:p-6"
                      style={{ background: tech.surface }}
                    >
                      {/* Logo as the card's background shape: a solid, deeper tone of the card colour that runs off the right edge */}
                      <span
                        aria-hidden
                        className="pointer-events-none absolute top-3 -right-14 h-[250px] w-[250px] md:top-4 md:-right-[72px] md:h-[320px] md:w-[320px]"
                        style={{
                          backgroundColor: tech.shape,
                          WebkitMaskImage: `url(${tech.logo})`,
                          maskImage: `url(${tech.logo})`,
                          WebkitMaskSize: "contain",
                          maskSize: "contain",
                          WebkitMaskRepeat: "no-repeat",
                          maskRepeat: "no-repeat",
                          WebkitMaskPosition: "center",
                          maskPosition: "center",
                        }}
                      />
                      <span className="relative mb-2 text-xs leading-4 font-medium tracking-[0.8px] uppercase opacity-70">{tech.category}</span>
                      <span className="relative text-balance text-[26px] leading-[34px] font-[450] tracking-[-0.5px] md:text-[32px] md:leading-10">
                        {tech.headline}
                      </span>
                      <span className="relative mt-4 grid h-8 w-8 place-items-center self-end rounded-full border border-[#5F6368] transition-colors group-hover:bg-[#202124]/[0.08]">
                        <Icon d={ICONS.outward} size={18} />
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Controls: pause/play, then a joined previous/next pair */}
      <div className={`mt-8 sm:mt-9 ${SECTION_X}`}>
        <div
          ref={columnRef}
          className="mx-auto flex max-w-[1296px] gap-2"
          style={{ transform: `translateY(${hover?.row === 1 ? GROW / 2 : 0}px)`, transition: "transform 0.45s ease" }}
        >
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause carousel" : "Play carousel"}
            className="grid h-12 w-12 place-items-center rounded-full bg-[#202124]/[0.06] text-[#202124] transition-colors hover:bg-[#202124]/[0.1] focus-visible:outline-2 focus-visible:outline-black"
          >
            <Icon d={showPause ? ICONS.pause : ICONS.play} />
          </button>
          <button
            type="button"
            onClick={() => step(false)}
            aria-label="Previous"
            className="grid h-12 w-[46px] place-items-center rounded-l-full rounded-r-lg bg-[#202124]/[0.06] text-[#202124] transition-colors hover:bg-[#202124]/[0.1] focus-visible:outline-2 focus-visible:outline-black"
          >
            <Icon d={ICONS.prev} />
          </button>
          <button
            type="button"
            onClick={() => step(true)}
            aria-label="Next"
            className="grid h-12 w-[46px] place-items-center rounded-l-lg rounded-r-full bg-[#202124]/[0.06] text-[#202124] transition-colors hover:bg-[#202124]/[0.1] focus-visible:outline-2 focus-visible:outline-black"
          >
            <Icon d={ICONS.next} />
          </button>
        </div>
      </div>
    </div>
  );
}
