"use client";

import { createPortal } from "react-dom";
import { useEffect, useMemo, useRef, useState } from "react";

type HeroTuneValues = {
  heroHeight: number;
  innerHeight: number;
  innerPaddingTop: number;
  innerPaddingBottom: number;
  innerX: number;
  innerY: number;
  copyX: number;
  copyY: number;
  copyWidth: number;
  titleX: number;
  titleY: number;
  titleScale: number;
  introX: number;
  introY: number;
  introWidth: number;
  actionsX: number;
  actionsY: number;
  actionsGap: number;
  trustX: number;
  trustY: number;
  trustWidth: number;
  cardX: number;
  cardY: number;
  cardWidth: number;
  cardScale: number;
  cardOpacity: number;
  photoX: number;
  photoY: number;
  photoScale: number;
  photoPositionX: number;
  photoPositionY: number;
  photoOpacity: number;
  photoBlur: number;
  overlayOpacity: number;
};

type NumericKey = keyof HeroTuneValues;
type PanelPlacement = "left" | "right" | "bottom";

type ControlDefinition = {
  key: NumericKey;
  label: string;
  min: number;
  max: number;
  step?: number;
  unit?: string;
};

type ControlGroup = {
  title: string;
  controls: ControlDefinition[];
};

const STORAGE_KEY = "tfw.hero-tuner.v1";
const PLACEMENT_KEY = "tfw.hero-tuner.placement.v1";
const ACTIVE_CONTROL_KEY = "tfw.hero-tuner.active-control.v1";

const controlGroups: ControlGroup[] = [
  {
    title: "Hero frame",
    controls: [
      { key: "heroHeight", label: "Section height", min: 420, max: 1100, unit: "px" },
      { key: "innerHeight", label: "Inner height", min: 420, max: 1100, unit: "px" },
      { key: "innerPaddingTop", label: "Top padding", min: 0, max: 180, unit: "px" },
      { key: "innerPaddingBottom", label: "Bottom padding", min: 0, max: 180, unit: "px" },
      { key: "innerX", label: "Whole content X", min: -200, max: 200, unit: "px" },
      { key: "innerY", label: "Whole content Y", min: -200, max: 200, unit: "px" },
    ],
  },
  {
    title: "Left composition",
    controls: [
      { key: "copyX", label: "Copy group X", min: -220, max: 220, unit: "px" },
      { key: "copyY", label: "Copy group Y", min: -220, max: 220, unit: "px" },
      { key: "copyWidth", label: "Copy width", min: 360, max: 900, unit: "px" },
      { key: "titleX", label: "Headline X", min: -160, max: 160, unit: "px" },
      { key: "titleY", label: "Headline Y", min: -160, max: 160, unit: "px" },
      { key: "titleScale", label: "Headline scale", min: 70, max: 130, unit: "%" },
      { key: "introX", label: "Intro X", min: -160, max: 160, unit: "px" },
      { key: "introY", label: "Intro Y", min: -160, max: 160, unit: "px" },
      { key: "introWidth", label: "Intro width", min: 280, max: 760, unit: "px" },
      { key: "actionsX", label: "Buttons X", min: -160, max: 160, unit: "px" },
      { key: "actionsY", label: "Buttons Y", min: -160, max: 160, unit: "px" },
      { key: "actionsGap", label: "Button gap", min: 0, max: 80, unit: "px" },
      { key: "trustX", label: "Trust bar X", min: -180, max: 180, unit: "px" },
      { key: "trustY", label: "Trust bar Y", min: -180, max: 180, unit: "px" },
      { key: "trustWidth", label: "Trust bar width", min: 360, max: 900, unit: "px" },
    ],
  },
  {
    title: "Support card",
    controls: [
      { key: "cardX", label: "Card X", min: -320, max: 320, unit: "px" },
      { key: "cardY", label: "Card Y", min: -320, max: 320, unit: "px" },
      { key: "cardWidth", label: "Card width", min: 240, max: 520, unit: "px" },
      { key: "cardScale", label: "Card scale", min: 70, max: 130, unit: "%" },
      { key: "cardOpacity", label: "Card opacity", min: 10, max: 100, unit: "%" },
    ],
  },
  {
    title: "Background photo",
    controls: [
      { key: "photoX", label: "Photo layer X", min: -400, max: 400, unit: "px" },
      { key: "photoY", label: "Photo layer Y", min: -300, max: 300, unit: "px" },
      { key: "photoScale", label: "Photo scale", min: 80, max: 160, unit: "%" },
      { key: "photoPositionX", label: "Photo focus X", min: 0, max: 100, unit: "%" },
      { key: "photoPositionY", label: "Photo focus Y", min: 0, max: 100, unit: "%" },
      { key: "photoOpacity", label: "Photo opacity", min: 0, max: 100, unit: "%" },
      { key: "photoBlur", label: "Photo blur", min: 0, max: 30, unit: "px" },
      { key: "overlayOpacity", label: "Gradient overlay", min: 0, max: 100, unit: "%" },
    ],
  },
];

