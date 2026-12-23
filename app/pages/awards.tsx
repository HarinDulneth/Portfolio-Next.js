"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { HEADER_BUTTON, HEADER_GAP, SECTION_X, SECTION_Y, SectionHeading } from "../components/ui/section-heading";

interface Award {
  label: string;
  text: string;
  bg: string;
  link: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
}

// Tile colours from the reference "Search in new ways" tiles: Google blue, red, green and yellow 50

const kelani: Award = {
  label: "1st Place · Kelani Xtreme",
  text: "Led the team to 1st place at Kelani Xtreme, a 5-hour IEEE hackathon at the University of Kelaniya.",
  bg: "#E8F0FE",
  link: "https://www.linkedin.com/posts/harin-dulneth-1b8455352_kelanixtreme-programmingcompetition-ieee-activity-7385370553915969536-VNoj?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFf8x9wBHMeYKNE2KP6ojgr1V-VwQenN5vo",
  image: "/IMG-20251022-WA0000.jpg",
  imageAlt: "Kelani Xtreme hackathon winners",
  imagePosition: "50% 40%",
};

const aithon: Award = {
  label: "AITHON 2026 · Top 30",
  text: "Made the MVP phase (top 30 of 75+ teams), leading my team to build CuraNex, an AI demand forecasting platform.",
  bg: "#FCE8E6",
  link: "https://www.linkedin.com/posts/harin-dulneth-1b8455352_designathon-ix25-firstdesignathon-activity-7412934376746979328-Ki-X?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFf8x9wBHMeYKNE2KP6ojgr1V-VwQenN5vo",
};

const spiritx: Award = {
  label: "SpiritX 2025 · Stage 01",
  text: "Led Team Telusko through Stage 01 Xcelerate of SpiritX 2025, an inter-university development competition.",
  bg: "#E6F4EA",
  link: "https://www.linkedin.com/posts/harin-dulneth-1b8455352_spiritx2025-xcelerate-teamtelusko-activity-7381208988702650368-XYD_?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFf8x9wBHMeYKNE2KP6ojgr1V-VwQenN5vo",
};

const fctsrs: Award = {
  label: "Research · FCTSRS 2025",
  text: "Presented Nexus, a centralized project management platform, at FCTSRS 2025, where I led backend development.",
  bg: "#FEF7E0",
  link: "https://www.linkedin.com/posts/harin-dulneth-1b8455352_fctsrs2025-universityofkelaniya-research-activity-7387117470098141184-69Rl?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFf8x9wBHMeYKNE2KP6ojgr1V-VwQenN5vo",
  image: "/1761225956269.jpg",
  imageAlt: "Presenting Nexus at FCTSRS 2025",
  imagePosition: "60% 50%",
};

const LINKEDIN = "https://www.linkedin.com/in/harin-dulneth-1b8455352/";

/**
 * Tile in the reference "Search in new ways" style: 36/40px padding, optional 390x218 photo,
 * uppercase eyebrow, 20/28 sentence and a centred 24px arrow. The whole tile opens the post;
 * the photo sits above that link and opens the full-size viewer instead.
 */
function AwardTile({ award, onOpenImage }: { award: Award; onOpenImage: (src: string) => void }) {
  const tall = Boolean(award.image);
  return (
    <div
      className={`relative flex flex-col items-center justify-end rounded-lg px-6 py-9 text-center sm:px-10 ${
        tall ? "md:min-h-[442px]" : "md:min-h-[224px]"
      }`}
      style={{ background: award.bg }}
    >
      {award.image && (
        <button
          type="button"
          onClick={() => onOpenImage(award.image!)}
          className="group relative z-10 mb-6 block w-full max-w-[390px] overflow-hidden rounded-xl"
          aria-label={`Enlarge photo: ${award.imageAlt}`}
        >
          <img
            src={award.image}
            alt={award.imageAlt}
            loading="lazy"
            className="aspect-[390/218] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            style={{ objectPosition: award.imagePosition }}
          />
        </button>
      )}

      <p className="pb-4 text-sm leading-6 font-medium tracking-[0.5px] text-[#202124] uppercase">{award.label}</p>
      <h3 className="max-w-[556px] pb-2 text-xl leading-7 font-normal text-[#202124]">
        <a
          href={award.link}
          target="_blank"
          rel="noopener noreferrer"
          className="outline-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:ring-2 focus-visible:after:ring-black"
        >
          {award.text}
        </a>
      </h3>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="#000" aria-hidden>
        <path d="M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z" />
      </svg>
    </div>
  );
}

export default function Awards() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedImage) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelectedImage(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedImage]);

  return (
    <section data-theme="light" className={`bg-[#F8F9FA] ${SECTION_Y} ${SECTION_X}`}>
      <div className="mx-auto max-w-[1296px]">
        <SectionHeading
          title="Awards and winnings"
          subtitle="Hackathons, research showcases and competitions where I've led teams and built under pressure."
        >
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={HEADER_BUTTON}>
            See more on LinkedIn
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </SectionHeading>

        {/* Tiles: tall + short on the left, short + tall on the right */}
        <div className={`${HEADER_GAP} grid gap-6 md:grid-cols-2`}>
          <div className="grid gap-6">
            <AwardTile award={kelani} onOpenImage={setSelectedImage} />
            <AwardTile award={aithon} onOpenImage={setSelectedImage} />
          </div>
          <div className="grid gap-6">
            <AwardTile award={spiritx} onOpenImage={setSelectedImage} />
            <AwardTile award={fctsrs} onOpenImage={setSelectedImage} />
          </div>
        </div>
      </div>

      {/* Image viewer */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={selectedImage}
            alt="Full size image"
            className="max-h-[90vh] max-w-full rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
