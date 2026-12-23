"use client";

import React, { useEffect, useState } from "react";

/*
 * Site header, modelled on the reference hero: bold wordmark on the left, plain links in the
 * centre, a black rounded CTA (with a small gradient tile) and two quiet social links on the right.
 * Transparent over the hero, then a frosted pale bar once the page scrolls.
 */

const NAV_ITEMS = [
  { id: "aboutme", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "awards", label: "Awards" },
  { id: "experience", label: "Experience" },
];

const GITHUB = "https://github.com/HarinDulneth";
const LINKEDIN = "https://www.linkedin.com/in/harin-dulneth-1b8455352/";

function scrollToId(id: string) {
  if (id === "home") window.scrollTo({ top: 0, behavior: "smooth" });
  else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/** Black rounded CTA */
function ContactButton({ className = "", onClick }: { className?: string; onClick?: () => void }) {
  return (
    <a
      href="#footer"
      onClick={(e) => {
        e.preventDefault();
        scrollToId("footer");
        onClick?.();
      }}
      className={`h-[52px] items-center justify-center rounded-full bg-black px-6 text-base text-white transition-colors hover:bg-[#3C4043] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${className}`}
    >
      Get in touch
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Highlight the section that sits in the middle of the viewport
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        open
          ? "bg-[#F4F9FF] shadow-[0_1px_0_rgba(0,0,0,0.06)]"
          : scrolled
            ? "bg-[#F4F9FF]/85 shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-md"
            : "bg-transparent"
      }`}
    >
      <div className="relative flex h-16 items-center justify-between px-5 md:h-[88px] md:px-8">
        {/* Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToId("home");
            setOpen(false);
          }}
          className="text-[26px] leading-none font-bold tracking-[-1.2px] text-black md:text-[34px] md:tracking-[-1.6px]"
          aria-label="Harin Dulneth, back to top"
        >
          Harin.
        </a>

        {/* Centre links (desktop) */}
        <nav aria-label="Primary" className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 lg:flex xl:gap-14">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(item.id);
              }}
              aria-current={active === item.id ? "location" : undefined}
              className={`text-base transition-colors hover:text-black ${active === item.id ? "text-black" : "text-black/70"}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-5 lg:gap-7">
          <ContactButton className="hidden md:inline-flex" />
          <div className="hidden items-center gap-4 text-[#5F6368] xl:flex">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition-colors hover:text-black">
              <GitHubIcon />
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-black">
              <LinkedInIcon />
            </a>
          </div>

          {/* Menu button (below 1024px) */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-full text-black transition-colors hover:bg-black/5 lg:hidden"
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              {open ? <path d="M6 18 18 6M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`overflow-hidden transition-[max-height,opacity] duration-300 lg:hidden ${open ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <nav aria-label="Primary" className="flex flex-col px-5 pb-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(item.id);
                setOpen(false);
              }}
              className={`border-b border-black/5 py-3 text-xl ${active === item.id ? "text-black" : "text-black/70"}`}
            >
              {item.label}
            </a>
          ))}
          <ContactButton className="mt-5 flex w-full md:hidden" onClick={() => setOpen(false)} />
          <div className="mt-5 flex gap-5 text-[#5F6368]">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
