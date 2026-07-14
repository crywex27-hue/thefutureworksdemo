# Design and implementation notes

## Concept direction

The correction pass keeps the newer concept’s page sequence and card-led architecture while replacing its generic blue-SaaS identity with a recognisable thefutureworks green-and-blue system.

- Green: candidates, jobs, progression and opportunity.
- Blue: employers, Coventry University and trust.
- Navy: authority, headings and high-contrast sections.
- White/off-white: premium reading surfaces.
- Orb colours: restricted to the custom identity and small brand moments.

## Shared geometry

- Maximum container: 1240px.
- Desktop gutters: 32px.
- Tablet gutters: 24px.
- Mobile gutters: 20px.
- Desktop section rhythm: 96px in implementation, reduced to 80px tablet and 64px mobile.
- Card radius: 24px.
- Control radius: 14px.

Every major section uses the same `.container` primitive and x-axis.

## Homepage structure

1. Enlarged custom logo/wordmark with Coventry University-owned subline in the navbar.
2. Recruitment-led copy and candidate/employer CTAs.
3. Human matching visual with one animated orb.
4. Coventry University, REC, established-2005 and 70+ years trust rail in the hero.
5. Dated official-site statistics.
6. Candidate/employer journey cards.
7. Dated vacancy cards.
8. Expanded navy credibility section.
9. Accessible candidate/employer testimonial carousel with published evidence separated from concept content.
10. Recruitment services.
11. Generated editorial photography in a later human-support section—not the hero.
12. Balanced split-layout sectors.
13. Closing CTA and static-logo footer.

## Vacancy discovery

The explorer provides:

- title/keyword input;
- location/postcode input;
- radius selector;
- explicit Search jobs action;
- supported employment-type and salary filters;
- live result count after apply;
- removable active-filter chips;
- Clear all;
- mobile Filters button with active count;
- native modal dialog with Escape/focus containment;
- Apply filters and Clear filters;
- honest no-results state.

Unsupported filter fields are absent. The current source snapshot contains no job-level locations, so location/radius queries exclude unknown records instead of assuming Coventry.

## Accessibility

- Semantic headings and one page-level `h1` per route.
- Skip link and global `:focus-visible` styling.
- Labelled form controls and status regions.
- Native mobile filter dialog.
- Keyboard-operable mobile navigation with Escape close.
- No horizontal overflow at 360, 390 or 430px.
- Reduced-motion media query disables the orb and transition motion.
- Text accompanies credibility marks; marks are not the only evidence.
- Testimonial controls support buttons, pagination dots, arrow keys and touch swipe without forced autoplay.

## Prototype boundary

Forms use native validation and reach explicit success states, but transmit no data. Production must add approved delivery, privacy, spam protection and failure handling.
