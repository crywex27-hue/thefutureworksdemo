import Link from "next/link";
import type { JobRecord } from "@/data/jobs";
import { Icon } from "@/components/ui/Icon";

interface JobCardProps {
  job: JobRecord;
  compact?: boolean;
}

export function JobCard({ job, compact = false }: JobCardProps) {
  return (
    <article className={`job-card ${compact ? "job-card--compact" : ""}`}>
      <div className="job-card__head">
        <span className="status-pill">{job.employmentType ?? "Details on request"}</span>
        <span className="job-card__location">Coventry recruitment team</span>
      </div>
      <h3>{job.title}</h3>
      <p className="job-card__salary">{job.salary}</p>
      <div className="job-card__meta">
        <span><Icon name="map" size={17} /> Location confirmed on enquiry</span>
        {job.workingPattern ? <span><Icon name="clock" size={17} /> {job.workingPattern}</span> : <span><Icon name="briefcase" size={17} /> Working pattern on request</span>}
      </div>
      <div className="job-card__footer">
        <span>Human-led candidate support</span>
        <Link href={`/jobs/${job.slug}`}>View role <Icon name="arrow" size={17} /></Link>
      </div>
    </article>
  );
}
