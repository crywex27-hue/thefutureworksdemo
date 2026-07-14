import type { Metadata } from "next";
import Link from "next/link";
import { PrototypeForm } from "@/components/forms/PrototypeForm";
import { BrandOrb } from "@/components/brand/BrandOrb";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { BUSINESS_FACTS } from "@/data/business-facts";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact the Coventry team"
        title={<>A real recruitment conversation <span className="text-blue">starts here.</span></>}
        intro="Candidates and employers share one local point of contact, with clear next steps for each journey."
        actions={<><a className="button button--candidate" href={`tel:${BUSINESS_FACTS.contact.phoneHref}`}>Call the team</a><a className="button button--ghost" href={`mailto:${BUSINESS_FACTS.contact.email}`}>Email us</a></>}
        visual={<div className="contact-hero-visual"><BrandOrb size="lg" decorative /><article><span>Candidates</span><strong>Tell us what you want next.</strong><small>You do not need to be a student.</small></article><article><span>Employers</span><strong>Tell us what the role needs.</strong><small>Permanent and temporary recruitment.</small></article></div>}
      />
      <section className="section">
        <div className="container contact-layout">
          <aside className="contact-details">
            <p className="eyebrow eyebrow--green">Contact details</p><h2>Speak to the Coventry team.</h2><p className="lede">Use the published contact details below.</p>
            <div className="contact-method"><span><Icon name="phone" /></span><div><strong>Phone</strong><a href={`tel:${BUSINESS_FACTS.contact.phoneHref}`}>{BUSINESS_FACTS.contact.phoneDisplay}</a></div></div>
            <div className="contact-method"><span><Icon name="mail" /></span><div><strong>Email</strong><a href={`mailto:${BUSINESS_FACTS.contact.email}`}>{BUSINESS_FACTS.contact.email}</a></div></div>
            <div className="contact-method"><span><Icon name="map" /></span><div><strong>Address</strong><address>{BUSINESS_FACTS.contact.address}</address></div></div>
          </aside>
          <PrototypeForm mode="contact" />
        </div>
      </section>
      <section className="section route-choice-section"><div className="container"><div className="section-heading section-heading--split"><div><p className="eyebrow">Choose your next step</p><h2>Candidate or employer?</h2></div><p className="lede">Distinct routes, one recognisable local recruitment team.</p></div><div className="audience-grid"><article className="audience-card audience-card--candidate"><span className="card-icon"><Icon name="users" /></span><p className="card-label">Candidates</p><h3>Register your interest.</h3><p>Browse verified vacancy snapshots or send a general enquiry.</p><Link href="/vacancies">View vacancies <Icon name="arrow" size={17} /></Link></article><article className="audience-card audience-card--employer"><span className="card-icon"><Icon name="building" /></span><p className="card-label">Employers</p><h3>Discuss a requirement.</h3><p>Tell the recruitment team about a permanent or temporary staffing need.</p><Link href="/request-staff">Request staff <Icon name="arrow" size={17} /></Link></article></div></div></section>
    </>
  );
}
