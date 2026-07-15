import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrandOrb } from "@/components/brand/BrandOrb";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = { title: "For employers" };

const employerBenefits: Array<{ icon: IconName; title: string; copy: string }> = [
  { icon: "target", title: "Requirement-led", copy: "Start with the role, relevant skills, working pattern and timescale." },
  { icon: "users", title: "Human review", copy: "Candidate and employer context stays visible through the recruitment journey." },
  { icon: "compass", title: "Regional focus", copy: "Coventry, Warwickshire and the West Midlands are the service focus." },
  { icon: "clock", title: "Flexible scope", copy: "Permanent, temporary, full-time and part-time recruitment is supported." },
  { icon: "shield", title: "Institutional trust", copy: "Coventry University ownership is visible as a separate credibility signal." },
  { icon: "phone", title: "Direct contact", copy: "A published Coventry phone number and email keep the next step clear." },
];

export default function EmployersPage() {
  return (
    <>
      <PageHero
        eyebrow="For employers"
        tone="navy"
        title={<>Build the team that <span className="text-blue-light">moves the work forward.</span></>}
        intro="Permanent and temporary recruitment support across Coventry, Warwickshire and the West Midlands."
        actions={<><Link className="button button--employer" href="/request-staff">Request staff <Icon name="arrow" size={17} /></Link><Link className="button button--white" href="/contact">Talk to the team</Link></>}
        visual={<div className="employer-hero-visual"><BrandOrb size="lg" decorative /><article><span>Permanent</span><strong>Longer-term recruitment</strong><small>Role and candidate context</small></article><article><span>Temporary</span><strong>Flexible staffing</strong><small>Short or longer requirements</small></article></div>}
      />
      <section className="section" id="services"><div className="container"><div className="section-heading section-heading--split"><div><p className="eyebrow eyebrow--blue">Recruitment services</p><h2>Flexible support. Clear purpose.</h2></div><p className="lede">Choose permanent or temporary recruitment support shaped around the role and your timescale.</p></div><div className="large-service-grid"><article className="large-service-card large-service-card--blue"><span className="card-icon"><Icon name="target" /></span><p className="card-label">Permanent recruitment</p><h3>Find the person who can stay and grow.</h3><p>Frame the role, the relevant skills and the longer-term business need before the shortlist.</p><Link href="/request-staff">Discuss permanent recruitment <Icon name="arrow" size={17} /></Link></article><article className="large-service-card large-service-card--green"><span className="card-icon"><Icon name="clock" /></span><p className="card-label">Temporary recruitment</p><h3>Respond when the staffing need changes.</h3><p>Share short or longer temporary requirements with the Coventry-based recruitment team.</p><Link href="/request-staff">Discuss temporary staffing <Icon name="arrow" size={17} /></Link></article></div></div></section>
      <section className="section process-section" id="process"><div className="container"><div className="section-heading section-heading--split"><div><p className="eyebrow">Employer journey</p><h2>From requirement to shortlist.</h2></div><p className="lede">Four clear steps, one Coventry-based recruitment team.</p></div><div className="step-grid">{[
        ["01", "Define the need", "Share the role, relevant skills, working pattern and timescale."],
        ["02", "Agree the route", "Choose permanent or temporary recruitment based on the requirement."],
        ["03", "Review candidates", "Consider people against the actual requirement and local availability."],
        ["04", "Continue the hire", "Coordinate the next steps with one Coventry-based recruitment team."],
      ].map(([n, title, copy]) => <article className="step-card" key={n}><span>{n}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
      <section className="section employer-trust-section"><div className="container credibility-layout"><div className="credibility-copy"><p className="eyebrow eyebrow--light">Institutional trust</p><h2>Local focus with university ownership.</h2><p className="lede">Commercial recruitment with Coventry University backing, REC membership and long-standing regional experience.</p><div className="proof-grid"><div><strong>2005</strong><span>Established</span></div><div><strong>70+ years</strong><span>Collective experience</span></div><div><strong>3 areas</strong><span>Regional focus</span></div><div><strong>4 formats</strong><span>Permanent, temporary, full-time, part-time</span></div></div></div><div className="credential-cards"><article className="credential-card"><Image src="/assets/coventry-university.svg" alt="Coventry University" width={190} height={58} /><h3>Coventry University-owned</h3><p>Institutional backing with a strong regional focus.</p></article><article className="credential-card credential-card--rec"><Image src="/assets/rec-member.svg" alt="Recruitment and Employment Confederation member" width={116} height={64} /><h3>REC membership</h3><p>Professional recruitment standards and human support.</p></article></div></div></section>
      <section className="section"><div className="container"><div className="section-heading"><p className="eyebrow eyebrow--blue">Employer value</p><h2>Practical support around the hire.</h2></div><div className="benefit-grid">{employerBenefits.map((item) => <article className="benefit-card" key={item.title}><span className="card-icon"><Icon name={item.icon} /></span><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div></div></section>
      <section className="section compact-cta-section"><div className="container"><div className="compact-cta compact-cta--blue"><div><p className="eyebrow">Start with a conversation</p><h2>Tell the team what the role needs.</h2><p>Share the requirement and take the next step with the local team.</p></div><div className="button-row"><Link className="button button--navy" href="/request-staff">Request staff</Link><a className="button button--white" href="mailto:jobs@thefutureworks.co.uk">Email the team</a></div></div></div></section>
    </>
  );
}
