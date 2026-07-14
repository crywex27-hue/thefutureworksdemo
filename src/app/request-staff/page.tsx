import type { Metadata } from "next";
import { PrototypeForm } from "@/components/forms/PrototypeForm";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = { title: "Request staff" };

export default function RequestStaffPage() {
  return (
    <>
      <PageHero eyebrow="Employer recruitment" tone="navy" title={<>Start with the role. <span className="text-blue-light">Build the right route.</span></>} intro="Permanent and temporary recruitment support for employers across Coventry, Warwickshire and the West Midlands." visual={<div className="process-visual process-visual--dark"><span className="process-visual__icon"><Icon name="building" /></span><ol><li><strong>Employer role</strong><span>Need, skills and timescale</span></li><li><strong>Recruitment review</strong><span>Clear, human-led process</span></li><li><strong>Ready to shortlist</strong><span>Continue with the team</span></li></ol></div>} />
      <section className="section"><div className="container form-page-layout"><div><p className="eyebrow eyebrow--blue">Employer route</p><h2>Tell the team what the work needs.</h2><p className="lede">This interactive concept preserves a complete staffing-request route without claiming a live backend.</p></div><PrototypeForm mode="request-staff" /></div></section>
    </>
  );
}
