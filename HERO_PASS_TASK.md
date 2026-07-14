# TheFutureWorks focused hero and homepage correction
Work only in this project.
This is a high-fidelity concept/prototype, not the official website.
Do not commit, push or deploy. Stop after implementation, validation and screenshots.
## Reference authority
Inspect every image inside:
references/hero-pass
Use them as follows:
- 01-green-cta-banner-target.png
  Accepted lime-green CTA pattern, navy typography and rounded geometry.
- 02-current-hero-rejected.png
  Earlier rejected hero. Do not restore it.
- 03-proof-layout-remove-or-redesign.png
  Rejected proof/statistics layout.
- 04-photo-background-style-reference.png
  Photography and professional background treatment may influence the new hero.
- 05-current-hero-baseline.png
  Current implementation baseline. Modify it substantially.
- 06-next-section-two-journeys-target.png
  Preserve this section immediately after the hero. Its card design and green/blue theme are accepted.
- 07-green-cta-section-target.png
  Preserve this green CTA section and its visual language.
- 08-job-search-section-target.png
  Preserve and refine this job-search section.
- 09-remove-hero-eyebrow-strip.png
  Remove this hero eyebrow/strip completely.
- 10-rejected-right-side-card.png
  The current right-side matching card is rejected and must be replaced.
- 11-remove-credibility-proof-section.png
  Remove this full credibility/proof section from the homepage.
## Strict scope
Modify only:
1. Navbar branding
2. Homepage hero
3. Transition into the accepted two-journeys section
4. Job-search section only where necessary for consistency
5. Removal of the rejected credibility/proof section
6. Removal of annotation/comment text
Do not redesign the entire website.
## Navbar
- Make the custom orb and thefutureworks wordmark larger.
- Remove “Coventry University-owned” from the logo lockup.
- Keep “Jobs for your future”.
- Maintain a clean, premium and balanced navbar.
- Do not use the old live-site raster logo.
- Do not alter navigation structure unnecessarily.
## Hero redesign
The current right-side recruitment card must be removed.
Create a professional photo-led hero using the available generated photography in:
public/images/generated
The hero must still feel like a premium recruitment platform, not a stock-photo landing page.
Recommended composition:
- left side: headline, supporting copy and CTAs;
- right side or background: professionally cropped recruitment/team photograph;
- use a controlled overlay or gradient so text remains readable;
- add one refined theme-coloured recruitment information card over or beside the photograph;
- use lime green and trust blue together;
- use navy and off-white for hierarchy;
- no random floating cards;
- no fake AI percentages;
- no tiny labels;
- no cluttered recruitment dashboard.
The replacement card may show:
- Current opportunity
- Training Officer
- Coventry
- salary
- candidate support
- employer support
- local recruitment team
It must look editorial, confident and premium.
## Hero content
Remove the eyebrow shown in:
09-remove-hero-eyebrow-strip.png
Do not show the “Coventry University-owned recruitment” eyebrow above the headline.
Keep a strong recruitment-led headline.
The hero must communicate:
- local recruitment;
- candidates and employers;
- Coventry, Warwickshire and the West Midlands;
- permanent and temporary work;
- human support.
Keep:
- Find jobs
- Hire staff
## Credibility
Do not retain the full credibility/proof section shown in:
11-remove-credibility-proof-section.png
Remove it from the homepage.
Coventry University ownership and REC credibility may appear as compact, professionally integrated trust marks inside the hero or nearby, but do not recreate the rejected large proof-card section.
Do not include section comments such as:
- recorded dates in the upper-right;
- prototype notes;
- source notes at the top-right of sections;
- explanatory annotation-style text.
Keep necessary legal/source caveats only where required, but present them discreetly.
## Section order
Required homepage flow:
1. Navbar
2. Redesigned photo-led hero
3. Accepted “One agency. Two clear journeys.” section
4. Testimonial carousel
5. Job-search/current-opportunities section
6. Remaining accepted sections
7. Green CTA section
8. Footer
The accepted two-journeys cards must remain visually strong and should directly follow the hero.
## Two-journeys section
Preserve the character shown in:
06-next-section-two-journeys-target.png
Keep:
- dark navy candidate card;
- white/blue employer card;
- large rounded cards;
- green candidate accents;
- blue employer accents;
- clear visual symmetry.
Only adjust spacing if needed to connect it cleanly to the new hero.
## Job search
Preserve the direction shown in:
08-job-search-section-target.png
Keep:
- keyword;
- location/postcode;
- radius;
- search button;
- filter sidebar or advanced filters;
- job cards;
- accessible labels.
Remove annotation/comment text that makes it look like internal QA documentation.
Do not weaken the existing job-search functionality.
## Green CTA
Preserve the section shown in:
07-green-cta-section-target.png
It is an accepted brand pattern.
Keep:
- bold lime surface;
- navy heading;
- rounded corners;
- subtle circular geometry;
- Find jobs;
- Talk to the team.
## Testimonials
Ensure the existing testimonial carousel remains present.
Place it after the two-journeys section and before the job-search section.
Keep accessible arrows, dots and keyboard behaviour.
## Design character
The result must feel:
- premium;
- modern;
- recruitment-focused;
- institutionally credible;
- regionally grounded;
- symmetric;
- professionally spaced;
- green and blue branded.
Avoid:
- generic SaaS dashboard styling;
- giant empty areas;
- pale washed-out sections;
- overly electric blue;
- random floating elements;
- tiny typography;
- excessive annotations;
- weak right-side hero cards.
## Technical boundaries
Preserve:
- all routes;
- vacancy filtering;
- job detail pages;
- unknown job slug 404 behaviour;
- apply/contact/request-staff prototype flows;
- responsive behaviour;
- accessibility behaviour.
Do not add unnecessary dependencies.
Do not use WebGL or Three.js.
## Verification
Run:
npm run typecheck
npm run build
npm run qa:screenshots
Capture:
- homepage 1440
- homepage 1024
- homepage 768
- homepage 430
- homepage 390
- homepage 360
- hero close-up
- two-journeys section
- testimonial carousel
- job-search section
Report:
1. files changed;
2. hero structure created;
3. photograph used;
4. rejected card removed;
5. rejected proof section removed;
6. navbar changes;
7. testimonial placement;
8. job-search changes;
9. typecheck result;
10. build result;
11. QA result;
12. screenshot paths.
Stop before commit.
