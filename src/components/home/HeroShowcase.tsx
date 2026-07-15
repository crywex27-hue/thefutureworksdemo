import { Icon } from "@/components/ui/Icon";
const candidateBenefits = [
  "Explore suitable local roles",
  "Apply with clear, human support",
];
const employerBenefits = [
  "Share the vacancy requirement",
  "Reach relevant regional candidates",
];
function SupportPath({
  audience,
  icon,
  items,
  tone,
}: {
  audience: string;
  icon: "users" | "building";
  items: string[];
  tone: "candidate" | "employer";
}) {
  return (
    <section
      className={`hero-support-card__path hero-support-card__path--${tone}`}
    >
      <h3>
        <Icon name={icon} size={15} />
        {audience}
      </h3>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <span
              className="hero-support-card__marker"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
export function HeroShowcase() {
  return (
    <aside
      className="hero-support-card glass-surface--strong"
      aria-label="Candidate and employer support"
    >
      <div
        className="hero-support-card__accent"
        aria-hidden="true"
      />
      <p className="hero-support-card__kicker">
        Recruitment that works both ways
      </p>
      <h2>
        Local support for candidates and employers.
      </h2>
      <div className="hero-support-card__paths">
        <SupportPath
          audience="For candidates"
          icon="users"
          items={candidateBenefits}
          tone="candidate"
        />
        <SupportPath
          audience="For employers"
          icon="building"
          items={employerBenefits}
          tone="employer"
        />
      </div>
      <p className="hero-support-card__region">
        <Icon name="map" size={14} />
        Coventry, Warwickshire and the West Midlands
      </p>
    </aside>
  );
}
