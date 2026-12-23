import type { ReactNode } from "react";

/**
 * Shared section header, following the reference header pattern:
 *  - title: 28/36 on phones, 40/48 from 600px, 48/56 from 1024px, regular weight, -0.5px tracking
 *  - subtitle: 18/28 secondary text, 16px below the title, up to 720px wide
 *  - optional action: 36px below the title, or 40px below a subtitle
 */
export function SectionHeading({
  title,
  subtitle,
  tone = "light",
  className = "",
  children,
}: {
  title: string;
  subtitle?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
  children?: ReactNode;
}) {
  const dark = tone === "dark";

  return (
    <div className={`mx-auto max-w-[840px] text-center ${className}`}>
      <h2
        className={`text-balance text-[28px] leading-9 font-normal tracking-[-0.5px] sm:text-[40px] sm:leading-[48px] lg:text-[48px] lg:leading-[56px] ${
          dark ? "text-white" : "text-[#202124]"
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mx-auto mt-4 max-w-[720px] text-balance text-base leading-6 md:text-lg md:leading-7 ${
            dark ? "text-[#BDC1C6]" : "text-[#5F6368]"
          }`}
        >
          {subtitle}
        </p>
      )}

      {children && <div className={`flex justify-center ${subtitle ? "mt-10" : "mt-9"}`}>{children}</div>}
    </div>
  );
}

/** Pill button used under section headers (reference: 50px tall, 16px/500, 24px side padding): black, for light backgrounds */
export const HEADER_BUTTON =
  "inline-flex h-[50px] items-center gap-2 rounded-full bg-black px-6 text-base font-medium text-white transition-colors hover:bg-[#3C4043]";

/** The same button in white, for dark backgrounds */
export const HEADER_BUTTON_ON_DARK =
  "inline-flex h-[50px] items-center gap-2 rounded-full bg-white px-6 text-base font-medium text-black transition-colors hover:bg-[#E8EAED]";

/** Vertical rhythm shared by every section, as measured on the reference: 60px below 1024px, 80px above */
export const SECTION_Y = "py-[60px] lg:py-20";
/** Horizontal margins: 24px mobile, 40px tablet, 72px desktop (1296px content at 1440px) */
export const SECTION_X = "px-6 md:px-10 xl:px-[72px]";
/** Gap between a section header and its content: 32px on phones, 60px from 600px */
export const HEADER_GAP = "mt-8 sm:mt-[60px]";
