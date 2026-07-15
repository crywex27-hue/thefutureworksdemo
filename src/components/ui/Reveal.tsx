"use client";

/**
 * Reveal.tsx
 * -----------------------------------------------------------------------------
 * Lightweight, dependency-free reveal-on-scroll wrapper.
 *
 * Progressive-enhancement contract:
 *   - Server render is fully visible (no hidden state) so content is present
 *     without JavaScript and search engines / no-JS users lose nothing.
 *   - After hydration the wrapper "arms" a hidden pre-reveal state *before the
 *     browser paints* (layout effect), then an IntersectionObserver flips it to
 *     the revealed state once — the element never animates more than once.
 *   - prefers-reduced-motion short-circuits straight to visible with no motion.
 *   - `will-change` is only present while a transition is pending / running and
 *     is dropped once the element settles.
 *
 * Motion is opacity + transform only (compositor-friendly, no layout thrash).
 */

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

type RevealDirection = "up" | "down" | "left" | "right" | "none";

export interface RevealProps {
  children: ReactNode;
  /** Extra class names on the wrapper element. */
  className?: string;
  /** Delay in milliseconds before the reveal transition starts. @default 0 */
  delay?: number;
  /** Entry direction — where the element travels *from*. @default "up" */
  direction?: RevealDirection;
  /** Travel distance in px for the entry transform. @default 22 */
  distance?: number;
  /** Optional starting scale (e.g. 0.98) for a gentle scale-and-fade. */
  scale?: number;
  /** IntersectionObserver threshold. @default 0.12 */
  threshold?: number;
  /** IntersectionObserver root margin. @default "0px 0px -8% 0px" */
  rootMargin?: string;
  /** Transition duration in ms. @default 620 */
  duration?: number;
}

// useLayoutEffect warns during SSR; fall back to useEffect on the server.
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

function offsetTransform(direction: RevealDirection, distance: number, scale?: number): string {
  const parts: string[] = [];
  switch (direction) {
    case "up":
      parts.push(`translate3d(0, ${distance}px, 0)`);
      break;
    case "down":
      parts.push(`translate3d(0, ${-distance}px, 0)`);
      break;
    case "left":
      parts.push(`translate3d(${-distance}px, 0, 0)`);
      break;
    case "right":
      parts.push(`translate3d(${distance}px, 0, 0)`);
      break;
    case "none":
    default:
      break;
  }
  if (scale !== undefined) parts.push(`scale(${scale})`);
  return parts.length > 0 ? parts.join(" ") : "none";
}

type RevealState = "idle" | "armed" | "revealed";

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  distance = 22,
  scale,
  threshold = 0.12,
  rootMargin = "0px 0px -8% 0px",
  duration = 620,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState<RevealState>("idle");
  const [settled, setSettled] = useState(false);

  useIsomorphicLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Honour reduced-motion: stay visible, never arm the hidden state.
    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setState("revealed");
      setSettled(true);
      return;
    }

    // Arm the hidden pre-reveal state before first paint after hydration.
    setState("armed");

    if (typeof IntersectionObserver === "undefined") {
      // No observer support — reveal immediately so nothing stays hidden.
      setState("revealed");
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState("revealed");
            obs.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  // Before hydration / on the server, render with no inline styling at all so
  // the content is plainly visible and there is no hydration mismatch.
  let style: CSSProperties | undefined;
  if (state !== "idle") {
    const hidden = state === "armed";
    style = {
      opacity: hidden ? 0 : 1,
      transform: hidden ? offsetTransform(direction, distance, scale) : "none",
      transitionProperty: "opacity, transform",
      transitionDuration: `${duration}ms`,
      transitionTimingFunction: EASE,
      transitionDelay: `${delay}ms`,
      willChange: settled ? "auto" : "opacity, transform",
    };
  }

  return (
    <div
      ref={ref}
      className={className}
      style={style}
      onTransitionEnd={() => {
        if (state === "revealed") setSettled(true);
      }}
    >
      {children}
    </div>
  );
}

export default Reveal;
