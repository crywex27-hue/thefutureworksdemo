"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

type Audience = "candidates" | "employers";

const AUDIENCE_CONTENT = {
  candidates: {
    label: "For candidates",
    icon: "users" as const,
    benefits: [
      "Browse current local opportunities",
      "Clear guidance from a local recruitment team",
      "Permanent and temporary roles across the region",
    ],
    primary: { href: "/vacancies", label: "Search jobs" },
    secondary: { href: "/candidates", label: "Candidate support" },
  },
  employers: {
    label: "For employers",
    icon: "building" as const,
    benefits: [
      "Share your vacancy requirement",
      "Reach relevant candidates across Coventry and the region",
      "Permanent and temporary recruitment support",
    ],
    primary: { href: "/request-staff", label: "Hire staff" },
    secondary: { href: "/contact", label: "Talk to our team" },
  },
} as const;

export function HeroAudienceSwitcher() {
  const [audience, setAudience] = useState<Audience>("candidates");
  const content = AUDIENCE_CONTENT[audience];

  return (
    <div className="audience-switcher" data-audience={audience}>
      <div className="audience-switcher__tabs" role="tablist" aria-label="Choose your recruitment journey">
        {(Object.keys(AUDIENCE_CONTENT) as Audience[]).map((key) => {
          const item = AUDIENCE_CONTENT[key];
          const selected = audience === key;

          return (
            <button
              key={key}
              id={`audience-tab-${key}`}
              className="audience-switcher__tab"
              data-active={selected ? "true" : "false"}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`audience-panel-${key}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setAudience(key)}
            >
              <Icon name={item.icon} size={16} />
              {item.label}
            </button>
          );
        })}
      </div>

      <div
        id={`audience-panel-${audience}`}
        className="audience-switcher__panel"
        role="tabpanel"
        aria-labelledby={`audience-tab-${audience}`}
        aria-live="polite"
      >
        <ul className="audience-switcher__benefits">
          {content.benefits.map((benefit) => (
            <li key={benefit}>
              <span aria-hidden="true" />
              {benefit}
            </li>
          ))}
        </ul>

        <div className="audience-switcher__actions">
          <Link
            className={`button audience-switcher__primary audience-switcher__primary--${audience}`}
            href={content.primary.href}
          >
            {content.primary.label}
            <Icon name="arrow" size={17} />
          </Link>

          <Link className="audience-switcher__secondary" href={content.secondary.href}>
            {content.secondary.label}
            <Icon name="arrow" size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
