/**
 * BrandOrb.tsx
 * -----------------------------------------------------------------------------
 * thefutureworks signature orb — implementation of the approved
 * "Premium polished reveal" concept.
 *
 * Prototype/concept asset for a recruitment-platform mock. NOT official brand
 * guidelines. Colours are sampled prototype values from the approved concept
 * (see tfw-brand.css :root tokens).
 *
 * - Pure inline SVG + CSS. No WebGL / Three.js / Canvas.
 * - No client-side browser APIs, no hooks -> safe as a React Server Component
 *   in the Next.js App Router (and equally usable in client components).
 * - No remote assets, no image fetching, no new dependencies.
 *
 * Requires the classes/tokens in `styles/tfw-brand.css` to be loaded globally.
 *
 * NOTE: colour tokens are applied via inline `style` (e.g. style={{ fill:
 * "var(--token)" }}), NOT via presentation attributes — `var()` only resolves
 * inside CSS declarations, not inside SVG attributes like fill="…".
 *
 * The orb is built from FOUR ASYMMETRIC curved panels (not equal pie slices):
 *   red   — top-left, largest
 *   gold  — top-right (bronze)
 *   green — bottom-left band
 *   indigo— bottom-right, deepest
 * divided by dark curved separator seams around an off-centre cross.
 */

import * as React from "react";

export type BrandOrbSize = "sm" | "md" | "lg" | "hero";
export type BrandOrbTone = "default" | "trust" | "muted";

export interface BrandOrbProps {
  /** Visual size. @default "md" */
  size?: BrandOrbSize;
  /** Subtle overall finish; segment colours stay brand-faithful. @default "default" */
  tone?: BrandOrbTone;
  /** Play the one-shot assemble + gloss-sweep reveal. @default false */
  animated?: boolean;
  /** Add a hover lift (use when the orb is itself a link/button). @default false */
  interactive?: boolean;
  /**
   * When true (default) the orb is purely decorative: aria-hidden, no label.
   * When false it exposes role="img" with an accessible label.
   * @default true
   */
  decorative?: boolean;
  /** Accessible label, used only when decorative={false}. */
  label?: string;
  /** Extra class names on the root. */
  className?: string;
}

/**
 * NOTE on SVG gradient ids: these ids are stable and the gradient definitions
 * are identical for every instance, so multiple orbs on one page resolve
 * correctly (every fill references the same brand gradient). No per-instance
 * id generation (and therefore no hooks / "use client") is required.
 */
