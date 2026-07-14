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
        <span className="snapshot-label">Snapshot · {job.sourceSnapshotDate}</span>
      </div>
      <h3>{job.title}</h3>
      <p className="job-card__salary">{job.salary}</p>
      <div className="job-card__meta">
        <span><Icon name="map" size={17} /> Location not published</span>
        {job.workingPattern ? <span><Icon name="clock" size={17} /> {job.workingPattern}</span> : <span><Icon name="briefcase" size={17} /> Pattern not published</span>}
      </div>
      <div className="job-card__footer">
        <span>Official-site vacancy snapshot</span>
        <Link href={`/jobs/${job.slug}`}>View role <Icon name="arrow" size={17} /></Link>
      </div>
    </article>
  );
}
