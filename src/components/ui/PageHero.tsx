import type { ReactNode } from "react";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  actions?: ReactNode;
  visual: ReactNode;
  tone?: "navy" | "light" | "green";
}

export function PageHero({ eyebrow, title, intro, actions, visual, tone = "light" }: PageHeroProps) {
  return (
    <section className={`page-hero page-hero--${tone}`}>
      <div className="container page-hero__grid">
        <div className="page-hero__copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lede">{intro}</p>
          {actions ? <div className="button-row">{actions}</div> : null}
        </div>
        <div className="page-hero__visual">{visual}</div>
      </div>
    </section>
  );
}
