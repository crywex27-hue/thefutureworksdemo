# thefutureworks refined high-fidelity concept

This is a high-fidelity recruitment website concept/prototype. It is **not** the official thefutureworks website.

The implementation preserves the page architecture, professional cards, modern depth, candidate/employer journeys and vacancy presentation from the newer design ZIP. The supplied source-of-truth handoff controls the logo, colour semantics, facts, credibility separation, content boundaries and QA criteria.

## Run locally

```bash
npm install
npm run dev
```

If PowerShell reports `'next' is not recognized`, run `npm install` in this folder first; `next` is a project dependency and is not expected to be installed globally.

Validation:

```bash
npm run typecheck
npm run build
CHROME_PATH=/path/to/chromium npm run qa:screenshots
```

## Routes

- `/`
- `/candidates`
- `/employers`
- `/vacancies`
- `/jobs/cleaner-part-time-0900-1300`
- `/jobs/training-officer`
- `/apply`
- `/contact`
- `/request-staff`
- `/about`
- `/design-notes`

Unknown job slugs return the Next.js 404 page.

## Brand implementation

- `src/components/brand/BrandOrb.tsx`: supplied pure SVG orb.
- `src/components/brand/TheFutureWorksLogo.tsx`: supplied modern wordmark lockup.
- `src/styles/brand.css`: isolated orb/wordmark styling and reduced-motion rules.
- `src/styles/tokens.css`: supplied green, blue, navy, surface, geometry and spacing tokens.
- `public/assets/coventry-university.svg` and `rec-member.svg`: separate credibility assets, never fused into the primary logo.
- `src/app/icon.svg`: supplied orb used for metadata artwork.
- `public/images/generated/`: original editorial photography used below the homepage hero, with full-resolution sources preserved in `source/`.

Only the homepage matching orb animates. Header, footer and inner-page orbs remain static. No WebGL, Canvas or Three.js is used.

## Content boundaries

Verified business facts are centralised in `src/data/business-facts.ts`. Vacancy records are centralised in `src/data/jobs.ts`.

The job snapshot does not contain verified employer, location, contract, sector, workplace-mode or posting-date fields. Those fields are not invented. Location/radius input remains functional and conservatively returns no confirmed match when records have no source location.

Statistics and vacancy records are labelled as a 14 July 2026 official-site snapshot, never as live metrics. REC membership is shown as public-site stated and requiring current status/mark-use verification before launch. The testimonial carousel separates a published-case-study paraphrase from explicitly labelled concept placeholders; these placeholders must be replaced with approved quotations before launch. Fake matching scores and unsupported automation claims are absent.

## Styling structure

- `src/app/globals.css`: reset, typography, controls, common container and accessibility.
- `src/styles/shell.css`: concept banner, header, mobile navigation and footer.
- `src/styles/home.css`: homepage hero, matching visual, trust rail, audience, credibility, testimonials, editorial photography, services and sectors.
- `src/styles/pages.css`: shared inner-page hero and section/card patterns.
- `src/styles/jobs.css`: job cards, search, filters, mobile dialog and detail pages.
- `src/styles/forms.css`: contact, apply and request-staff prototype forms.

## Production continuation

Before public launch:

1. Verify current Coventry University and REC mark-use permission and current REC status.
2. Connect the real vacancy source and map only fields actually supplied.
3. Connect approved contact/application/staff-request services, privacy copy, spam protection and error states.
4. Replace the prototype success states with genuine submission outcomes.
5. Re-run typecheck, production build, keyboard/accessibility review and all responsive screenshots.

See `GENERATED_ASSET_NOTES.md` for image usage and future art-direction rules.
