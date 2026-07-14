/**
 * TheFutureWorksLogo.tsx
 * -----------------------------------------------------------------------------
 * Full brand lockup: BrandOrb + wordmark "thefutureworks" + slogan
 * "Jobs for your future" (+ optional Coventry University partnership credit).
 *
 * Prototype/concept asset for a recruitment-platform mock. NOT official brand
 * guidelines. Partnership text is a concept reference only.
 *
 * Pure SVG/CSS/React. No hooks, no browser APIs -> App Router Server Component
 * safe. Requires `styles/tfw-brand.css` to be loaded globally.
 *
 * Variants:
 *   "navbar"  compact lockup with orb, wordmark and ownership subline
 *   "hero"    large horizontal lockup with slogan (+ optional partnership)
 *   "footer"  medium lockup with slogan
 */

import * as React from "react";
import { BrandOrb, type BrandOrbSize, type BrandOrbTone } from "./BrandOrb";

export type LogoVariant = "navbar" | "hero" | "footer";

export interface TheFutureWorksLogoProps {
  /** Layout preset. @default "hero" */
  variant?: LogoVariant;
  /** Play the orb assemble + wordmark/slogan reveal once on mount. @default false */
  animated?: boolean;
  /** Show the "In partnership with Coventry University" credit (hero only). @default false */
  showPartnership?: boolean;
  /** Overall orb finish. @default "default" */
  tone?: BrandOrbTone;
  /** Render as a link to this href (otherwise a plain element). */
  href?: string;
  /** Accessible label for the whole lockup. @default "thefutureworks — Jobs for your future" */
  label?: string;
  /** Extra class names on the root. */
  className?: string;
}

const ORB_SIZE: Record<LogoVariant, BrandOrbSize> = {
  navbar: "sm",
  hero: "hero",
  footer: "lg",
};

export function TheFutureWorksLogo({
  variant = "hero",
  animated = false,
  showPartnership = false,
  tone = "default",
  href,
  label = "thefutureworks — Jobs for your future",
  className,
}: TheFutureWorksLogoProps): React.JSX.Element {
  const rootClassName = [
    "tfw-logo",
    `tfw-logo--${variant}`,
    animated ? "tfw-logo--animated" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const showSlogan = variant !== "navbar";
  const showPartner = variant === "hero" && showPartnership;

  const content = (
    <>
      <BrandOrb size={ORB_SIZE[variant]} tone={tone} animated={animated} decorative />

      <span className="tfw-logo__text">
        <span className="tfw-logo__word">
          <span className="tfw-the tfw-rv-word tfw-rv-word--1">the</span>
          <span className="tfw-future tfw-rv-word tfw-rv-word--2">future</span>
          <span className="tfw-works tfw-rv-word tfw-rv-word--3">works</span>
        </span>

        {variant === "navbar" ? (
          <span className="tfw-logo__navbar-subline">Coventry University-owned</span>
        ) : null}

        {showSlogan ? (
          <span className="tfw-logo__slogan tfw-rv-slogan">
            <span className="tfw-jobs">Jobs</span> for your future
          </span>
        ) : null}
      </span>

      {showPartner ? (
        <span className="tfw-logo__partner tfw-rv-partner">
          <span className="tfw-logo__partner-label">In partnership with</span>
          <span className="tfw-logo__partner-name">
            Coventry
            <br />
            University
          </span>
        </span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <a href={href} className={rootClassName} aria-label={label}>
        {content}
      </a>
    );
  }

  return (
    <span className={rootClassName} role="img" aria-label={label}>
      {content}
    </span>
  );
}

export default TheFutureWorksLogo;
