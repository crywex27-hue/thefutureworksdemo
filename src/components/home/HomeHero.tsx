import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { HeroAudienceSwitcher } from "./HeroAudienceSwitcher";
import { HeroThemeToggle } from "./HeroThemeToggle";
export function HomeHero() {
  return (
    <section
      className="home-hero audience-hero"
      aria-labelledby="home-hero-title"
    >
      <div className="home-hero__bg" aria-hidden="true" />
      <div className="audience-hero__overlay" aria-hidden="true" />
      <div className="container home-hero__inner audience-hero__inner">
        <div className="audience-hero__content">
          <div
            className="audience-hero__trust audience-hero__trust--top"
            aria-label="Trust and experience"
          >
            <span className="audience-hero__trust-item audience-hero__trust-item--university">
              <span className="audience-hero__university-logo-surface">
                <Image
                  className="audience-hero__university-logo"
                  src="/assets/coventry-university.svg"
                  alt="Coventry University"
                  width={96}
                  height={27}
                  priority
                />
              </span>
              <span>University owned</span>
            </span>
            <span className="audience-hero__trust-item audience-hero__trust-item--rec">
              <Image
                className="audience-hero__trust-rec-logo"
                src="/assets/rec-member.svg"
                alt="REC"
                width={48}
                height={24}
                priority
              />
              <span>Corporate Member</span>
            </span>
            <span className="audience-hero__trust-item audience-hero__trust-item--established">
              <span
                className="audience-hero__trust-icon audience-hero__trust-icon--established"
                aria-hidden="true"
              >
                <Icon name="calendar" size={15} />
              </span>
              <span>Established 2005</span>
            </span>
          </div>
          <h1 id="home-hero-title">
            Recruitment that works <span>both ways</span>
          </h1>
          <HeroAudienceSwitcher />
        </div>
      </div>
      <HeroThemeToggle />
</section>
  );
}