export function BrandOrb({
  size = "md",
  tone = "default",
  animated = false,
  interactive = false,
  decorative = true,
  label = "thefutureworks",
  className,
}: BrandOrbProps): React.JSX.Element {
  const rootClassName = [
    "tfw-orb",
    `tfw-orb--${size}`,
    `tfw-orb--${tone}`,
    animated ? "tfw-orb--animated" : "",
    interactive ? "tfw-orb--interactive" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const a11y = decorative
    ? ({ "aria-hidden": true } as const)
    : ({ role: "img", "aria-label": label } as const);

  return (
    <span className={rootClassName} {...a11y}>
      <span className="tfw-orb__shadow" aria-hidden="true" />
      <svg
        className="tfw-orb__svg"
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
        focusable="false"
      >
        {!decorative ? <title>{label}</title> : null}

        <defs>
          <linearGradient id="tfwRed" x1="16%" y1="6%" x2="92%" y2="98%">
            <stop offset="0%" style={{ stopColor: "var(--tfw-orb-red-hi)" }} />
            <stop offset="32%" style={{ stopColor: "var(--tfw-orb-red)" }} />
            <stop offset="100%" style={{ stopColor: "var(--tfw-orb-red-deep)" }} />
          </linearGradient>
          <linearGradient id="tfwGold" x1="24%" y1="8%" x2="86%" y2="96%">
            <stop offset="0%" style={{ stopColor: "var(--tfw-orb-gold-hi)" }} />
            <stop offset="44%" style={{ stopColor: "var(--tfw-orb-gold)" }} />
            <stop offset="100%" style={{ stopColor: "var(--tfw-orb-gold-deep)" }} />
          </linearGradient>
          <linearGradient id="tfwGreen" x1="8%" y1="10%" x2="92%" y2="96%">
            <stop offset="0%" style={{ stopColor: "var(--tfw-orb-green-hi)" }} />
            <stop offset="46%" style={{ stopColor: "var(--tfw-orb-green)" }} />
            <stop offset="100%" style={{ stopColor: "var(--tfw-orb-green-deep)" }} />
          </linearGradient>
          <linearGradient id="tfwIndigo" x1="20%" y1="10%" x2="92%" y2="98%">
            <stop offset="0%" style={{ stopColor: "var(--tfw-orb-indigo-hi)" }} />
            <stop offset="44%" style={{ stopColor: "var(--tfw-orb-indigo)" }} />
            <stop offset="100%" style={{ stopColor: "var(--tfw-orb-indigo-deep)" }} />
          </linearGradient>

          <radialGradient id="tfwRim" cx="36%" cy="26%" r="80%">
            <stop offset="50%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.55" />
          </radialGradient>
          <radialGradient id="tfwSpec" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#ffffff" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="tfwSweep" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          <filter id="tfwBlurHi" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4.5" />
          </filter>
          <filter id="tfwBlurMd" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3" />
          </filter>

          <clipPath id="tfwClip">
            <circle cx="100" cy="100" r="88" />
          </clipPath>
        </defs>

        <g clipPath="url(#tfwClip)">
          {/* dark core, visible through the seams */}
          <circle cx="100" cy="100" r="88" style={{ fill: "var(--tfw-orb-core)" }} />

          {/* asymmetric curved colour panels */}
          <path
            className="tfw-seg tfw-seg--tl"
            fill="url(#tfwRed)"
            d="M108,108 Q128,52 99,12 A88,88 0 0 0 12,100 Q58,124 108,108 Z"
          />
          <path
            className="tfw-seg tfw-seg--tr"
            fill="url(#tfwGold)"
            d="M108,108 Q128,52 99,12 A88,88 0 0 1 188,100 Q150,120 108,108 Z"
          />
          <path
            className="tfw-seg tfw-seg--bl"
            fill="url(#tfwGreen)"
            d="M108,108 Q58,124 12,100 A88,88 0 0 0 100,188 Q118,152 108,108 Z"
          />
          <path
            className="tfw-seg tfw-seg--br"
            fill="url(#tfwIndigo)"
            d="M108,108 Q150,120 188,100 A88,88 0 0 1 100,188 Q118,152 108,108 Z"
          />

          {/* glossy seam-edge streaks + specular highlight */}
          <g className="tfw-orb__gloss">
            <ellipse cx="122" cy="68" rx="8" ry="27" transform="rotate(-7 122 68)"
              style={{ fill: "var(--tfw-orb-gold-streak)" }} opacity="0.8" filter="url(#tfwBlurMd)" />
            <ellipse cx="123" cy="138" rx="7" ry="23" transform="rotate(-5 123 138)"
              style={{ fill: "var(--tfw-orb-indigo-streak)" }} opacity="0.8" filter="url(#tfwBlurMd)" />
            <ellipse cx="52" cy="140" rx="20" ry="11" transform="rotate(-20 52 140)"
              style={{ fill: "var(--tfw-orb-green-streak)" }} opacity="0.42" filter="url(#tfwBlurMd)" />
            <ellipse cx="69" cy="54" rx="35" ry="21" transform="rotate(-22 69 54)"
              fill="url(#tfwSpec)" filter="url(#tfwBlurHi)" />
            <ellipse cx="61" cy="47" rx="13" ry="7" transform="rotate(-22 61 47)"
              fill="#ffffff" opacity="0.9" filter="url(#tfwBlurHi)" />
          </g>

          {/* dark curved separator seams (vertical right of centre, horizontal below) */}
          <g className="tfw-orb__seams">
            <path d="M99,12 Q128,52 108,108 Q118,152 100,188" fill="none"
              style={{ stroke: "var(--tfw-orb-seam)" }} strokeWidth="9" strokeLinecap="round" />
            <path d="M12,100 Q58,124 108,108 Q150,120 188,100" fill="none"
              style={{ stroke: "var(--tfw-orb-seam)" }} strokeWidth="9" strokeLinecap="round" />
            <path d="M99,12 Q128,52 108,108 Q118,152 100,188" fill="none"
              style={{ stroke: "var(--tfw-orb-seam-edge)" }} strokeWidth="1.6" strokeLinecap="round"
              opacity="0.55" transform="translate(-2,0)" />
          </g>

          {/* rim form-shadow for depth */}
          <circle cx="100" cy="100" r="88" fill="url(#tfwRim)" />

          {/* one-shot gloss sweep (hidden unless animated) */}
          <g className="tfw-orb__sweep">
            <rect x="-40" y="-30" width="46" height="260" transform="skewX(-14)"
              fill="url(#tfwSweep)" />
          </g>
        </g>

        {/* crisp outer edge */}
        <circle cx="100" cy="100" r="87.5" fill="none"
          stroke="rgba(0,0,0,0.4)" strokeWidth="1.5" />
      </svg>
    </span>
  );
}

export default BrandOrb;
