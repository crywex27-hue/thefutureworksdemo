import type { Metadata } from "next";
import { PrototypeForm } from "@/components/forms/PrototypeForm";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = { title: "Apply" };

export default async function ApplyPage({ searchParams }: { searchParams: Promise<{ job?: string }> }) {
  const { job } = await searchParams;
  return (
    <>
      <PageHero eyebrow="Apply" title={<>Put your next move <span className="text-green">into focus.</span></>} intro="Share your experience and interest in a role with the Coventry recruitment team." visual={<div className="process-visual"><span className="process-visual__icon"><Icon name="document" /></span><ol><li><strong>Choose a role</strong><span>Review the role details</span></li><li><strong>Share your CV</strong><span>Add your experience</span></li><li><strong>Team review</strong><span>Human-led next step</span></li></ol></div>} />
      <section className="section"><div className="container form-page-layout"><div><p className="eyebrow eyebrow--green">Candidate route</p><h2>Open to students and non-students.</h2><p className="lede">Experienced candidates, graduates and students are welcome. You do not need to be a Coventry University student.</p></div><PrototypeForm mode="apply" defaultJob={job} /></div></section>
    </>
  );
}
