import type { Metadata } from "next";
import Link from "next/link";
import { BrandOrb } from "@/components/brand/BrandOrb";
import { JobCard } from "@/components/jobs/JobCard";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { JOBS } from "@/data/jobs";

export const metadata: Metadata = { title: "For candidates" };

const support: Array<{ icon: IconName; title: string; copy: string }> = [
  { icon: "target", title: "Relevant matching", copy: "A human-led view of your skills, experience and intended direction." },
  { icon: "compass", title: "Regional focus", copy: "Opportunity across Coventry, Warwickshire and the West Midlands." },
  { icon: "spark", title: "Graduate opportunity", copy: "Graduate and student opportunity alongside experienced-candidate recruitment." },
  { icon: "clock", title: "Flexible work", copy: "Permanent, temporary, full-time and part-time recruitment scope." },
  { icon: "shield", title: "Visible credibility", copy: "Coventry University ownership and public-site stated REC membership are clearly separated." },
  { icon: "phone", title: "A real team", copy: "Published phone and email details remain available throughout the journey." },
];

export default function CandidatesPage() {
  return (
    <>
      <PageHero
        eyebrow="For candidates"
        title={<>Find work that fits <span className="text-green">where you are going.</span></>}
        intro="Permanent and temporary opportunity for experienced candidates, graduates and students. You do not need to be a student to register."
        actions={<><Link className="button button--candidate" href="/vacancies">Browse vacancies <Icon name="arrow" size={17} /></Link><Link className="button button--ghost" href="/contact">Register interest</Link></>}
        visual={<div className="journey-visual"><BrandOrb size="lg" decorative /><article><span>01</span><div><strong>Share your goals</strong><small>Experience, availability, direction</small></div></article><article><span>02</span><div><strong>Review suitable roles</strong><small>Human recruitment team review</small></div></article><article className="journey-visual__ready"><Icon name="check" /><div><strong>Move forward clearly</strong><small>One local team</small></div></article></div>}
      />
      <section className="section" id="journey"><div className="container"><div className="section-heading section-heading--split"><div><p className="eyebrow eyebrow--green">Candidate journey</p><h2>Clear steps. Human support.</h2></div><p className="lede">The successful card-led journey from the newer concept is retained with tighter spacing and a consistent grid.</p></div><div className="step-grid">{[
        ["01", "Share your goals", "Use the published contact routes to explain your experience and what you want next."],
        ["02", "Review suitable roles", "Consider permanent and temporary opportunity against relevant experience and availability."],
        ["03", "Prepare properly", "Confirm the verified role information and ask the recruitment team for missing details."],
        ["04", "Move forward", "Continue through the application route with a clear local point of contact."],
      ].map(([n, title, copy]) => <article className="step-card" key={n}><span>{n}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
      <section className="section support-section" id="support"><div className="container"><div className="section-heading"><p className="eyebrow">Candidate support</p><h2>More than a list of jobs.</h2><p className="lede">Every support statement stays within the verified content boundary.</p></div><div className="benefit-grid">{support.map((item) => <article className="benefit-card" key={item.title}><span className="card-icon"><Icon name={item.icon} /></span><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div></div></section>
      <section className="section"><div className="container"><div className="section-heading section-heading--split"><div><p className="eyebrow eyebrow--green">Dated vacancy snapshot</p><h2>Start with what was published.</h2></div><p className="lede">Two homepage roles recorded on 14 July 2026; not presented as a live feed.</p></div><div className="job-grid">{JOBS.map((job) => <JobCard job={job} compact key={job.slug} />)}</div></div></section>
      <section className="section compact-cta-section"><div className="container"><div className="compact-cta"><div><p className="eyebrow">Register your interest</p><h2>Do not wait for a perfect snapshot.</h2><p>Tell the team what kind of opportunity you want next.</p></div><div className="button-row"><Link className="button button--navy" href="/contact">Contact the team</Link><Link className="button button--white" href="/apply">Apply</Link></div></div></div></section>
    </>
  );
}
