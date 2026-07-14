"use client";

import { useMemo, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { JobCard } from "./JobCard";
import { JOBS, type PayBand } from "@/data/jobs";

type FilterKey = "keyword" | "location" | "radius" | "employment" | "payBand";

interface Filters {
  keyword: string;
  location: string;
  radius: string;
  employment: string;
  payBand: "" | PayBand;
}

const EMPTY_FILTERS: Filters = { keyword: "", location: "", radius: "10", employment: "", payBand: "" };

function AdvancedControls({ filters, update, prefix }: { filters: Filters; update: (key: FilterKey, value: string) => void; prefix: string }) {
  return (
    <div className="advanced-controls">
      <label htmlFor={`${prefix}-employment`}>
        <span>Employment type</span>
        <select id={`${prefix}-employment`} value={filters.employment} onChange={(event) => update("employment", event.target.value)}>
          <option value="">Any published type</option>
          <option value="part-time">Part-time</option>
        </select>
      </label>
      <label htmlFor={`${prefix}-pay`}>
        <span>Salary range</span>
        <select id={`${prefix}-pay`} value={filters.payBand} onChange={(event) => update("payBand", event.target.value)}>
          <option value="">Any published pay</option>
          <option value="hourly-under-15">Hourly · under £15</option>
          <option value="annual-35-40">Annual · £35k–£40k</option>
        </select>
      </label>
    </div>
  );
}

export function JobExplorer() {
  const [draft, setDraft] = useState<Filters>(EMPTY_FILTERS);
  const [applied, setApplied] = useState<Filters>(EMPTY_FILTERS);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  const updateDraft = (key: FilterKey, value: string) => setDraft((current) => ({ ...current, [key]: value }));

  const results = useMemo(() => JOBS.filter((job) => {
    const keyword = applied.keyword.trim().toLowerCase();
    const location = applied.location.trim().toLowerCase();
    const matchesKeyword = !keyword || job.title.toLowerCase().includes(keyword);
    const matchesLocation = !location || Boolean(job.location?.toLowerCase().includes(location));
    const matchesEmployment = !applied.employment || job.employmentType?.toLowerCase() === applied.employment;
    const matchesPay = !applied.payBand || job.payBand === applied.payBand;
    return matchesKeyword && matchesLocation && matchesEmployment && matchesPay;
  }), [applied]);

  const chips = useMemo(() => {
    const items: Array<{ key: FilterKey; label: string }> = [];
    if (applied.keyword) items.push({ key: "keyword", label: `Keyword: ${applied.keyword}` });
    if (applied.location) {
      items.push({ key: "location", label: `Location: ${applied.location}` });
      items.push({ key: "radius", label: `Within ${applied.radius} miles` });
    }
    if (applied.employment) items.push({ key: "employment", label: "Part-time" });
    if (applied.payBand) items.push({ key: "payBand", label: applied.payBand === "hourly-under-15" ? "Hourly · under £15" : "Annual · £35k–£40k" });
    return items;
  }, [applied]);

  const applyFilters = () => setApplied({ ...draft });
  const clearAll = () => { setDraft(EMPTY_FILTERS); setApplied(EMPTY_FILTERS); };
  const removeFilter = (key: FilterKey) => {
    const next = { ...applied, [key]: key === "radius" ? "10" : "" } as Filters;
    if (key === "location" || key === "radius") { next.location = ""; next.radius = "10"; }
    setApplied(next);
    setDraft(next);
  };
  const closeDialog = () => {
    dialogRef.current?.close();
    requestAnimationFrame(() => openerRef.current?.focus());
  };

  return (
    <div className="job-explorer">
      <form className="job-search" onSubmit={(event) => { event.preventDefault(); applyFilters(); }} role="search">
        <label className="job-search__field" htmlFor="job-keyword">
          <span>Job title or keyword</span>
          <span className="input-shell"><Icon name="search" size={18} /><input id="job-keyword" type="search" value={draft.keyword} onChange={(event) => updateDraft("keyword", event.target.value)} placeholder="e.g. Training Officer" /></span>
        </label>
        <label className="job-search__field" htmlFor="job-location">
          <span>Location or postcode</span>
          <span className="input-shell"><Icon name="map" size={18} /><input id="job-location" value={draft.location} onChange={(event) => updateDraft("location", event.target.value)} placeholder="e.g. CV1" /></span>
        </label>
        <label className="job-search__field job-search__radius" htmlFor="job-radius">
          <span>Radius</span>
          <select id="job-radius" value={draft.radius} disabled={!draft.location.trim()} onChange={(event) => updateDraft("radius", event.target.value)}>
            <option value="5">5 miles</option><option value="10">10 miles</option><option value="25">25 miles</option><option value="50">50 miles</option>
          </select>
        </label>
        <button className="button button--candidate job-search__submit" type="submit">Search jobs <Icon name="search" size={17} /></button>
      </form>

      <p className="data-coverage-note"><Icon name="shield" size={17} /> This official-site snapshot does not publish job-level locations. Location/radius searches therefore return only confirmed matches—never assumed locations.</p>

      <div className="filter-summary">
        <div className="result-count" aria-live="polite"><strong>{results.length}</strong> {results.length === 1 ? "role" : "roles"} in this dated snapshot</div>
        <button ref={openerRef} type="button" className="mobile-filter-button" onClick={() => dialogRef.current?.showModal()}>
          <Icon name="filter" size={18} /> Filters {chips.filter((chip) => chip.key === "employment" || chip.key === "payBand").length ? <span>{chips.filter((chip) => chip.key === "employment" || chip.key === "payBand").length}</span> : null}
        </button>
        {chips.length ? <button className="clear-link" type="button" onClick={clearAll}>Clear all</button> : null}
      </div>

      {chips.length ? (
        <div className="active-filters" aria-label="Active filters">
          {chips.map((chip) => <button type="button" key={chip.key} onClick={() => removeFilter(chip.key)}>{chip.label} <Icon name="close" size={14} /><span className="sr-only">Remove {chip.label}</span></button>)}
        </div>
      ) : null}

      <div className="vacancy-layout">
        <aside className="filter-panel" aria-labelledby="desktop-filter-title">
          <div className="filter-panel__head"><div><p className="eyebrow">Refine</p><h2 id="desktop-filter-title">Filters</h2></div>{chips.length ? <button className="clear-link" type="button" onClick={clearAll}>Clear</button> : null}</div>
          <AdvancedControls filters={draft} update={updateDraft} prefix="desktop" />
          <button className="button button--employer button--full" type="button" onClick={applyFilters}>Apply filters</button>
          <p className="filter-boundary">Sector, contract, workplace mode and date filters are intentionally absent because those fields are not present in the verified job snapshot.</p>
        </aside>

        <div className="job-results">
          {results.map((job) => <JobCard job={job} key={job.slug} />)}
          {!results.length ? <div className="empty-state"><span className="card-icon"><Icon name="search" /></span><h2>No confirmed match</h2><p>Try a broader keyword or clear the location. You can also register your interest without inventing missing vacancy data.</p><a className="button button--candidate" href="mailto:jobs@thefutureworks.co.uk">Email your CV</a></div> : null}
        </div>
      </div>

      <dialog ref={dialogRef} className="filter-dialog" aria-labelledby="mobile-filter-title" onClose={() => requestAnimationFrame(() => openerRef.current?.focus())}>
        <form method="dialog" onSubmit={(event) => { event.preventDefault(); applyFilters(); closeDialog(); }}>
          <div className="filter-dialog__head"><div><p className="eyebrow">Vacancy search</p><h2 id="mobile-filter-title">Filters</h2></div><button className="icon-button" type="button" onClick={closeDialog} aria-label="Close filters"><Icon name="close" /></button></div>
          <AdvancedControls filters={draft} update={updateDraft} prefix="mobile" />
          <p className="filter-boundary">Only employment type and salary range are supported by the source snapshot.</p>
          <div className="filter-dialog__actions"><button className="button button--candidate" type="submit">Apply filters</button><button className="button button--ghost" type="button" onClick={() => setDraft(EMPTY_FILTERS)}>Clear filters</button></div>
        </form>
      </dialog>
    </div>
  );
}
