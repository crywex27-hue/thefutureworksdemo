# Design QA — focused homepage correction

## Comparison target

- Hero composition references: `references/hero-pass/05-desktop-1440x900.png`, `10-tablet-768.png`, and `11-mobile-390.png`
- Search-section reference: `references/hero-pass/08-job-search-section-target.png`
- Primary photography: `public/images/hero/thefutureworks-hero-bg.png`
- Current implementation captures: `qa/screenshots/hero-closeup-1440.png`, `qa/screenshots/hero-768.png`, `qa/screenshots/hero-390.png`, and `qa/screenshots/home-search-1440.png`

## Visual evidence

- `qa/comparisons/hero-source-vs-implementation-final.png` compares the supplied source image with the rendered desktop hero.
- `qa/comparisons/home-search-reference-vs-implementation-final.png` compares the accepted search direction with the implemented second section.
- `qa/comparisons/hero-responsive-final.png` shows the 1440, 768, and 390 responsive states together.
- Automated browser QA passed 66 checks and produced 20 screenshots.
- Manual browser review covered 1440 × 900, 768 × 1024, and 390 × 844, including advanced filters, query handoff to vacancies, the mobile menu, horizontal overflow, and console errors.

## Findings

No actionable P0, P1, or P2 visual issues remain.

### Required fidelity

- Typography: local Manrope stack; headline is 60px desktop, 48px tablet, and approximately 38px mobile, with restrained weight and balanced wrapping.
- Layout: hero heights are approximately 680px desktop, 700px tablet, and 720px mobile; content widths are 690px, 650px, and 335px respectively.
- Colour: deep navy, recruitment lime, trust blue, and off-white are used consistently without gradient headline text or electric SaaS blue.
- Photography: the supplied image is the direct full-hero background using cover; people remain visible at centre-right with no blur over faces.
- Content: the right-side card contains stable trust facts only, the trust rail stays in the first viewport, and reviewer/prototype commentary is absent from visible pages.
- Transition: the quick job-search and current-vacancies preview follows the hero immediately, with no dead zone or duplicate credibility section.
- Assets: supplied brand and REC marks are used; the REC mark has sufficient contrast against its navy tile.
- Interaction and accessibility: CTA focus states, stacked mobile actions, two-column mobile trust rail, functional search parameters, keyboard-operable advanced filters, and a responsive navigation menu were verified.

## Comparison history

1. The changing vacancy card was replaced with stable business and support facts.
2. Prototype labels, design notes, source commentary, and disclaimer-style copy were removed from visible pages.
3. The missing second section was restored as a combined quick-search and current-vacancies preview.
4. Browser inspection found the search section nested inside the audience section; it was moved to the correct sibling position and re-verified.

final result: passed
