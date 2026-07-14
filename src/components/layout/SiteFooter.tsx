import Link from "next/link";
import { TheFutureWorksLogo } from "@/components/brand/TheFutureWorksLogo";
import { BUSINESS_FACTS } from "@/data/business-facts";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <TheFutureWorksLogo variant="footer" href="/" />
          <p>Commercial recruitment support across Coventry, Warwickshire and the West Midlands since 2005.</p>
          <div className="footer-contact">
            <a href={`mailto:${BUSINESS_FACTS.contact.email}`}>{BUSINESS_FACTS.contact.email}</a>
            <a href={`tel:${BUSINESS_FACTS.contact.phoneHref}`}>{BUSINESS_FACTS.contact.phoneDisplay}</a>
          </div>
        </div>
        <div className="footer-column">
          <h2>For candidates</h2>
          <Link href="/vacancies">Current vacancies</Link>
          <Link href="/candidates#journey">How it works</Link>
          <Link href="/apply">Apply</Link>
          <Link href="/contact">Register interest</Link>
        </div>
        <div className="footer-column">
          <h2>For employers</h2>
          <Link href="/employers">Recruitment services</Link>
          <Link href="/employers#process">Our process</Link>
          <Link href="/request-staff">Request staff</Link>
          <Link href="/contact">Talk to the team</Link>
        </div>
        <div className="footer-column">
          <h2>Organisation</h2>
          <Link href="/about">About</Link>
          <Link href="/design-notes">Design notes</Link>
          <a href="https://www.thefutureworks.org.uk/" target="_blank" rel="noreferrer">Official website</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>Concept/prototype only · Content snapshot researched 14 July 2026.</span>
        <span>REC status and mark use require verification before public launch.</span>
      </div>
    </footer>
  );
}