const allControls = controlGroups.flatMap((group) => group.controls);

function numberFromCss(value: string, fallback: number) {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? Math.round(parsed) : fallback;
}

function filterBlur(value: string) {
  const match = value.match(/blur\(([-\d.]+)px\)/);
  return match ? numberFromCss(match[1], 0) : 0;
}

function percentagePair(value: string) {
  const matches = value
    .match(/([-\d.]+)%/g)
    ?.map((part) => numberFromCss(part, 0));

  return {
    x: matches?.[0] ?? 100,
    y: matches?.[1] ?? 50,
  };
}

function measureCurrentHero(): HeroTuneValues | null {
  const hero = document.querySelector<HTMLElement>(".home-hero");
  const inner = hero?.querySelector<HTMLElement>(".home-hero__inner");
  const copy = hero?.querySelector<HTMLElement>(".home-hero__copy");
  const title = hero?.querySelector<HTMLElement>(".home-hero__copy h1");
  const intro = hero?.querySelector<HTMLElement>(".hero-intro");
  const actions = hero?.querySelector<HTMLElement>(".home-hero__actions");
  const trust = hero?.querySelector<HTMLElement>(".hero-trust");
  const card = hero?.querySelector<HTMLElement>(".hero-support-card");
  const photo = hero?.querySelector<HTMLElement>(".home-hero__bg");

  if (!hero || !inner || !copy || !title || !intro || !actions || !trust || !card || !photo) {
    return null;
  }

  const innerStyle = getComputedStyle(inner);
  const actionsStyle = getComputedStyle(actions);
  const photoStyle = getComputedStyle(photo);
  const overlayStyle = getComputedStyle(hero, "::before");
  const photoPosition = percentagePair(photoStyle.backgroundPosition);

  return {
    heroHeight: Math.round(hero.getBoundingClientRect().height),
    innerHeight: Math.round(inner.getBoundingClientRect().height),
    innerPaddingTop: numberFromCss(innerStyle.paddingTop, 32),
    innerPaddingBottom: numberFromCss(innerStyle.paddingBottom, 52),
    innerX: 0,
    innerY: 0,
    copyX: 0,
    copyY: 0,
    copyWidth: Math.round(copy.getBoundingClientRect().width),
    titleX: 0,
    titleY: 0,
    titleScale: 100,
    introX: 0,
    introY: 0,
    introWidth: Math.round(intro.getBoundingClientRect().width),
    actionsX: 0,
    actionsY: 0,
    actionsGap: numberFromCss(actionsStyle.columnGap || actionsStyle.gap, 12),
    trustX: 0,
    trustY: 0,
    trustWidth: Math.round(trust.getBoundingClientRect().width),
    cardX: 0,
    cardY: 0,
    cardWidth: Math.round(card.getBoundingClientRect().width),
    cardScale: 100,
    cardOpacity: 100,
    photoX: 0,
    photoY: 0,
    photoScale: 100,
    photoPositionX: photoPosition.x,
    photoPositionY: photoPosition.y,
    photoOpacity: Math.round(numberFromCss(photoStyle.opacity, 1) * 100),
    photoBlur: filterBlur(photoStyle.filter),
    overlayOpacity: Math.round(numberFromCss(overlayStyle.opacity, 1) * 100),
  };
}

function isTuneValues(value: unknown): value is HeroTuneValues {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;

  return controlGroups.every((group) =>
    group.controls.every((control) => typeof candidate[control.key] === "number"),
  );
}

function isPlacement(value: string | null): value is PanelPlacement {
  return value === "left" || value === "right" || value === "bottom";
}

function isNumericKey(value: string | null): value is NumericKey {
  return Boolean(value && allControls.some((control) => control.key === value));
}

