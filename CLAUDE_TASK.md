\
# TheFutureWorks production visual correction

Work only in the current project directory.

This is a high-fidelity concept/prototype, not the official website.

Do not commit, push or deploy. Stop after implementation, validation and screenshots.

## Critical instruction

The existing implementation is a rejected baseline, not the desired final design.

Do **not** use these files as design targets:

- `qa/source/homepage-1440-selected.png`
- `qa/source/homepage-390-selected.png`
- existing implementation comparison screenshots
- existing `design-qa.md` conclusions saying no actionable differences remain

Those QA files were generated against the same layout the user has rejected.

Use the visual references in:

- `references/correction/01-green-cta-pattern-target.png`
- `references/correction/02-current-hero-rejected.png`
- `references/correction/03-current-proof-layout-rejected.png`
- `references/correction/04-photo-led-hero-assets-only.png`

Reference meaning:

1. `01-green-cta-pattern-target.png`
   - desired lime-green energy;
   - navy typography;
   - large rounded CTA surface;
   - subtle quarter-ring/circle motif;
   - confident, simple, high-contrast composition.

2. `02-current-hero-rejected.png`
   - current implementation;
   - keep only the overall people-first message and human-led recruitment idea;
   - substantially recompose the header, hero, trust visibility and right-side visual.

3. `03-current-proof-layout-rejected.png`
   - current proof/statistics composition;
   - reject its large dead space, weak hierarchy and detached rows.

4. `04-photo-led-hero-assets-only.png`
   - generated photography is useful below the hero;
   - do not restore this photo-led hero layout.

## Why the current implementation is wrong

The current code intentionally reproduces the rejected design:

- `src/styles/brand.css` makes the navbar orb only 34px and wordmark 22px.
- The navbar variant hides the slogan.
- The ownership subline is only 7.5px.
- `CredibilityRail` is rendered after the entire two-column hero grid, so it falls below the first viewport.
- `src/styles/tokens.css` uses `#2458d8` as the dominant employer/action blue. That is too electric and generic.
- `design-qa.md` incorrectly defines the rejected screenshot as the source of visual truth.
- The testimonial carousel already exists, but it is buried too far down to contribute to early credibility.

Do not make another small CSS tweak pass. Recompose the affected surfaces.

## Files to inspect first

- `src/components/layout/SiteHeader.tsx`
- `src/components/brand/TheFutureWorksLogo.tsx`
- `src/components/brand/BrandOrb.tsx`
- `src/components/home/HomeHero.tsx`
- `src/components/home/MatchingVisual.tsx`
- `src/components/ui/CredibilityRail.tsx`
- `src/components/home/HomeSections.tsx`
- `src/components/home/TestimonialCarousel.tsx`
- `src/data/testimonials.ts`
- `src/styles/tokens.css`
- `src/styles/brand.css`
- `src/styles/shell.css`
- `src/styles/home.css`
- `scripts/qa-screenshots.mjs`
- `design-qa.md`

Before editing, report the exact planned changes. Then implement without waiting for another confirmation.

# 1. Correct the brand blue

The visual primary theme blue must be Coventry/trust sky blue, approximately:

- primary visual blue: `#58B4E5`
- accessible darker companion for text/hover/focus where necessary: derive a darker blue around `#1D6F9E` to `#237FAF`

Do not keep `#2458D8` as the dominant visual blue.
It may remain only as a very limited supporting accent if genuinely needed.

Semantic rules:

- lime green = jobs, candidates, opportunity and progression
- sky/trust blue = employers, Coventry University and trust
- navy = authority, headings and high contrast
- off-white = premium clarity
- orb colours = logo and small accents only

Update tokens centrally and remove arbitrary duplicate blues.

# 2. Make the full brand lockup prominent

The navbar logo is too small.

Create or adapt a dedicated navbar lockup that contains:

- custom orb;
- readable `thefutureworks` wordmark;
- visible supporting line: `Jobs for your future`;
- a separate smaller ownership line only if it remains legible.

Target desktop presence:

- orb: approximately 44–50px;
- wordmark: approximately 28–32px;
- slogan: approximately 10–12px;
- navbar height: approximately 88–96px.

Do not hide the slogan in the navbar.
Do not use the old live-site raster logo.

Keep mobile responsive:

- orb approximately 34–38px;
- wordmark approximately 21–24px;
- slogan remains legible or collapses in a deliberate compact variant;
- no overflow.

# 3. Recompose the first viewport

At a 1440 × 900 viewport, all of the following must be visible without scrolling:

- full navbar brand lockup;
- eyebrow;
- headline;
- supporting copy;
- Find jobs and Hire staff;
- Coventry University-owned proof;
- REC proof;
- Established 2005;
- 70+ years collective experience;
- the complete right-side recruitment visual.

Do not simply reduce everything until it fits.

Create a deliberate first-viewport composition.

Recommended structure:

