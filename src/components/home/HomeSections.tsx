import Image from "next/image";
import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SECTORS } from "@/data/sectors";
import { TestimonialCarousel } from "./TestimonialCarousel";
import { HomeJobSearch } from "./HomeJobSearch";

const services: Array<{ icon: IconName; tone: string; title: string; copy: string }> = [
  { icon: "target", tone: "green", title: "Permanent recruitment", copy: "A clear route for candidates and employers looking for a longer-term match." },
  { icon: "clock", tone: "blue", title: "Temporary recruitment", copy: "Support for short and longer temporary requirements across the region." },
  { icon: "spark", tone: "green", title: "Graduate & student opportunity", copy: "Opportunity for graduates and students alongside experienced candidates." },
  { icon: "users", tone: "blue", title: "Open to everyone", copy: "Candidates do not need to be Coventry University students to register interest." },
];

export function HomeSections() {
  return (
    <>
      <HomeJobSearch />
      <section className="section audience-section">
        <div className="container">
          <Reveal className="section-heading section-heading--split">
            <div><p className="eyebrow">Choose your route</p><h2>One agency. Two clear journeys.</h2></div>
            <p className="lede">Whether you are ready for your next role or need the right person in place, the first step should feel simple.</p>
          </Reveal>
          <div className="audience-grid">
            <Reveal className="reveal-fill" direction="left">
              <article className="audience-card audience-card--candidate">
                <span className="card-icon"><Icon name="users" /></span>
                <p className="card-label">For candidates</p>
                <h3>Find work that fits where you are going.</h3>
                <p>Permanent and temporary opportunities for experienced candidates, graduates and students.</p>
                <Link href="/candidates">Start your journey <Icon name="arrow" size={18} /></Link>
              </article>
            </Reveal>
            <Reveal className="reveal-fill" direction="right" delay={80}>
              <article className="audience-card audience-card--employer">
                <span className="card-icon"><Icon name="building" /></span>
                <p className="card-label">For employers</p>
                <h3>Build the team your work needs next.</h3>
                <p>Permanent and temporary recruitment support from a Coventry-based team.</p>
                <Link href="/employers">Employer services <Icon name="arrow" size={18} /></Link>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section testimonial-section" aria-labelledby="testimonial-heading">
        <div className="container">
          <Reveal className="section-heading section-heading--split testimonial-heading">
            <div><p className="eyebrow eyebrow--green">People and partnerships</p><h2 id="testimonial-heading">Recruitment is remembered through the experience.</h2></div>
            <p className="lede">Clear communication, local knowledge and thoughtful support shape every candidate and employer conversation.</p>
          </Reveal>
          <Reveal delay={80}>
            <TestimonialCarousel />
          </Reveal>
        </div>
      </section>


      <section className="section services-section">
        <div className="container">
          <Reveal className="section-heading"><p className="eyebrow">Recruitment services</p><h2>The right support, at the right moment.</h2><p className="lede">Permanent and temporary recruitment shaped around people, roles and regional opportunity.</p></Reveal>
          <div className="service-grid">
            {services.map((service, index) => (
              <Reveal className="reveal-fill" delay={index * 70} distance={18} key={service.title}>
                <article className={`service-card service-card--${service.tone}`}>
                  <span className="ghost-number">0{index + 1}</span><span className="card-icon"><Icon name={service.icon} /></span>
                  <h3>{service.title}</h3><p>{service.copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section people-section" aria-labelledby="people-heading">
        <div className="container">
          <Reveal className="section-heading section-heading--split">
            <div><p className="eyebrow">Local recruitment support</p><h2 id="people-heading">A real conversation before the next move.</h2></div>
            <p className="lede">Candidate goals and employer requirements are reviewed by a Coventry-based recruitment team serving Warwickshire and the wider West Midlands.</p>
          </Reveal>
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
            <p className="lede">Search across the business functions and specialist areas supported by the local recruitment team.</p>
            <Link className="button button--candidate" href="/vacancies">Explore vacancies <Icon name="arrow" size={17} /></Link>
          </div>
          <div className="sector-grid">
            {SECTORS.map((sector, index) => (
              <Reveal className="reveal-fill" delay={(index % 3) * 60} distance={18} key={sector}>
                <Link href="/vacancies" className="sector-card"><span>{String(index + 1).padStart(2, "0")}</span><strong>{sector}</strong><Icon name="arrow" size={17} /></Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section final-cta-section">
        <div className="container">
          <Reveal className="final-cta" direction="none" scale={0.98} distance={0}>
            <div><p className="eyebrow">Your next conversation</p><h2>Looking for work—or the person who can move your team forward?</h2></div>
            <div className="button-row"><Link className="button button--navy" href="/vacancies">Find jobs</Link><Link className="button button--white" href="/contact">Talk to the team</Link></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
