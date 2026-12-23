"use client";

import React, { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { SECTION_X } from "../components/ui/section-heading";

// Scalloped "cookie" outline used as a decorative shape in the feedback card
const COOKIE_PATH = "M370.6 190.0L369.0 199.4L364.4 208.3L357.9 216.6L350.5 224.1L343.7 231.2L338.4 238.2L335.2 245.7L334.2 254.2L334.6 263.7L335.5 274.0L335.7 284.6L334.2 294.7L330.2 303.6L323.8 310.4L315.1 315.1L305.0 317.7L294.5 319.0L284.4 319.9L275.4 321.5L267.7 324.6L261.2 329.7L255.3 336.7L249.5 345.0L243.1 353.5L235.8 360.9L227.4 366.1L218.2 368.2L208.6 367.2L199.1 363.5L190.0 358.0L181.5 352.1L173.5 346.9L165.7 343.6L157.6 342.6L148.8 343.7L139.3 346.1L129.1 348.7L118.7 350.2L108.6 349.7L99.7 346.4L92.4 340.3L86.9 331.9L83.0 322.1L80.2 312.0L77.5 302.5L74.1 294.4L69.1 287.9L62.3 282.8L53.9 278.4L44.5 274.0L35.2 268.9L27.2 262.5L21.5 254.7L18.8 245.6L19.1 235.8L21.9 225.7L26.0 216.0L30.3 206.8L33.4 198.2L34.6 190.0L33.4 181.8L30.3 173.2L26.0 164.0L21.9 154.3L19.1 144.2L18.8 134.4L21.5 125.3L27.2 117.5L35.2 111.1L44.5 106.0L53.9 101.6L62.3 97.2L69.1 92.1L74.1 85.6L77.5 77.5L80.2 68.0L83.0 57.9L86.9 48.1L92.4 39.7L99.7 33.6L108.6 30.3L118.7 29.8L129.1 31.3L139.3 33.9L148.8 36.3L157.6 37.4L165.7 36.4L173.5 33.1L181.5 27.9L190.0 22.0L199.1 16.5L208.6 12.8L218.2 11.8L227.4 13.9L235.8 19.1L243.1 26.5L249.5 35.0L255.3 43.3L261.2 50.3L267.7 55.4L275.4 58.5L284.4 60.1L294.5 61.0L305.0 62.3L315.1 64.9L323.8 69.6L330.2 76.4L334.2 85.3L335.7 95.4L335.5 106.0L334.6 116.3L334.2 125.8L335.2 134.3L338.4 141.8L343.7 148.8L350.5 155.9L357.9 163.4L364.4 171.7L369.0 180.6Z";

const EMAIL = "harindulneth@gmail.com";

const PAGES = [
  { id: "aboutme", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "awards", label: "Awards" },
  { id: "experience", label: "Experience" },
];

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/HarinDulneth" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/harin-dulneth-1b8455352/" },
  { label: "Instagram", href: "https://www.instagram.com/___.harin.___/" },
  { label: "Facebook", href: "https://www.facebook.com/harin.dulneth.7" },
];

const FOOTER_LINK = "transition-colors hover:text-black";

function scrollToId(id: string) {
  if (id === "home") window.scrollTo({ top: 0, behavior: "smooth" });
  else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-sm leading-5 font-medium text-[#202124]">{title}</h3>
      <ul className="mt-4 space-y-3 text-sm leading-5 text-[#5F6368]">{children}</ul>
    </div>
  );
}

/** Silver chip and contactless waves, as on the hero card; the waves light up in turn on hover */
function ChipAndWaves() {
  return (
    <svg viewBox="0 0 74 44" width="56" height="34" aria-hidden className="shrink-0">
      <defs>
        <linearGradient id="footer-chip-silver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F5F5F5" />
          <stop offset=".55" stopColor="#BDBDBD" />
          <stop offset="1" stopColor="#E8E8E8" />
        </linearGradient>
      </defs>
      <rect x="0" y="0.5" width="39" height="43" rx="6" fill="url(#footer-chip-silver)" />
      <path d="M0 15.5h12v13H0M39 15.5H27v13h12M12 0.5v15M27 43.5v-15M12 28.5h15" stroke="#8F8F8F" fill="none" />
      <g stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none">
        {["M51 12.5a12 12 0 0 1 0 19", "M57 7.5a20 20 0 0 1 0 29", "M63 2.5a27 27 0 0 1 0 39"].map((d, i) => (
          <path
            key={d}
            d={d}
            className="opacity-50 transition-opacity duration-300 group-hover:opacity-100"
            style={{ transitionDelay: `${i * 120}ms` }}
          />
        ))}
      </g>
    </svg>
  );
}