- header: 88–96px;
- hero content: compact 12-column grid;
- left: brand-led copy and CTA;
- right: premium human recruitment desk visual;
- trust proof integrated inside the hero grid or as a compact lower hero band that still remains above the fold.

Move `CredibilityRail` out of its current after-grid position.
Integrate it as part of the first-view composition.

Reduce unnecessary vertical padding and excessive headline height.
The hero should feel confident, not cramped.

# 4. Refine hero typography

Keep the people-first positioning, but improve composition.

Use:

`People-first recruitment.`
`Built for Coventry and the region.`

or retain `Built for this region.` when it produces the better composition.

Requirements:

- solid navy primary text;
- lime-green accent line or phrase;
- no rainbow gradient;
- no oversized orphaned line;
- desktop maximum around 64–72px depending on available width;
- 650–720 weight rather than ultra-black;
- refined line height and balanced wrapping.

# 5. Replace the weak right-side card

The current right-side visual is too generic and too small in hierarchy.

Build one premium recruitment-desk composition that clearly shows:

- prominent custom orb + `thefutureworks` identity;
- `Human-led recruitment desk`;
- candidate profile;
- employer brief;
- recruitment consultant review;
- role/company information;
- relevant skills;
- local availability;
- ready-to-shortlist outcome.

The company/agency name must be readable and visually important.

Use larger labels and a clear hierarchy.
Avoid tiny microcopy.
Avoid fake AI percentages and unsupported automation.

Use candidate green and employer trust blue.
Use restrained depth, border and shadow.
Do not make it a plain form card.
Do not use random floating cards.

# 6. Rebuild credibility and statistics

The current proof layout is rejected.

Create one cohesive credibility/proof section immediately following the hero:

Top area:

- strong section title;
- short supporting statement;
- Coventry University-owned card;
- REC card;
- Established 2005;
- 70+ years collective experience.

Statistics area:

- 2,456 jobs posted;
- 953 positions filled;
- 257 companies supplied;
- 232 repeat customers;
- 8,196 candidates registered;
- clearly labelled as a dated official-site snapshot, not live metrics.

Requirements:

- no giant empty vertical gap;
- equal card heights;
- aligned baselines;
- deliberate green/blue accents;
- stronger surface treatment;
- visually connected to the hero;
- compact enough to feel energetic;
- responsive and symmetrical.

# 7. Move the testimonial carousel earlier

The carousel already exists. Do not rebuild it unnecessarily.

Move it to a high-value position:

Preferred order:

1. hero;
2. credibility/proof;
3. candidate/employer journey;
4. testimonial carousel;
5. vacancies/services/sectors.

Make it visually obvious and premium.

Use both candidate and employer perspectives.
Preserve accessible controls, keyboard arrows and swipe behaviour.
Do not use rapid autoplay.
Clearly label concept placeholder quotes.

# 8. Preserve the green CTA pattern language

Use `01-green-cta-pattern-target.png` as the direction for:

- final CTA;
- selected homepage feature surfaces;
- subtle quarter-ring/circle geometry;
- bold lime background;
- navy text;
- restrained rounded corners.

Do not turn every section green.
Use this pattern as a strong recurring brand moment.

# 9. Generated photography

Keep files in `public/images/generated`.

Use photography only below the hero, for example:

- candidate/employer editorial section;
- local recruitment support;
- testimonial/case-study support;
- about section.

Do not use photography as the main hero layout.
Do not overlay random floating UI cards on photographs.

# 10. QA changes

Update `design-qa.md` so it no longer claims the rejected screenshot is the desired source of truth.

Update `scripts/qa-screenshots.mjs` with objective checks:

- at 1440 × 900, the four trust proof items are within the first viewport;
- navbar logo width is materially larger than the rejected baseline;
- slogan/supporting word is visible on desktop;
- dominant employer/trust surface uses the new sky-blue token;
- testimonial carousel is present before later service/sector sections;
- no horizontal overflow at 360, 390, 430, 768, 1024 and 1440;
- only one animated orb per viewport;
- all existing functional routes still work;
- unknown job slugs still return 404.

Capture at least:

- homepage 1440 × 900;
- homepage 1024;
- homepage 768;
- homepage 430;
- homepage 390;
- homepage 360;
- hero close-up;
- proof section;
- testimonial carousel desktop;
- testimonial carousel mobile;
- vacancies desktop and mobile.

# Functional boundaries

Preserve:

- all current routes;
- job detail pages;
- unknown slug 404;
- vacancy filtering;
- apply/contact/request-staff prototype forms;
- business facts and caveats;
- accessibility behaviour.

Do not add dependencies unless absolutely necessary.
Do not use WebGL or Three.js.
Do not claim this is the official website.

# Final gates

Run:

- `npm run typecheck`
- `npm run build`
- `npm run qa:screenshots`

Report:

- exact files changed;
- before/after design decisions;
- logo dimensions;
- final blue tokens;
- proof placement;
- testimonial placement;
- screenshot paths;
- typecheck/build/QA results;
- remaining limitations.

Do not commit.
Wait for visual approval.
