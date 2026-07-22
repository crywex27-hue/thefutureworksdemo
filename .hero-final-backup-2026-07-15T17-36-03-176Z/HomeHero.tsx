import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { HeroShowcase } from "./HeroShowcase";
import { HeroTuner } from "./HeroTuner";

export function HomeHero() {
  return (
    <section className="home-hero">
      <div className="home-hero__bg" aria-hidden="true" />
      <div className="container home-hero__inner">
        <div className="home-hero__copy">
          <h1>
            <span className="home-hero__line">People-first recruitment.</span>
            <span className="home-hero__line">Built for <span className="home-hero__line--accent">Coventry</span></span>
            <span className="home-hero__line">and the region.</span>
          </h1>
          <p className="hero-intro">Permanent and temporary recruitment for candidates and employers across Coventry, Warwickshire and the West Midlands.</p>
          <div className="button-row home-hero__actions">
            <Link className="button button--candidate" href="/vacancies">Find jobs <Icon name="arrow" size={17} /></Link>
            <Link className="button button--employer" href="/request-staff">Hire staff <Icon name="arrow" size={17} /></Link>
          </div>

          <div className="hero-trust" aria-label="Institutional trust and recruitment experience">
            <div className="hero-trust__org">
              <Image src="/assets/coventry-university.svg" alt="Coventry University" width={93} height={26} priority />
              <span>Owned by<br />Coventry University</span>
            </div>

            <div className="hero-trust__membership">
              <span className="hero-trust__rec-chip">
                <Image src="/assets/rec-member.svg" alt="REC" width={36} height={18} priority />
              </span>
              <span>REC member</span>
            </div>

            <div className="hero-trust__experience">
              <strong>Established 2005</strong>
              <span>70+ years’ collective recruitment experience</span>
            </div>
          </div>
        </div>

        <HeroShowcase />
      </div>
          <HeroTuner />
    </section>
  );
}
