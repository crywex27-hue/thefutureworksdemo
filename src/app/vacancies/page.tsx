import type { Metadata } from "next";
import Link from "next/link";
import { BrandOrb } from "@/components/brand/BrandOrb";
import { JobExplorer } from "@/components/jobs/JobExplorer";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { JOBS } from "@/data/jobs";

export const metadata: Metadata = { title: "Current vacancies" };

export default function VacanciesPage() {
  return (
    <>
      <PageHero
        eyebrow="Current vacancy snapshot"
        title={<>Search roles with <span className="text-green">the facts clearly marked.</span></>}
        intro="A focused vacancy experience for opportunity across Coventry, Warwickshire and the West Midlands. Missing source fields are shown honestly."
        actions={<><a className="button button--candidate" href="#open-roles">Search roles <Icon name="arrow" size={17} /></a><Link className="button button--ghost" href="/contact">Register your CV</Link></>}
        visual={<div className="vacancy-hero-card"><div className="vacancy-hero-card__orb"><BrandOrb size="lg" decorative /></div>{JOBS.map((job) => <article key={job.slug}><span>{job.employmentType ?? "Current snapshot"}</span><strong>{job.shortTitle}</strong><small>{job.salary}</small></article>)}</div>}
      />
      <section className="section" id="open-roles">
        <div className="container">
          <div className="section-heading section-heading--split"><div><p className="eyebrow eyebrow--green">Open roles</p><h2>Current official homepage snapshot.</h2></div><p className="lede">Two source-backed vacancy records, dated 14 July 2026. This prototype does not present them as a live feed.</p></div>
          <JobExplorer />
        </div>
      </section>
      <section className="section compact-cta-section"><div className="container"><div className="compact-cta"><div><p className="eyebrow">Keep the conversation open</p><h2>Cannot see the right role?</h2><p>Register your interest with the Coventry-based recruitment team.</p></div><div className="button-row"><Link className="button button--navy" href="/contact">Register interest</Link><a className="button button--white" href="tel:+442476158815">Call the team</a></div></div></div></section>
    </>
  );
}
