import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrandOrb } from "@/components/brand/BrandOrb";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = { title: "About" };

const principles: Array<{ icon: IconName; title: string; copy: string }> = [
  { icon: "heart", title: "People first", copy: "Candidate and employer needs guide each recruitment conversation." },
  { icon: "shield", title: "Professional standards", copy: "REC membership supports a trusted, professional recruitment approach." },
  { icon: "users", title: "Human review", copy: "Every search is supported by a real recruitment team." },
  { icon: "compass", title: "Regional value", copy: "Coventry, Warwickshire and the West Midlands remain the geographic focus." },
  { icon: "document", title: "Clear information", copy: "Role details and next steps are presented in plain language." },
  { icon: "spark", title: "Modern clarity", copy: "Professional cards and depth support the content without overpowering it." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About thefutureworks" tone="navy" title={<>Recruitment with a stake in <span className="text-blue-light">the region’s future.</span></>} intro="A commercial recruitment agency established in 2005, owned by Coventry University and focused on Coventry, Warwickshire and the West Midlands." actions={<><Link className="button button--candidate" href="/vacancies">Find jobs</Link><Link className="button button--white" href="/contact">Contact the team</Link></>} visual={<div className="about-hero-visual"><BrandOrb size="hero" decorative /><div><span>Since 2005</span><strong>Commercial recruitment with university ownership.</strong><small>70+ years’ collective experience</small></div></div>} />
      <section className="section"><div className="container story-layout"><div><p className="eyebrow eyebrow--green">Our story</p><h2>Local from the beginning.</h2><p className="lede">thefutureworks supports permanent, temporary, full-time and part-time recruitment across the region. Experienced people, graduates and students are all welcome.</p></div><div className="story-facts"><div><strong>2005</strong><span>Established</span></div><div><strong>70+ years</strong><span>Collective experience</span></div><div><strong>Coventry</strong><span>University-owned</span></div><div><strong>West Midlands</strong><span>Regional focus</span></div></div></div></section>
      <section className="section credibility-section"><div className="container credibility-layout"><div className="credibility-copy"><p className="eyebrow eyebrow--light">Purpose and proof</p><h2>Credibility before the first call.</h2><p className="lede">University ownership, REC membership and long-standing regional experience give every conversation a trusted foundation.</p><div className="proof-grid"><div><strong>2005</strong><span>Established</span></div><div><strong>70+ years</strong><span>Collective experience</span></div><div><strong>Coventry</strong><span>University-owned</span></div><div><strong>REC</strong><span>Member</span></div></div></div><div className="credential-cards"><article className="credential-card"><Image src="/assets/coventry-university.svg" alt="Coventry University" width={190} height={58} /><h3>Owned by Coventry University</h3><p>Institutional backing with a strong regional focus.</p></article><article className="credential-card credential-card--rec"><Image src="/assets/rec-member.svg" alt="Recruitment and Employment Confederation member" width={116} height={64} /><h3>REC membership</h3><p>Professional recruitment standards and human support.</p></article></div></div></section>
      <section className="section"><div className="container"><div className="section-heading"><p className="eyebrow">Service principles</p><h2>Trust shown through the experience.</h2></div><div className="benefit-grid">{principles.map((item) => <article className="benefit-card" key={item.title}><span className="card-icon"><Icon name={item.icon} /></span><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div></div></section>
      <section className="section compact-cta-section"><div className="container"><div className="compact-cta"><div><p className="eyebrow">Work with the team</p><h2>Bring your next role—or next hire—into focus.</h2></div><div className="button-row"><Link className="button button--navy" href="/vacancies">View vacancies</Link><Link className="button button--white" href="/contact">Contact us</Link></div></div></div></section>
    </>
  );
}
