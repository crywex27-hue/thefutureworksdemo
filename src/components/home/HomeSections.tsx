import Image from "next/image";
import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/Icon";
import { JobCard } from "@/components/jobs/JobCard";
import { JOBS } from "@/data/jobs";
import { SECTORS } from "@/data/sectors";
import { SNAPSHOT_STATS } from "@/data/business-facts";
import { TestimonialCarousel } from "./TestimonialCarousel";

const services: Array<{ icon: IconName; tone: string; title: string; copy: string }> = [
  { icon: "target", tone: "green", title: "Permanent recruitment", copy: "A clear route for candidates and employers looking for a longer-term match." },
  { icon: "clock", tone: "blue", title: "Temporary recruitment", copy: "Support for short and longer temporary requirements across the region." },
  { icon: "spark", tone: "green", title: "Graduate & student opportunity", copy: "Opportunity for graduates and students alongside experienced candidates." },
  { icon: "users", tone: "blue", title: "Open to everyone", copy: "Candidates do not need to be Coventry University students to register interest." },
];

export function HomeSections() {
  return (
    <>
      <section className="snapshot-strip" aria-labelledby="snapshot-heading">
        <div className="container">
          <div className="snapshot-strip__header">
            <div><p className="eyebrow" id="snapshot-heading">Official-site snapshot</p><h2>Regional recruitment, evidenced.</h2></div>
            <span>Recorded 14 July 2026 · not live metrics</span>
          </div>
          <div className="snapshot-grid">
            {SNAPSHOT_STATS.map((stat) => <div className="snapshot-stat" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
          </div>
        </div>
      </section>

      <section className="section audience-section">
        <div className="container">
          <div className="section-heading section-heading--split">
            <div><p className="eyebrow">Choose your route</p><h2>One agency. Two clear journeys.</h2></div>
            <p className="lede">Whether you are ready for your next role or need the right person in place, the first step should feel simple.</p>
          </div>
          <div className="audience-grid">
            <article className="audience-card audience-card--candidate">
              <span className="card-icon"><Icon name="users" /></span>
              <p className="card-label">For candidates</p>
              <h3>Find work that fits where you are going.</h3>
              <p>Permanent and temporary opportunities for experienced candidates, graduates and students.</p>
              <Link href="/candidates">Start your journey <Icon name="arrow" size={18} /></Link>
            </article>
            <article className="audience-card audience-card--employer">
              <span className="card-icon"><Icon name="building" /></span>
              <p className="card-label">For employers</p>
              <h3>Build the team your work needs next.</h3>
              <p>Permanent and temporary recruitment support from a Coventry-based team.</p>
              <Link href="/employers">Employer services <Icon name="arrow" size={18} /></Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section opportunity-section">
        <div className="container">
          <div className="section-heading section-heading--split">
            <div><p className="eyebrow eyebrow--green">Current opportunities</p><h2>Roles ready for the right person.</h2></div>
            <div><p className="lede">Only title and pay details verified in the official homepage snapshot are presented as job facts.</p><Link className="text-link" href="/vacancies">Search all vacancies <Icon name="arrow" size={17} /></Link></div>
          </div>
          <div className="job-grid">{JOBS.map((job) => <JobCard job={job} compact key={job.slug} />)}</div>
        </div>
      </section>

      <section className="section credibility-section">
        <div className="container credibility-layout">
          <div className="credibility-copy">
            <p className="eyebrow eyebrow--light">Credibility, expanded</p>
            <h2>University-backed. Recruitment-focused.</h2>
            <p className="lede">Established in 2005, thefutureworks is a commercial recruitment agency owned by Coventry University and focused on the regional employment market.</p>
            <div className="proof-grid">
              {SNAPSHOT_STATS.slice(0, 4).map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
            </div>
            <p className="snapshot-footnote">Official-site snapshot recorded 14 July 2026. These figures are not live.</p>
          </div>
          <div className="credential-cards">
            <article className="credential-card">
              <Image src="/assets/coventry-university.svg" alt="Coventry University" width={190} height={58} />
              <h3>Owned by Coventry University</h3>
              <p>Institutional ownership, kept distinct from the thefutureworks brand identity.</p>
            </article>
            <article className="credential-card credential-card--rec">
              <Image src="/assets/rec-member.svg" alt="Recruitment and Employment Confederation member" width={116} height={64} />
              <h3>REC membership</h3>
              <p>Stated by the public site; current status and mark permission require verification before launch.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section testimonial-section" aria-labelledby="testimonial-heading">
        <div className="container">
          <div className="section-heading section-heading--split testimonial-heading">
            <div><p className="eyebrow eyebrow--green">People and partnerships</p><h2 id="testimonial-heading">Recruitment is remembered through the experience.</h2></div>
            <p className="lede">Published evidence is separated from clearly marked concept copy, so the interaction can be reviewed without presenting unapproved endorsements as fact.</p>
          </div>
          <TestimonialCarousel />
        </div>
      </section>

      <section className="section services-section">
        <div className="container">
          <div className="section-heading"><p className="eyebrow">Recruitment services</p><h2>The right support, at the right moment.</h2><p className="lede">A bounded service view built only from verified recruitment scope.</p></div>
          <div className="service-grid">
            {services.map((service, index) => (
              <article className={`service-card service-card--${service.tone}`} key={service.title}>
                <span className="ghost-number">0{index + 1}</span><span className="card-icon"><Icon name={service.icon} /></span>
                <h3>{service.title}</h3><p>{service.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section people-section" aria-labelledby="people-heading">
        <div className="container">
          <div className="section-heading section-heading--split">
            <div><p className="eyebrow">Local recruitment support</p><h2 id="people-heading">A real conversation before the next move.</h2></div>
            <p className="lede">Candidate goals and employer requirements are reviewed by a Coventry-based recruitment team serving Warwickshire and the wider West Midlands.</p>
          </div>
          <div className="people-grid">
            <figure className="people-feature">
              <Image src="/images/generated/recruitment-consultation.webp" alt="A recruitment consultant in conversation with a candidate and employer" width={1800} height={1126} sizes="(max-width: 860px) 100vw, 66vw" loading="eager" />
              <figcaption><span>Human-led consultation</span><strong>People, context and role needs considered together.</strong></figcaption>
            </figure>
            <article className="people-aside">
              <div className="people-aside__image"><Image src="/images/generated/candidate-coventry.webp" alt="A professional walking through a contemporary Coventry business district" width={1400} height={1050} sizes="(max-width: 860px) 100vw, 34vw" loading="eager" /></div>
              <div className="people-aside__copy">
                <span className="card-label">Candidate opportunity</span>
                <h3>Experienced candidates, graduates and students are welcome.</h3>
                <p>You do not need to be a Coventry University student to register interest.</p>
                <Link className="text-link" href="/candidates">Candidate support <Icon name="arrow" size={17} /></Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section sectors-section">
        <div className="container sectors-layout">
          <div className="sectors-copy">
            <p className="eyebrow eyebrow--green">Sectors</p>
            <h2>Regional recruitment across core functions.</h2>
            <p className="lede">The sector architecture from the newer concept is retained in a balanced, decision-ready layout.</p>
            <Link className="button button--candidate" href="/vacancies">Explore vacancies <Icon name="arrow" size={17} /></Link>
          </div>
          <div className="sector-grid">
            {SECTORS.map((sector, index) => <Link href="/vacancies" className="sector-card" key={sector}><span>{String(index + 1).padStart(2, "0")}</span><strong>{sector}</strong><Icon name="arrow" size={17} /></Link>)}
          </div>
        </div>
      </section>

      <section className="section final-cta-section">
        <div className="container">
          <div className="final-cta">
            <div><p className="eyebrow">Your next conversation</p><h2>Looking for work—or the person who can move your team forward?</h2></div>
            <div className="button-row"><Link className="button button--navy" href="/vacancies">Find jobs</Link><Link className="button button--white" href="/contact">Talk to the team</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
