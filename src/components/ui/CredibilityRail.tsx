import Image from "next/image";

export function CredibilityRail() {
  return (
    <div className="credibility-rail" aria-label="Trust and experience">
      <div className="credibility-item credibility-item--coventry">
        <Image src="/assets/coventry-university.svg" alt="Coventry University" width={126} height={38} priority />
        <span>Coventry University-owned recruitment</span>
      </div>
      <div className="credibility-item credibility-item--rec">
        <Image src="/assets/rec-member.svg" alt="Recruitment and Employment Confederation member" width={78} height={42} priority />
        <span>REC member*</span>
      </div>
      <div className="credibility-item credibility-item--fact">
        <strong>2005</strong>
        <span>Established</span>
      </div>
      <div className="credibility-item credibility-item--fact">
        <strong>70+ years</strong>
        <span>Collective experience</span>
      </div>
    </div>
  );
}
