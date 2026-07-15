import type { Metadata } from "next";
import { BrandOrb } from "@/components/brand/BrandOrb";
import { PageHero } from "@/components/ui/PageHero";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "Design notes" };

const notes = [
  ["01", "Authority order", "The newer website concept remains the design/layout source. The handoff controls identity, tokens, facts, boundaries and QA."],
  ["02", "Colour semantics", "Green carries candidate, job and progression actions. Blue carries employer, University and trust. Navy carries authority."],
  ["03", "Shared geometry", "All major sections use a 1240px container with 32px desktop, 24px tablet and 20px mobile gutters."],
  ["04", "Controlled type", "Headlines use solid navy or white, moderate weight and balanced line lengths. No rainbow gradients or ultra-black display type."],
  ["05", "Motion boundary", "Only the homepage recruitment-desk orb animates. Header and footer logos are static; reduced-motion removes every non-essential animation."],
  ["06", "Content boundary", "Snapshot figures are dated, missing vacancy fields are explicit and unsupported membership, employer, testimonial or algorithm claims are absent."],
] as const;

export default function DesignNotesPage() {
  redirect("/");
  return (
    <>
      <PageHero eyebrow="Design and implementation notes" title={<>A premium recruitment system with <span className="text-green">evidence built in.</span></>} intro="The correction pass retains the newer concept’s architecture and cards while restoring the supplied thefutureworks identity, content boundaries and technical acceptance criteria." visual={<div className="notes-hero-visual"><BrandOrb size="hero" decorative /><div><span>Concept system</span><strong>Green + blue identity</strong><small>Human recruitment · credible proof · restrained motion</small></div></div>} />
      <section className="section"><div className="container notes-layout"><aside><p className="eyebrow eyebrow--green">Foundation</p><h2>Institutional clarity. Recruitment energy.</h2><p className="lede">Off-white and white surfaces hold the reading experience. Green and blue carry meaning, not decoration.</p><div className="token-grid"><span className="token token--navy">Navy</span><span className="token token--green">Green</span><span className="token token--blue">Blue</span><span className="token token--paper">Off-white</span></div></aside><div className="notes-grid">{notes.map(([n, title, copy]) => <article key={n}><span>{n}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
      <section className="section notes-qa-section"><div className="container"><div className="section-heading"><p className="eyebrow">Build further</p><h2>Production handoff priorities.</h2><p className="lede">Connect approved data and form services without weakening the present accessibility or content boundaries.</p></div><div className="step-grid"><article className="step-card"><span>01</span><h3>Connect vacancy data</h3><p>Map only real fields, keep unknown values explicit and preserve the 404 contract.</p></article><article className="step-card"><span>02</span><h3>Connect forms</h3><p>Add privacy, validation, delivery, spam controls and honest success/error states.</p></article><article className="step-card"><span>03</span><h3>Verify marks</h3><p>Confirm Coventry University and REC permissions and current REC status.</p></article><article className="step-card"><span>04</span><h3>Repeat QA</h3><p>Typecheck, production build, keyboard review, reduced motion and responsive screenshots.</p></article></div></div></section>
    </>
  );
}
