import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { HeroShowcase } from "./HeroShowcase";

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
          <div className="hero-trust glass-surface--subtle" aria-label="Trust and experience">
            <span className="hero-trust__item hero-trust__item--university">
              <Image src="/assets/coventry-university.svg" alt="" width={72} height={24} priority />
              <strong>Coventry University-owned</strong>
            </span>
            <span className="hero-trust__item hero-trust__item--rec">
              <Image src="/assets/rec-member.svg" alt="" width={25} height={25} priority />
              <strong>REC member</strong>
            </span>
            <span className="hero-trust__item">
              <strong>Established 2005</strong>
            </span>
            <span className="hero-trust__item hero-trust__item--experience">
              <strong>70+ years’ collective<br />recruitment experience</strong>
            </span>
          </div>
        </div>
        <HeroShowcase />
      </div>
    </section>
  );
}
