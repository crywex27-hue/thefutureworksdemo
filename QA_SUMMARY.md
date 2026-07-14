# QA summary

Final validation completed on 14 July 2026.

## Build gates

- `npm run typecheck`: passed.
- `npm run build`: passed with Next.js 15.5.20.
- Static generation: homepage, candidates, employers, vacancies, contact, request staff, about and design notes.
- Data-driven job pages generated for both verified snapshot slugs.
- Unknown job slug: verified HTTP 404.

## Browser QA

`npm run qa:screenshots` passed **49 checks** and generated **12 required captures**.

Verified:

- no horizontal overflow at every requested screenshot width;
- custom orb/modern wordmark present and legacy generic selectors absent;
- Coventry University and REC proof in the first desktop viewport;
- all four trust facts in the first 390px mobile viewport;
- one animated main-content orb only;
- common section x-axis;
- no rainbow headline class;
- nine balanced sector cards;
- all required routes return successfully;
- both valid job slugs and unknown-slug 404 behaviour;
- keyword, employment and conservative location filtering;
- mobile filter dialog open/apply behaviour;
- contact form prototype success state;
- accessible mobile navigation and Escape close;
- focus-visible outline;
- reduced-motion orb state;
- both generated editorial images load successfully;
- testimonial previous/next control, arrow-key navigation and mobile swipe navigation;
- one testimonial card visible at the mobile breakpoint;
- no unexpected console, page or request errors.

The machine-readable report is `qa/screenshots/qa-report.json`.
