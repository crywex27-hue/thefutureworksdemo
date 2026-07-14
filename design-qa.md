# Design QA

## Comparison target

- Source visual truth: `qa/source/homepage-1440-selected.png` and `qa/source/homepage-390-selected.png`, extracted unchanged from the user-supplied refined high-fidelity ZIP.
- Rendered implementation: `qa/screenshots/homepage-1440.png` and `qa/screenshots/homepage-390.png`.
- Desktop viewport: 1440 × 1000, homepage, default state.
- Mobile viewport: 390 × 844, homepage, menu closed, default state.
- Full-view comparison: `qa/comparisons/homepage-full-side-by-side.png`.
- Focused desktop comparison: `qa/comparisons/homepage-hero-1440-side-by-side.png`.
- Focused mobile comparison: `qa/comparisons/homepage-mobile-top-side-by-side.png`.

## Findings

- No actionable P0, P1 or P2 differences remain.
- The selected text-led hero, green second line, human recruitment-review panel, equal-height CTAs and first-viewport trust facts remain the primary composition.
- The larger navbar lockup and ownership subline improve brand presence without changing navigation density or forcing mobile overflow.
- The matching panel is intentionally larger and adds role priorities plus more explicit human-review language; it retains the selected layout and avoids scores or automation claims.
- The new statistics heading adds hierarchy while retaining the dated non-live snapshot caveat.
- The testimonial and editorial-photography sections extend the page after the selected core structure and do not change the hero direction.

## Required fidelity surfaces

- Fonts and typography: bundled Manrope remains active; headline wrapping, weight and green/navy hierarchy match the selected source at both viewports. Small trust and carousel labels remain legible.
- Spacing and layout rhythm: shared 1240 px container and section x-axis are preserved. Trust cards retain equal height. Desktop and mobile have no horizontal overflow.
- Colours and tokens: the selected `--tfw-blue-*`, recruitment green, deep navy and off-white tokens remain centralised and consistently mapped to employer, candidate and trust roles.
- Image quality and asset fidelity: the custom orb and supplied institutional SVGs remain source assets. Generated photography is sharp, correctly cropped and used only below the hero. Optimised WebP files and full-resolution sources are both included.
- Copy and content: verified facts and dated metrics remain unchanged. The Serco slide is explicitly a paraphrase; unapproved candidate/employer testimonial examples are visibly labelled concept content.

## Interaction and browser evidence

- `npm run qa:screenshots`: 49 checks passed and 12 screenshots generated.
- Testimonial buttons, pagination, arrow-key control and mobile swipe passed.
- Mobile navigation, vacancy filters and contact-form prototype flow passed.
- Generated editorial images loaded with non-zero natural dimensions.
- No browser console, page or request errors were reported.

## Comparison history

### Iteration 1

- Finding: P2 — both generated image regions appeared as empty colour panels in the full-page production screenshot.
- Cause: below-the-fold Next Image assets had not loaded before the full-page capture.
- Fix: the two small optimised WebP assets were marked for eager loading in the homepage editorial section.

### Iteration 2

- Post-fix evidence: `qa/screenshots/homepage-1440.png` and `qa/comparisons/homepage-full-side-by-side.png` show both photographs loaded and correctly cropped.
- Earlier P2 resolved; no new P0/P1/P2 finding introduced.

## Residual P3 polish

- Replace clearly marked concept testimonials with approved quotations before public launch.
- Reconfirm current REC status and mark-use permission before public launch.

final result: passed