function setHeroVariables(hero: HTMLElement, values: HeroTuneValues) {
  const variables: Record<string, string> = {
    "--hero-tune-section-height": `${values.heroHeight}px`,
    "--hero-tune-inner-height": `${values.innerHeight}px`,
    "--hero-tune-padding-top": `${values.innerPaddingTop}px`,
    "--hero-tune-padding-bottom": `${values.innerPaddingBottom}px`,
    "--hero-tune-inner-x": `${values.innerX}px`,
    "--hero-tune-inner-y": `${values.innerY}px`,
    "--hero-tune-copy-x": `${values.copyX}px`,
    "--hero-tune-copy-y": `${values.copyY}px`,
    "--hero-tune-copy-width": `${values.copyWidth}px`,
    "--hero-tune-title-x": `${values.titleX}px`,
    "--hero-tune-title-y": `${values.titleY}px`,
    "--hero-tune-title-scale": String(values.titleScale / 100),
    "--hero-tune-intro-x": `${values.introX}px`,
    "--hero-tune-intro-y": `${values.introY}px`,
    "--hero-tune-intro-width": `${values.introWidth}px`,
    "--hero-tune-actions-x": `${values.actionsX}px`,
    "--hero-tune-actions-y": `${values.actionsY}px`,
    "--hero-tune-actions-gap": `${values.actionsGap}px`,
    "--hero-tune-trust-x": `${values.trustX}px`,
    "--hero-tune-trust-y": `${values.trustY}px`,
    "--hero-tune-trust-width": `${values.trustWidth}px`,
    "--hero-tune-card-x": `${values.cardX}px`,
    "--hero-tune-card-y": `${values.cardY}px`,
    "--hero-tune-card-width": `${values.cardWidth}px`,
    "--hero-tune-card-scale": String(values.cardScale / 100),
    "--hero-tune-card-opacity": String(values.cardOpacity / 100),
    "--hero-tune-photo-x": `${values.photoX}px`,
    "--hero-tune-photo-y": `${values.photoY}px`,
    "--hero-tune-photo-scale": String(values.photoScale / 100),
    "--hero-tune-photo-position-x": `${values.photoPositionX}%`,
    "--hero-tune-photo-position-y": `${values.photoPositionY}%`,
    "--hero-tune-photo-opacity": String(values.photoOpacity / 100),
    "--hero-tune-photo-blur": `${values.photoBlur}px`,
    "--hero-tune-overlay-opacity": String(values.overlayOpacity / 100),
  };

  for (const [name, value] of Object.entries(variables)) {
    hero.style.setProperty(name, value);
  }
}

function clearHeroVariables(hero: HTMLElement) {
  Array.from(hero.style)
    .filter((name) => name.startsWith("--hero-tune-"))
    .forEach((name) => hero.style.removeProperty(name));
}

function TuneControl({
  definition,
  value,
  onChange,
}: {
  definition: ControlDefinition;
  value: number;
  onChange: (value: number) => void;
}) {
  const step = definition.step ?? 1;

  return (
    <label className="hero-tuner__control">
      <span className="hero-tuner__control-head">
        <span>{definition.label}</span>
        <span>
          {value}
          {definition.unit ?? ""}
        </span>
      </span>

      <span className="hero-tuner__control-inputs">
        <input
          type="range"
          min={definition.min}
          max={definition.max}
          step={step}
          value={value}
          onChange={(event) => onChange(Number(event.currentTarget.value))}
        />
        <input
          type="number"
          min={definition.min}
          max={definition.max}
          step={step}
          value={value}
          onChange={(event) => {
            const nextValue = Number(event.currentTarget.value);
            if (Number.isFinite(nextValue)) onChange(nextValue);
          }}
        />
      </span>
    </label>
  );
}

function PlacementButtons({
  placement,
  onChange,
}: {
  placement: PanelPlacement;
  onChange: (placement: PanelPlacement) => void;
}) {
  return (
    <div className="hero-tuner__placement" aria-label="Tuner position">
      {(["left", "bottom", "right"] as const).map((option) => (
        <button
          key={option}
          type="button"
          className={placement === option ? "is-active" : ""}
          aria-pressed={placement === option}
          onClick={() => onChange(option)}
        >
          {option[0].toUpperCase() + option.slice(1)}
        </button>
      ))}
    </div>
  );
}

