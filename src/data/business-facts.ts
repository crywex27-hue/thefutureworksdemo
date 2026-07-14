export type FactStatus =
  | "public-source-verified"
  | "public-source-stated-needs-current-verification"
  | "official-site-snapshot-not-live";

export const BUSINESS_FACTS = {
  researchDate: "2026-07-14",
  positioning: "High-fidelity concept/prototype; not the official website",
  identity: {
    name: "thefutureworks",
    established: 2005,
    ownership: "Owned by Coventry University",
    address:
      "Coventry University Campus, Charles Ward Building (145), Cox Street, Coventry, CV1 5FJ",
    coverage: ["Coventry", "Warwickshire", "West Midlands"],
    opportunityTypes: ["permanent", "temporary", "full-time", "part-time"],
    candidateScope:
      "Experienced candidates, graduates and students; candidates do not need to be students",
    collectiveRecruitmentExperienceYears: 70,
  },
  credibility: {
    coventryUniversityOwned: {
      value: true,
      status: "public-source-verified" as FactStatus,
    },
    recMember: {
      value: true,
      status: "public-source-stated-needs-current-verification" as FactStatus,
    },
  },
  snapshot: {
    status: "official-site-snapshot-not-live" as FactStatus,
    date: "14 July 2026",
    jobsPosted: 2456,
    positionsFilled: 953,
    companiesSupplied: 257,
    repeatCustomers: 232,
    candidatesRegistered: 8196,
  },
  contact: {
    email: "jobs@thefutureworks.co.uk",
    phoneDisplay: "+44 (0) 24 7615 8815",
    phoneHref: "+442476158815",
    address:
      "Coventry University Campus, Charles Ward Building (145), Cox Street, Coventry, CV1 5FJ",
  },
} as const;

export const SNAPSHOT_STATS = [
  { value: "2,456", label: "jobs posted" },
  { value: "953", label: "positions filled" },
  { value: "257", label: "companies supplied" },
  { value: "232", label: "repeat customers" },
  { value: "8,196", label: "candidates registered" },
] as const;
