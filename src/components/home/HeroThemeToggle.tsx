"use client";
import { useEffect, useState } from "react";
type HeroVariant = "dark" | "light";
const STORAGE_KEY = "tfw.home-hero-variant.v1";
function isHeroVariant(value: string | null): value is HeroVariant {
  return value === "dark" || value === "light";
}
function applyVariant(variant: HeroVariant) {
  document.documentElement.dataset.homeHeroVariant = variant;
  window.localStorage.setItem(STORAGE_KEY, variant);
  const url = new URL(window.location.href);
  url.searchParams.set("hero", variant);
  window.history.replaceState(
    window.history.state,
    "",
    `${url.pathname}${url.search}${url.hash}`,
  );
}
export function HeroThemeToggle() {
  const [variant, setVariant] = useState<HeroVariant>("dark");
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const queryVariant = new URLSearchParams(
      window.location.search,
    ).get("hero");
    const storedVariant = window.localStorage.getItem(STORAGE_KEY);
    const initialVariant: HeroVariant = isHeroVariant(queryVariant)
      ? queryVariant
      : isHeroVariant(storedVariant)
        ? storedVariant
        : "dark";
    setVariant(initialVariant);
    applyVariant(initialVariant);
    setMounted(true);
  }, []);
  function selectVariant(nextVariant: HeroVariant) {
    setVariant(nextVariant);
    applyVariant(nextVariant);
  }
  if (!mounted) {
    return null;
  }
  return (
    <div
      className="hero-variant-toggle"
      role="group"
      aria-label="Choose homepage hero appearance"
    >
      <button
        type="button"
        aria-pressed={variant === "dark"}
        data-active={variant === "dark" ? "true" : "false"}
        onClick={() => selectVariant("dark")}
      >
        Dark
      </button>
      <button
        type="button"
        aria-pressed={variant === "light"}
        data-active={variant === "light" ? "true" : "false"}
        onClick={() => selectVariant("light")}
      >
        Light
      </button>
    </div>
  );
}