import { Icon } from "@/components/ui/Icon";

const candidateSteps = [
  "Explore suitable roles",
  "Apply through a clear process",
  "Speak with a local recruitment team",
];

const employerSteps = [
  "Share the vacancy requirement",
  "Reach relevant regional candidates",
  "Receive responsive recruitment support",
];

export function HeroShowcase() {
  return (
    <aside className="hero-support-card glass-surface--strong" aria-label="Candidate and employer support">
      <div className="hero-support-card__accent" aria-hidden="true" />
      <p className="hero-support-card__kicker">Recruitment that works both ways</p>
      <h2>Local support for candidates and employers.</h2>

      <div className="hero-support-card__paths">
        <section className="hero-support-card__path hero-support-card__path--candidate">
          <h3><Icon name="users" size={15} /> For candidates</h3>
          <ol>
            {candidateSteps.map((step, index) => (
              <li key={step}><span aria-hidden="true">{index + 1}</span>{step}</li>
            ))}
          </ol>
          <p className="hero-support-card__mobile-summary">Explore suitable roles, apply through a clear process and speak with a local recruitment team.</p>
        </section>

        <section className="hero-support-card__path hero-support-card__path--employer">
          <h3><Icon name="building" size={15} /> For employers</h3>
          <ol>
            {employerSteps.map((step, index) => (
              <li key={step}><span aria-hidden="true">{index + 1}</span>{step}</li>
            ))}
          </ol>
          <p className="hero-support-card__mobile-summary">Share the vacancy requirement, reach relevant regional candidates and receive responsive support.</p>
        </section>
      </div>

      <p className="hero-support-card__region"><Icon name="map" size={14} /> Coventry, Warwickshire and the West Midlands</p>
    </aside>
  );
}
