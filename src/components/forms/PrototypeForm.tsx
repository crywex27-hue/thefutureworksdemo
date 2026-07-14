"use client";

import { useId, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { JOBS } from "@/data/jobs";

type FormMode = "contact" | "apply" | "request-staff";

interface PrototypeFormProps {
  mode: FormMode;
  defaultJob?: string;
}

const formCopy = {
  contact: { eyebrow: "Send an enquiry", title: "What can the team help with?", submit: "Send enquiry", success: "Your enquiry has been captured in this prototype." },
  apply: { eyebrow: "Candidate application", title: "Share your interest in a role.", submit: "Submit prototype application", success: "Your prototype application is complete." },
  "request-staff": { eyebrow: "Employer request", title: "Tell the team what you need.", submit: "Submit staffing request", success: "Your staffing request has been captured in this prototype." },
} as const;

export function PrototypeForm({ mode, defaultJob }: PrototypeFormProps) {
  const id = useId();
  const [submitted, setSubmitted] = useState(false);
  const copy = formCopy[mode];

  if (submitted) {
    return (
      <div className="form-success" role="status" tabIndex={-1}>
        <span><Icon name="check" /></span>
        <p className="eyebrow">Prototype success state</p>
        <h2>{copy.success}</h2>
        <p>No information was transmitted. In production, this state must connect to the approved form service, privacy controls and error handling.</p>
        <button className="button button--ghost" type="button" onClick={() => setSubmitted(false)}>Return to form</button>
      </div>
    );
  }

  return (
    <div className="prototype-form-card">
      <p className="eyebrow">{copy.eyebrow}</p>
      <h2>{copy.title}</h2>
      <form className="prototype-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
        <div className="form-row">
          <label htmlFor={`${id}-name`}><span>Full name</span><input id={`${id}-name`} name="name" autoComplete="name" required /></label>
          <label htmlFor={`${id}-email`}><span>Email address</span><input id={`${id}-email`} name="email" type="email" autoComplete="email" required /></label>
        </div>
        <div className="form-row">
          <label htmlFor={`${id}-phone`}><span>Phone number</span><input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" /></label>
          {mode === "contact" ? (
            <label htmlFor={`${id}-audience`}><span>I am</span><select id={`${id}-audience`} name="audience" required defaultValue=""><option value="" disabled>Choose one</option><option>Looking for work</option><option>Hiring staff</option><option>Making a general enquiry</option></select></label>
          ) : null}
          {mode === "apply" ? (
            <label htmlFor={`${id}-job`}><span>Role</span><select id={`${id}-job`} name="job" defaultValue={defaultJob ?? ""} required><option value="" disabled>Choose a role</option>{JOBS.map((job) => <option value={job.slug} key={job.slug}>{job.title}</option>)}</select></label>
          ) : null}
          {mode === "request-staff" ? (
            <label htmlFor={`${id}-organisation`}><span>Organisation</span><input id={`${id}-organisation`} name="organisation" autoComplete="organization" required /></label>
          ) : null}
        </div>
        {mode === "apply" ? <label className="form-file" htmlFor={`${id}-cv`}><span>CV document</span><input id={`${id}-cv`} name="cv" type="file" accept=".pdf,.doc,.docx" required /><small>PDF, DOC or DOCX. Prototype only; no upload occurs.</small></label> : null}
        <label htmlFor={`${id}-message`}><span>{mode === "request-staff" ? "Role or staffing requirement" : mode === "apply" ? "Relevant experience or note" : "How can we help?"}</span><textarea id={`${id}-message`} name="message" rows={6} required /></label>
        <label className="consent-row" htmlFor={`${id}-consent`}><input id={`${id}-consent`} name="consent" type="checkbox" required /><span>I understand this is a concept/prototype and no data will be transmitted.</span></label>
        <button className={`button ${mode === "request-staff" ? "button--employer" : "button--candidate"}`} type="submit">{copy.submit} <Icon name="arrow" size={17} /></button>
      </form>
      <p className="form-boundary"><Icon name="shield" size={15} /> Interactive prototype form. Production integration, privacy notice, spam protection and delivery are not included.</p>
    </div>
  );
}
