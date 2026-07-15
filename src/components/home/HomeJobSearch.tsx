import Link from "next/link";
import { JobCard } from "@/components/jobs/JobCard";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { JOBS } from "@/data/jobs";

export function HomeJobSearch() {
  return (
    <section className="section home-search-section" aria-labelledby="home-search-heading">
      <div className="container">
        <Reveal className="section-heading section-heading--split home-search-heading">
          <div><p className="eyebrow eyebrow--green">Find your next role</p><h2 id="home-search-heading">Search current opportunities.</h2></div>
          <p className="lede">Explore permanent and temporary roles supported by a Coventry-based recruitment team.</p>
        </Reveal>

        <Reveal delay={80}>
          <div className="home-search-panel glass-surface">
          <form className="home-job-search" action="/vacancies" method="get" role="search">
            <label className="home-job-search__field" htmlFor="home-job-keyword">
              <span>Job title or keyword</span>
              <span className="input-shell"><Icon name="search" size={18} /><input id="home-job-keyword" name="keyword" type="search" placeholder="e.g. Training Officer" /></span>
            </label>
            <label className="home-job-search__field" htmlFor="home-job-location">
              <span>Location or postcode</span>
              <span className="input-shell"><Icon name="map" size={18} /><input id="home-job-location" name="location" placeholder="e.g. Coventry or CV1" /></span>
            </label>
            <label className="home-job-search__field" htmlFor="home-job-type">
              <span>Role type</span>
              <select id="home-job-type" name="employment" defaultValue="">
                <option value="">Any role type</option>
                <option value="part-time">Part-time</option>
              </select>
            </label>
            <button className="button button--candidate home-job-search__submit" type="submit">Search jobs <Icon name="search" size={17} /></button>

            <details className="home-job-search__advanced">
              <summary><span><Icon name="filter" size={17} /> Advanced filters</span><small>Salary range</small></summary>
              <div className="home-job-search__advanced-fields glass-surface--subtle">
                <label htmlFor="home-job-pay">
                  <span>Salary range</span>
                  <select id="home-job-pay" name="payBand" defaultValue="">
                    <option value="">Any salary</option>
                    <option value="hourly-under-15">Hourly · under £15</option>
                    <option value="annual-35-40">Annual · £35k–£40k</option>
                  </select>
                </label>
                <p>Not seeing the right fit? <Link href="/contact">Register your interest</Link> with the local team.</p>
              </div>
            </details>
          </form>
          </div>
        </Reveal>

        <Reveal className="home-vacancies-heading">
          <div><p className="eyebrow">Current vacancies</p><h3>Roles to explore now.</h3></div>
          <Link className="text-link" href="/vacancies">View all vacancies <Icon name="arrow" size={17} /></Link>
        </Reveal>
        <div className="job-grid home-vacancy-grid">
          {JOBS.map((job, index) => (
            <Reveal className="reveal-fill" delay={index * 70} distance={18} key={job.slug}>
              <JobCard job={job} compact />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
