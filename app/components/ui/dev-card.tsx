import React from "react";

/*
 * The black developer card from the hero, shared with the preloader so both draw exactly the same
 * card. Coordinates are the hero scene's (1440 × 780); a standalone SVG shows just the card with
 * viewBox={CARD_VIEWBOX}. Class names and ids take a prefix ("hero" or "pre") so each place can
 * animate its own copy: <prefix>-beam (scan line), <prefix>-nfc (contactless waves, --i = 0..2) and
 * <prefix>-plus (plus grid, --r = row 0..6).
 */

export const CARD_VIEWBOX = "605 33 229 366";

const vars = (v: Record<string, string | number>) => v as React.CSSProperties;

const PLUS_GRID = Array.from({ length: 49 }, (_, i) => {
  const r = Math.floor(i / 7);
  const c = i % 7;
  const x = Math.round((638 + c * 26.7) * 10) / 10;
  const y = 152 + r * 29;
  return { key: i, d: `M${x - 4.5} ${y}h9M${x} ${y - 4.5}v9`, row: r };
});

const NFC = ["M766 87a12 12 0 0 1 0 19", "M772 82a20 20 0 0 1 0 29", "M778 77a27 27 0 0 1 0 39"];

/** Gradients and clip path the card uses; put inside the SVG's <defs> */
export function DevCardDefs({ prefix }: { prefix: string }) {
  return (
    <>
      <linearGradient id={`${prefix}-chip-silver`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#F5F5F5" />
        <stop offset=".55" stopColor="#BDBDBD" />
        <stop offset="1" stopColor="#E8E8E8" />
      </linearGradient>
      <linearGradient id={`${prefix}-beam-glow`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#fff" stopOpacity="0.16" />
      </linearGradient>
      <clipPath id={`${prefix}-card-clip`}>
        <rect x="605" y="33" width="229" height="366" rx="18" />
      </clipPath>
    </>
  );
}

/** The card itself: put inside a group with stroke="none" and fill="none" */
export function DevCardArt({ prefix }: { prefix: string }) {
  return (
    <>
      <rect x="605" y="33" width="229" height="366" rx="18" fill="#000" />
      {/* Scan line: a soft band with a bright leading edge, kept inside the card */}
      <g clipPath={`url(#${prefix}-card-clip)`}>
        <g className={`${prefix}-beam`}>
          <rect x="605" y="-31" width="229" height="64" fill={`url(#${prefix}-beam-glow)`} />
          <rect x="605" y="31.5" width="229" height="1.5" fill="#fff" fillOpacity="0.5" />
        </g>
      </g>
      <rect x="715" y="75" width="39" height="43" rx="6" fill={`url(#${prefix}-chip-silver)`} />
      <path d="M715 90h12v13h-12M754 90h-12v13h12M727 75v15M742 118v-15M727 103h15" stroke="#8F8F8F" strokeWidth="1" />
      <g stroke="#fff" strokeWidth="2" strokeLinecap="round">
        {NFC.map((d, i) => (
          <path key={d} d={d} className={`${prefix}-nfc`} style={vars({ "--i": i })} />
        ))}
      </g>
      <g stroke="#3C4350" strokeWidth="1.2">
        {PLUS_GRID.map((p) => (
          <path key={p.key} d={p.d} className={`${prefix}-plus`} style={vars({ "--r": p.row })} />
        ))}
      </g>
      <text x="623" y="380" fill="#fff" fontSize="26" fontWeight="700" letterSpacing="-1">
        Harin.
      </text>
      <text x="816" y="380" fill="#fff" fontSize="24" fontWeight="700" textAnchor="end">
        &lt;/&gt;
      </text>
    </>
  );
}