/** 11 × 3 plus signs on the hero card's spacing; scaled to fit, so no column is ever cut off */
const CARD_PLUS_GRID = Array.from({ length: 33 }, (_, i) => {
  const x = Math.round((13.35 + (i % 11) * 26.7) * 100) / 100;
  const y = 14.5 + Math.floor(i / 11) * 29;
  return `M${x - 4.5} ${y}h9M${x} ${y - 4.5}v9`;
}).join("");

/** A landscape take on the hero's black developer card */
function BusinessCard() {
  return (
    <div className="group relative aspect-[1.6/1] w-full max-w-[380px] overflow-hidden rounded-[18px] bg-black text-white shadow-[0_28px_56px_-24px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-1.5 hover:-rotate-1">
      {/* Plus grid */}
      <svg
        aria-hidden
        viewBox="0 0 293.7 87"
        preserveAspectRatio="xMidYMid meet"
        className="absolute top-[78px] left-6 h-[calc(100%-150px)] w-[calc(100%-48px)]"
      >
        <path d={CARD_PLUS_GRID} stroke="#3C4350" strokeWidth="1.2" fill="none" />
      </svg>
      <div className="relative flex h-full flex-col justify-between p-6">
        <div className="flex items-start justify-between">
          <span className="text-[28px] leading-none font-bold tracking-[-1.2px]">Harin.</span>
          <ChipAndWaves />
        </div>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-base leading-6">Harin Dulneth</p>
            <p className="text-[13px] leading-5 text-white/60">Associate Software Engineer</p>
          </div>
          <span aria-hidden className="text-2xl leading-none font-bold">
            &lt;/&gt;
          </span>
        </div>
      </div>
    </div>
  );
}

/** Small line-art coffee cup with the same rising steam as the hero */
function SteamingCup() {
  return (
    <svg
      viewBox="0 0 40 60"
      width="22"
      height="33"
      fill="none"
      stroke="#8B9094"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="footer-cup shrink-0"
    >
      <path className="foot-steam" pathLength={1} style={{ "--d": "0s" } as React.CSSProperties} d="M15 20c-4-4-1-7 0-9s3-5 0-9" />
      <path className="foot-steam" pathLength={1} style={{ "--d": "1.8s" } as React.CSSProperties} d="M25 20c-4-4-1-7 0-9s3-5 0-9" />
      <rect x="3" y="24" width="34" height="7" rx="2.5" />
      <path d="M6 31l3.5 27h21L34 31M7.5 42h25" />
    </svg>
  );
}

