export type EmploymentType = "Part-time";
export type PayBand = "hourly-under-15" | "annual-35-40";

export interface JobRecord {
  slug: string;
  title: string;
  shortTitle: string;
  salary: string;
  payBand: PayBand;
  employmentType: EmploymentType | null;
  workingPattern: string | null;
  location: string | null;
  sourceSnapshotDate: string;
}

export const JOBS: readonly JobRecord[] = [
  {
    slug: "cleaner-part-time-0900-1300",
    title: "Cleaner (Part Time 09:00–13:00)",
    shortTitle: "Cleaner",
    salary: "£12.71 per hour",
    payBand: "hourly-under-15",
    employmentType: "Part-time",
    workingPattern: "09:00–13:00",
    location: null,
    sourceSnapshotDate: "14 July 2026",
  },
  {
    slug: "training-officer",
    title: "Training Officer",
    shortTitle: "Training Officer",
    salary: "£35,000–£38,000 per annum",
    payBand: "annual-35-40",
    employmentType: null,
    workingPattern: null,
    location: null,
    sourceSnapshotDate: "14 July 2026",
  },
] as const;

export function getJobBySlug(slug: string): JobRecord | undefined {
  return JOBS.find((job) => job.slug === slug);
}
