import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { JOBS, getJobBySlug } from "@/data/jobs";

export function generateStaticParams() {
  return JOBS.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  return { title: job ? `${job.title} — vacancy snapshot` : "Role not found" };
}

export default async function JobDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) notFound();

  return (
    <section className="section job-detail-page">
      <div className="container job-detail-layout">
        <article className="job-detail-card">
          <Link className="back-link" href="/vacancies">← Back to vacancies</Link>
          <div className="job-card__head"><span className="status-pill">{job.employmentType ?? "Details on request"}</span><span className="snapshot-label">Snapshot · {job.sourceSnapshotDate}</span></div>
          <h1>{job.title}</h1>
          <p className="job-detail-salary">{job.salary}</p>
          <div className="job-fact-grid">
            <div><Icon name="map" /><span>Location</span><strong>Not published in source snapshot</strong></div>
            <div><Icon name="clock" /><span>Working pattern</span><strong>{job.workingPattern ?? "Not published in source snapshot"}</strong></div>
          </div>
          <div className="content-boundary"><Icon name="shield" /><div><h2>What is verified</h2><p>The public homepage snapshot verified this role title and pay. Employer, location, contract, sector, workplace mode and posting date are not invented in this concept.</p></div></div>
          <h2>Ask the recruitment team for the complete role details.</h2>
          <p>The official contact route is preserved so a candidate can continue without relying on unsupported prototype copy.</p>
          <div className="button-row"><Link className="button button--candidate" href={`/apply?job=${job.slug}`}>Apply for this role <Icon name="arrow" size={17} /></Link><a className="button button--ghost" href={`mailto:jobs@thefutureworks.co.uk?subject=${encodeURIComponent(job.title)}`}>Email the team</a></div>
        </article>
        <aside className="job-detail-aside"><p className="eyebrow">Need help?</p><h2>Speak to a real team.</h2><p>Call or email the Coventry office to confirm the full vacancy information.</p><a href="tel:+442476158815">+44 (0) 24 7615 8815</a><a href="mailto:jobs@thefutureworks.co.uk">jobs@thefutureworks.co.uk</a></aside>
      </div>
    </section>
  );
}