export default function FooterPage() {
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const sendFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent("Portfolio feedback");
    const body = encodeURIComponent(message.trim());
    window.location.href = `mailto:${EMAIL}?subject=${subject}${body ? `&body=${body}` : ""}`;
  };

  return (
    <div data-theme="light" className="w-full bg-[#F8F9FA]">
      {/* Feedback card: the reference newsletter layout, with its own set of decorative shapes */}
      <div className={`relative z-10 mb-16 md:mb-20 ${SECTION_X}`}>
        <div className="relative mx-auto max-w-[1296px] overflow-hidden rounded-3xl bg-[#212226]">
          {/* Decorative shapes (desktop) */}
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
            {/* Large scalloped shape rising from the bottom-right */}
            <svg viewBox="0 0 380 380" className="absolute -right-16 -bottom-[250px] h-[420px] w-[420px] rotate-12">
              <defs>
                <linearGradient id="fb-cookie" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#fff" stopOpacity="0.08" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              <path d={COOKIE_PATH} fill="url(#fb-cookie)" />
            </svg>
            {/* Small circle near the top */}
            <div className="absolute -top-14 right-[330px] h-36 w-36 rounded-full bg-gradient-to-b from-white/[0.07] to-white/[0.02]" />
            {/* Tilted pill in the top-right corner */}
            <div className="absolute top-7 right-[70px] h-[52px] w-[150px] -rotate-[35deg] rounded-full bg-gradient-to-r from-white/[0.12] to-white/[0.03]" />
          </div>

          <div className="relative px-6 py-8 sm:px-10 md:px-[72px] md:py-8">
            <div className="max-w-[760px]">
              <h2 className="text-[28px] leading-9 font-normal tracking-[-0.5px] text-[#EFF2F7] md:text-4xl md:leading-[44px]">
                Anything you'd like to share with me?
              </h2>
              <p className="mt-2 text-base leading-7 text-[#EFF2F7]">
                Let me know so I can improve myself and keep growing, personally and professionally.
              </p>

              <form onSubmit={sendFeedback} className="mt-6 flex flex-col gap-2 sm:flex-row sm:gap-1">
                <label htmlFor="feedback" className="sr-only">Your feedback</label>
                <input
                  id="feedback"
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Your feedback"
                  className="h-12 w-full min-w-0 rounded-full border border-transparent bg-[#121317] px-4 text-sm text-[#EFF2F7] outline-none transition placeholder:text-[#EFF2F7]/70 focus:border-white sm:w-auto sm:flex-1 sm:rounded-l-full sm:rounded-r"
                />
                <button
                  type="submit"
                  className="h-12 shrink-0 rounded-full bg-white px-6 text-base font-medium text-[#121317] transition-colors hover:bg-[#E8EAED] sm:rounded-l sm:rounded-r-full"
                >
                  Send feedback
                </button>
              </form>

              <p className="mt-6 text-sm leading-5 text-[#BDC1C6]">
                This opens your email app with your message addressed to{" "}
                <a href="mailto:harindulneth@gmail.com" className="text-white underline underline-offset-2">
                  harindulneth@gmail.com
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer: closing call to action with a business card, link columns, and a bottom bar */}
      <footer className={`relative w-full bg-[#F4F9FF] pt-16 pb-24 md:pt-20 lg:pt-[120px] ${SECTION_X}`}>
        <div className="mx-auto max-w-[1296px]">
          {/* Call to action */}
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-20">
            <div>
              <p className="text-sm leading-6 font-medium tracking-[0.5px] text-[#5F6368] uppercase">Get in touch</p>
              <h2 className="mt-4 text-[34px] leading-10 font-normal tracking-[-0.8px] text-balance text-black sm:text-5xl sm:leading-[56px] sm:tracking-[-1px] lg:text-[56px] lg:leading-[64px] lg:tracking-[-1.2px]">
                Have an idea in mind? <br className="hidden sm:inline" />
                Let&apos;s build it <span className="hero-gradient-text">together</span>
              </h2>
              <p className="mt-5 max-w-[560px] text-lg leading-7 text-[#5F6368]">
                Interested in collaborating on AI or software projects? I&apos;m always open to discussing new ideas and building
                impactful, scalable solutions.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex h-[52px] items-center rounded-full bg-black px-6 text-base text-white transition-colors hover:bg-[#3C4043]"
                >
                  Email me
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex h-[52px] items-center gap-2.5 rounded-full border border-black/15 px-6 text-base text-black transition-colors hover:bg-black/[0.04]"
                >
                  {copied ? <Check className="h-[18px] w-[18px]" aria-hidden /> : <Copy className="h-[18px] w-[18px]" aria-hidden />}
                  <span aria-live="polite">{copied ? "Email copied" : EMAIL}</span>
                </button>
              </div>
            </div>
            <BusinessCard />
          </div>

          {/* Links */}
          <div className="mt-16 flex flex-col gap-10 border-t border-black/10 pt-12 lg:mt-24 lg:flex-row lg:justify-between">
            <div className="max-w-[320px]">
              <p className="text-[34px] leading-none font-bold tracking-[-1.6px] text-black">Harin.</p>
              <p className="mt-4 text-sm leading-6 text-[#5F6368]">
                Software engineer building AI products and production-grade web apps.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 sm:gap-x-16 lg:gap-x-24">
              <FooterColumn title="Explore">
                {PAGES.map((p) => (
                  <li key={p.id}>
                    <a
                      href={`#${p.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToId(p.id);
                      }}
                      className={FOOTER_LINK}
                    >
                      {p.label}
                    </a>
                  </li>
                ))}
              </FooterColumn>
              <FooterColumn title="Connect">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={`${FOOTER_LINK} inline-flex items-center gap-1`}>
                      {s.label}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  </li>
                ))}
              </FooterColumn>
              <FooterColumn title="More">
                <li>
                  <a href="/Harin_Dulneth.pdf" download="Harin_Dulneth_CV.pdf" className={FOOTER_LINK}>
                    Download CV
                  </a>
                </li>
                <li>
                  <a
                    href="#feedback"
                    onClick={(e) => {
                      e.preventDefault();
                      const input = document.getElementById("feedback");
                      input?.scrollIntoView({ behavior: "smooth", block: "center" });
                      input?.focus({ preventScroll: true });
                    }}
                    className={FOOTER_LINK}
                  >
                    Send feedback
                  </a>
                </li>
                <li>
                  <a
                    href="#home"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToId("home");
                    }}
                    className={`${FOOTER_LINK} inline-flex items-center gap-1`}
                  >
                    Back to top
                    <ArrowUp className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </li>
              </FooterColumn>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-16 flex flex-col gap-4 border-t border-black/10 pt-8 text-sm leading-5 text-[#5F6368] sm:flex-row sm:items-center sm:justify-between">
            <p>
              © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Harin Dulneth. All rights reserved.
            </p>
            <p className="flex items-center gap-2">
              <SteamingCup />
              Built with Next.js and plenty of coffee
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
