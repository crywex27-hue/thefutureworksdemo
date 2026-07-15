import Image from "next/image";
import { BrandOrb } from "@/components/brand/BrandOrb";
import { Icon } from "@/components/ui/Icon";

export function HeroShowcase() {
  return (
    <aside className="hero-trust-card glass-surface--strong" aria-label="Local recruitment credentials">
      <div className="hero-trust-card__accent" aria-hidden="true" />
      <div className="hero-trust-card__head">
        <BrandOrb size="md" animated decorative />
        <div>
          <span className="hero-trust-card__kicker">Trusted local recruitment</span>
          <h2>Backed locally. Built around people.</h2>
        </div>
      </div>
      <div className="hero-trust-card__credentials">
        <span className="hero-trust-card__credential"><Image src="/assets/coventry-university.svg" alt="Coventry University" width={86} height={28} priority /><strong>University-owned</strong></span>
        <span className="hero-trust-card__credential hero-trust-card__credential--rec"><Image src="/assets/rec-member.svg" alt="REC member" width={42} height={42} priority /><strong>REC member</strong></span>
      </div>
      <p className="hero-trust-card__experience"><strong>Established 2005</strong><span>70+ years’ collective recruitment experience</span></p>
      <div className="hero-trust-card__support"><span><Icon name="users" size={16} /> Candidate support</span><span><Icon name="building" size={16} /> Employer support</span></div>
      <p className="hero-trust-card__region"><Icon name="map" size={16} /> Coventry, Warwickshire &amp; the West Midlands</p>
    </aside>
  );
}
