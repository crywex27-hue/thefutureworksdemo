"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { TESTIMONIALS } from "@/data/testimonials";

const wrap = (value: number) => (value + TESTIMONIALS.length) % TESTIMONIALS.length;

export function TestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStart = useRef<number | null>(null);
  const active = TESTIMONIALS[activeIndex];
  const preview = TESTIMONIALS[wrap(activeIndex + 1)];
  const hasMultiple = TESTIMONIALS.length > 1;

  const move = (direction: number) => setActiveIndex((current) => wrap(current + direction));

  return (
    <div
      className="testimonial-carousel"
      aria-roledescription="carousel"
      aria-label="Candidate and employer perspectives"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}
      onTouchStart={(event) => { touchStart.current = event.changedTouches[0]?.clientX ?? null; }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return;
        const distance = (event.changedTouches[0]?.clientX ?? touchStart.current) - touchStart.current;
        if (Math.abs(distance) > 45) move(distance > 0 ? -1 : 1);
        touchStart.current = null;
      }}
    >
      <div className="testimonial-stage" aria-live="polite">
        <TestimonialCard testimonial={active} prominent />
        {hasMultiple ? <TestimonialCard testimonial={preview} preview /> : null}
      </div>

      {hasMultiple ? <div className="testimonial-controls">
        <div className="testimonial-arrows">
          <button type="button" className="glass-surface--subtle" aria-label="Show previous testimonial" onClick={() => move(-1)}>
            <Icon name="arrow" size={18} className="arrow-reverse" />
          </button>
          <button type="button" className="glass-surface--subtle" aria-label="Show next testimonial" onClick={() => move(1)}>
            <Icon name="arrow" size={18} />
          </button>
        </div>
        <div className="testimonial-dots" role="group" aria-label="Choose testimonial">
          {TESTIMONIALS.map((testimonial, index) => (
            <button
              type="button"
              key={`${testimonial.kind}-${testimonial.attribution}`}
              className={index === activeIndex ? "is-active" : ""}
              aria-label={`Show testimonial ${index + 1} of ${TESTIMONIALS.length}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
        <span className="testimonial-count">{String(activeIndex + 1).padStart(2, "0")} / {String(TESTIMONIALS.length).padStart(2, "0")}</span>
      </div> : null}
    </div>
  );
}

function TestimonialCard({
  testimonial,
  prominent = false,
  preview = false,
}: {
  testimonial: (typeof TESTIMONIALS)[number];
  prominent?: boolean;
  preview?: boolean;
}) {
  return (
    <article className={`testimonial-card ${prominent ? "testimonial-card--prominent" : ""} ${preview ? "testimonial-card--preview" : ""}`} aria-hidden={preview || undefined}>
      <div className="testimonial-card__top">
        <span className={`testimonial-kind testimonial-kind--${testimonial.kind.toLowerCase()}`}>{testimonial.kind}</span>
      </div>
      <blockquote>“{testimonial.quote}”</blockquote>
      <footer>
        <strong>{testimonial.attribution}</strong>
        <span>{testimonial.context}</span>
      </footer>
    </article>
  );
}