export function HeroTuner() {
  const baseline = useRef<HeroTuneValues | null>(null);
  const [mounted, setMounted] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(false);
  const [tracking, setTracking] = useState(false);
  const [values, setValues] = useState<HeroTuneValues | null>(null);
  const [copyStatus, setCopyStatus] = useState("Copy values");
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const [placement, setPlacement] = useState<PanelPlacement>("right");
  const [activeKey, setActiveKey] = useState<NumericKey>("heroHeight");

  useEffect(() => {
    setMounted(true);
    const params = new URLSearchParams(window.location.search);
    if (params.get("hero-tune") !== "1") return;

    const measured = measureCurrentHero();
    if (!measured) return;

    baseline.current = measured;
    let initial = measured;

    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      const parsed: unknown = stored ? JSON.parse(stored) : null;
      if (isTuneValues(parsed)) initial = parsed;
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }

    const storedPlacement = window.localStorage.getItem(PLACEMENT_KEY);
    if (isPlacement(storedPlacement)) setPlacement(storedPlacement);

    const storedActiveKey = window.localStorage.getItem(ACTIVE_CONTROL_KEY);
    if (isNumericKey(storedActiveKey)) setActiveKey(storedActiveKey);

    setViewport({ width: window.innerWidth, height: window.innerHeight });
    setValues(initial);
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled || !values) return;
    const hero = document.querySelector<HTMLElement>(".home-hero");
    if (!hero) return;

    hero.dataset.heroTuning = "true";
    setHeroVariables(hero, values);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(values));

    return () => {
      delete hero.dataset.heroTuning;
      clearHeroVariables(hero);
    };
  }, [enabled, values]);

  useEffect(() => {
    if (!enabled) return;
    window.localStorage.setItem(PLACEMENT_KEY, placement);
  }, [enabled, placement]);

  useEffect(() => {
    if (!enabled) return;
    window.localStorage.setItem(ACTIVE_CONTROL_KEY, activeKey);
  }, [activeKey, enabled]);

  useEffect(() => {
    if (!enabled) return;
    const updateViewport = () =>
      setViewport({ width: window.innerWidth, height: window.innerHeight });

    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, [enabled]);

  const trackedPayload = useMemo(() => {
    if (!values) return null;

    return {
      viewport,
      route: mounted ? window.location.pathname : "/",
      panelPlacement: placement,
      activeControl: activeKey,
      values,
    };
  }, [activeKey, mounted, placement, values, viewport]);

  if (!mounted || !enabled || !values || !trackedPayload) return null;

  const activeControl =
    allControls.find((control) => control.key === activeKey) ?? allControls[0];

  const updateValue = (key: NumericKey, nextValue: number) => {
    setValues((current) =>
      current ? { ...current, [key]: nextValue } : current,
    );
  };

  const copyValues = async () => {
    await navigator.clipboard.writeText(JSON.stringify(trackedPayload, null, 2));
    setCopyStatus("Copied");
    window.setTimeout(() => setCopyStatus("Copy values"), 1400);
  };

  const resetValues = () => {
    if (!baseline.current) return;
    window.localStorage.removeItem(STORAGE_KEY);
    setValues(baseline.current);
  };

  return createPortal(
    <div
      className="hero-tuner"
      data-open={open ? "true" : "false"}
      data-placement={placement}
    >
      <button
        className="hero-tuner__toggle"
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
      >
        {open ? "Close tweaks" : "Tweak hero"}
      </button>

      {open ? (
        <aside className="hero-tuner__panel" aria-label="Hero visual tuning controls">
          <header className="hero-tuner__header">
            <div>
              <strong>Hero tuner</strong>
              <span>
                {viewport.width} × {viewport.height}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close hero tuner"
            >
              ×
            </button>
          </header>

          <PlacementButtons placement={placement} onChange={setPlacement} />

          {placement === "bottom" ? (
            <div className="hero-tuner__compact">
              <label className="hero-tuner__compact-selector">
                <span>Value to tweak</span>
                <select
                  value={activeKey}
                  onChange={(event) =>
                    setActiveKey(event.currentTarget.value as NumericKey)
                  }
                >
                  {controlGroups.map((group) => (
                    <optgroup key={group.title} label={group.title}>
                      {group.controls.map((control) => (
                        <option key={control.key} value={control.key}>
                          {control.label}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>

              <div className="hero-tuner__compact-control">
                <TuneControl
                  definition={activeControl}
                  value={values[activeControl.key]}
                  onChange={(nextValue) =>
                    updateValue(activeControl.key, nextValue)
                  }
                />
              </div>

              <div className="hero-tuner__compact-actions">
                <button type="button" onClick={copyValues}>
                  {copyStatus}
                </button>
                <button type="button" onClick={resetValues}>
                  Reset
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="hero-tuner__toolbar">
                <button
                  type="button"
                  onClick={() => setTracking((current) => !current)}
                >
                  {tracking ? "Hide values" : "Track values"}
                </button>
                <button type="button" onClick={copyValues}>
                  {copyStatus}
                </button>
                <button type="button" onClick={resetValues}>
                  Reset
                </button>
              </div>

              {tracking ? (
                <pre className="hero-tuner__tracker">
                  {JSON.stringify(trackedPayload, null, 2)}
                </pre>
              ) : null}

              <div className="hero-tuner__groups">
                {controlGroups.map((group) => (
                  <fieldset className="hero-tuner__group" key={group.title}>
                    <legend>{group.title}</legend>
                    {group.controls.map((control) => (
                      <TuneControl
                        key={control.key}
                        definition={control}
                        value={values[control.key]}
                        onChange={(nextValue) =>
                          updateValue(control.key, nextValue)
                        }
                      />
                    ))}
                  </fieldset>
                ))}
              </div>
            </>
          )}
        </aside>
      ) : null}
    </div>,
    document.body,
  );
}
