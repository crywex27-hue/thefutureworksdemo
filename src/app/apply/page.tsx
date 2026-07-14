import type { Metadata } from "next";
import { PrototypeForm } from "@/components/forms/PrototypeForm";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = { title: "Apply" };

export default async function ApplyPage({ searchParams }: { searchParams: Promise<{ job?: string }> }) {
  const { job } = await searchParams;
  return (
    <>
      <PageHero eyebrow="Apply" title={<>Put your next move <span className="text-green">into focus.</span></>} intro="A functional prototype route for the candidate application journey. No information leaves this concept." visual={<div className="process-visual"><span className="process-visual__icon"><Icon name="document" /></span><ol><li><strong>Choose a role</strong><span>Use only the verified snapshot</span></li><li><strong>Share your CV</strong><span>Prototype upload control</span></li><li><strong>Team review</strong><span>Human-led next step</span></li></ol></div>} />
      <section className="section"><div className="container form-page-layout"><div><p className="eyebrow eyebrow--green">Candidate route</p><h2>Open to students and non-students.</h2><p className="lede">The verified candidate scope includes experienced candidates, graduates and students. You do not need to be a Coventry University student.</p></div><PrototypeForm mode="apply" defaultJob={job} /></div></section>
    </>
  );
}
