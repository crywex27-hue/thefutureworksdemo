import Link from "next/link";
import { CredibilityRail } from "@/components/ui/CredibilityRail";
import { Icon } from "@/components/ui/Icon";
import { MatchingVisual } from "./MatchingVisual";

export function HomeHero() {
  return (
    <section className="home-hero">
      <div className="container home-hero__inner">
        <div className="home-hero__grid">
          <div className="home-hero__copy">
            <p className="eyebrow eyebrow--trust"><span /> Coventry University-owned recruitment</p>
            <h1>People-first recruitment. <span>Built for this region.</span></h1>
            <p className="hero-intro">Candidate and employer support across Coventry, Warwickshire and the West Midlands—backed by a local team with 70+ years’ collective experience.</p>
            <div className="button-row">
              <Link className="button button--candidate" href="/vacancies">Find jobs <Icon name="arrow" size={17} /></Link>
              <Link className="button button--employer" href="/request-staff">Hire staff <Icon name="arrow" size={17} /></Link>
            </div>
            <p className="hero-microcopy">Permanent, temporary, full-time and part-time recruitment.</p>
            <div className="mobile-trust-summary" aria-label="Homepage trust summary">
              <span>Coventry University-owned</span>
              <span>REC member*</span>
              <span>Established 2005</span>
              <span>70+ years’ experience</span>
            </div>
          </div>
          <div className="home-hero__visual"><MatchingVisual /></div>
        </div>
        <CredibilityRail />
        <p className="hero-verification-note">*REC membership is stated by the public site; current status and mark use must be verified before public launch.</p>
      </div>
    </section>
  );
}
