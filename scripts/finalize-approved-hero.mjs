import fs from "node:fs";
import path from "node:path";
const root = process.cwd();
const files = {
  homeHero: path.join(root, "src/components/home/HomeHero.tsx"),
  showcase: path.join(root, "src/components/home/HeroShowcase.tsx"),
  tuner: path.join(root, "src/components/home/HeroTuner.tsx"),
  css: path.join(root, "src/styles/home.css"),
  qa: path.join(root, "scripts/qa-screenshots.mjs"),
};
for (const [name, file] of Object.entries(files)) {
  if (name !== "tuner" && !fs.existsSync(file)) {
    throw new Error(`Required file not found: ${file}`);
  }
}
const timestamp = new Date()
  .toISOString()
  .replace(/[:.]/g, "-");
const backupDir = path.join(
  root,
  `.hero-final-backup-${timestamp}`,
);
fs.mkdirSync(backupDir, { recursive: true });
for (const file of [
  files.homeHero,
  files.showcase,
  files.tuner,
  files.css,
  files.qa,
]) {
  if (fs.existsSync(file)) {
    fs.copyFileSync(
      file,
      path.join(backupDir, path.basename(file)),
    );
  }
}
function read(file) {
  return fs
    .readFileSync(file, "utf8")
    .replace(/\r\n/g, "\n");
}
function write(file, value) {
  const current = fs.existsSync(file)
    ? fs.readFileSync(file, "utf8")
    : "";
  const eol = current.includes("\r\n")
    ? "\r\n"
    : "\n";
  const normalized = value.replace(/\r\n/g, "\n");
  fs.writeFileSync(
    file,
    normalized.replace(/\n/g, eol),
    "utf8",
  );
}
/* Remove the temporary tuner from HomeHero. */
let homeHero = read(files.homeHero);
homeHero = homeHero
  .replace(
    /^import\s+\{\s*HeroTuner\s*\}\s+from\s+["']\.\/HeroTuner["'];\s*\n?/m,
    "",
  )
  .replace(
    /^\s*<HeroTuner\s*\/>\s*\n?/m,
    "",
  );
write(files.homeHero, homeHero);
/* Replace the dense support card with the refined version. */
const showcase = `import { Icon } from "@/components/ui/Icon";
const candidateBenefits = [
  "Explore suitable local roles",
  "Apply with clear, human support",
];
const employerBenefits = [
  "Share the vacancy requirement",
  "Reach relevant regional candidates",
];
function SupportPath({
  audience,
  icon,
  items,
  tone,
}: {
  audience: string;
  icon: "users" | "building";
  items: string[];
  tone: "candidate" | "employer";
}) {
  return (
    <section
      className={\`hero-support-card__path hero-support-card__path--\${tone}\`}
    >
      <h3>
        <Icon name={icon} size={15} />
        {audience}
      </h3>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <span
              className="hero-support-card__marker"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
export function HeroShowcase() {
  return (
    <aside
      className="hero-support-card glass-surface--strong"
      aria-label="Candidate and employer support"
    >
      <div
        className="hero-support-card__accent"
        aria-hidden="true"
      />
      <p className="hero-support-card__kicker">
        Recruitment that works both ways
      </p>
      <h2>
        Local support for candidates and employers.
      </h2>
      <div className="hero-support-card__paths">
        <SupportPath
          audience="For candidates"
          icon="users"
          items={candidateBenefits}
          tone="candidate"
        />
        <SupportPath
          audience="For employers"
          icon="building"
          items={employerBenefits}
          tone="employer"
        />
      </div>
      <p className="hero-support-card__region">
        <Icon name="map" size={14} />
        Coventry, Warwickshire and the West Midlands
      </p>
    </aside>
  );
}
`;
write(files.showcase, showcase);
/* Remove all temporary tuner/controller CSS. */
let css = read(files.css);
const temporaryBlocks = [
  /\/\* HERO_TUNER_STYLES_START \*\/[\s\S]*?\/\* HERO_TUNER_STYLES_END \*\//g,
  /\/\* HERO_TUNER_DOCK_LAYOUT_START \*\/[\s\S]*?\/\* HERO_TUNER_DOCK_LAYOUT_END \*\//g,
  /\/\* HERO_TUNER_LAYOUT_UPGRADE_START \*\/[\s\S]*?\/\* HERO_TUNER_LAYOUT_UPGRADE_END \*\//g,
  /\/\* HERO_OFFSET_CONTROLLER_START \*\/[\s\S]*?\/\* HERO_OFFSET_CONTROLLER_END \*\//g,
  /\/\* HERO_HEIGHT_CONTROLLER_START \*\/[\s\S]*?\/\* HERO_HEIGHT_CONTROLLER_END \*\//g,
  /\/\* HERO_FINAL_LOCK_START \*\/[\s\S]*?\/\* HERO_FINAL_LOCK_END \*\//g,
];
for (const pattern of temporaryBlocks) {
  css = css.replace(pattern, "");
}
/* Bake the approved values into normal responsive CSS. */
const finalCss = `
/* HERO_FINAL_LOCK_START */
/*
  Approved desktop composition:
  viewport used for tuning: 1528 × 732
*/
@keyframes tfw-hero-bg-final {
  from {
    opacity: 0.9;
    transform:
      translate3d(-6px, 6px, 0)
      scale(1.04);
  }
  to {
    opacity: 0.96;
    transform:
      translate3d(-6px, 6px, 0)
      scale(1.015);
  }
}
@media (min-width: 1101px) {
  .home-hero {
    min-height: 0;
  }
  .home-hero__bg {
    opacity: 0.96;
    filter: blur(0.75px);
    background-position: 100% 86%;
    transform:
      translate3d(-6px, 6px, 0)
      scale(1.015);
    animation:
      tfw-hero-bg-final
      1000ms
      cubic-bezier(0.22, 1, 0.36, 1)
      both;
  }
  .home-hero::before {
    opacity: 0.88;
  }
  .home-hero::after {
    height: 104px;
    background:
      linear-gradient(
        180deg,
        transparent,
        rgba(247, 248, 244, 0.62)
      );
  }
  .home-hero__inner {
    min-height: 677px;
    padding: 50px 0 42px;
    top: -24px;
  }
  .home-hero__copy {
    width: min(690px, 61vw);
  }
  .home-hero__copy h1 {
    position: relative;
    top: -22px;
    max-width: 690px;
    margin-bottom: -6px;
    font-size:
      clamp(
        3.4rem,
        4.4vw,
        4.125rem
      );
  }
  .hero-intro {
    width: min(610px, 100%);
    max-width: 610px;
  }
  .home-hero__actions {
    gap: 13px;
  }
  .hero-trust {
    width: min(640px, 100%);
    grid-template-columns:
      minmax(0, 1.45fr)
      minmax(0, 0.98fr)
      minmax(0, 1.22fr);
  }
  .hero-trust__org,
  .hero-trust__membership,
  .hero-trust__experience {
    min-height: 72px;
  }
  .hero-trust__org {
    gap: 12px;
    padding: 14px 18px 14px 0;
  }
  .hero-trust__membership {
    gap: 11px;
    padding: 14px 18px;
  }
  .hero-trust__experience {
    gap: 4px;
    padding: 14px 0 14px 18px;
  }
  .hero-trust__org > span,
  .hero-trust__membership > span:last-child {
    font-size: 0.76rem;
    font-weight: 660;
  }
  .hero-trust__experience strong {
    font-size: 0.82rem;
  }
  .hero-trust__experience span {
    font-size: 0.75rem;
  }
  /*
    The tuner card values were:
    width 296px
    scale 106%
    X +42px
    Y -82px
    They are converted into normal width/right/top
    positioning so no permanent transform is needed.
  */
  .hero-support-card {
    top: 120px;
    right: 4px;
    bottom: auto;
    width: 314px;
    padding: 22px 22px 18px;
    opacity: 1;
  }
}
.hero-support-card__kicker {
  font-size: 0.65rem;
  letter-spacing: 0.09em;
}
.hero-support-card > h2 {
  margin-top: 6px;
  padding-bottom: 13px;
  font-size: 1.12rem;
  line-height: 1.2;
}
.hero-support-card__path {
  padding-top: 13px;
}
.hero-support-card__path +
.hero-support-card__path {
  margin-top: 12px;
  padding-top: 12px;
}
.hero-support-card__path h3 {
  margin-bottom: 8px;
  font-size: 0.68rem;
}
.hero-support-card__path ul {
  display: grid;
  gap: 7px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.hero-support-card__path li {
  display: grid;
  grid-template-columns:
    8px
    minmax(0, 1fr);
  gap: 9px;
  align-items: center;
  color: #36465c;
  font-size: 0.79rem;
  font-weight: 610;
  line-height: 1.38;
}
.hero-support-card__marker {
  width: 6px;
  height: 6px;
  border-radius: 999px;
}
.hero-support-card__path--candidate
.hero-support-card__marker {
  background: #6f8906;
  box-shadow:
    0 0 0 3px
    rgba(111, 137, 6, 0.12);
}
.hero-support-card__path--employer
.hero-support-card__marker {
  background: var(--tfw-blue-700);
  box-shadow:
    0 0 0 3px
    rgba(35, 127, 175, 0.12);
}
.hero-support-card__region {
  margin-top: 12px;
  padding-top: 11px;
  font-size: 0.72rem;
}
@media (max-width: 1100px) {
  .hero-support-card__path ul {
    display: grid;
  }
}
@media (max-width: 600px) {
  .hero-support-card__path li {
    font-size: 0.76rem;
  }
}
@media (prefers-reduced-motion: reduce) {
  .home-hero__bg {
    animation: none;
    opacity: 0.96;
    transform:
      translate3d(-6px, 6px, 0)
      scale(1.015);
  }
}
/* HERO_FINAL_LOCK_END */
`;
css = `${css.trimEnd()}\n\n${finalCss.trim()}\n`;
write(files.css, css);
/* Update the screenshot QA text expectations. */
let qa = read(files.qa);
const previousQa = qa;
qa = qa.replace(
  /\["Recruitment that works both ways",\s*"Local support for candidates and employers",\s*"Explore suitable roles",\s*"Apply through a clear process",\s*"Share the vacancy requirement",\s*"Receive responsive recruitment support",\s*"Coventry, Warwickshire and the West Midlands"\]/,
  '["Recruitment that works both ways", "Local support for candidates and employers", "Explore suitable local roles", "Apply with clear, human support", "Share the vacancy requirement", "Reach relevant regional candidates", "Coventry, Warwickshire and the West Midlands"]',
);
if (qa === previousQa) {
  console.warn(
    "QA text pattern was not found. Review scripts/qa-screenshots.mjs manually.",
  );
}
write(files.qa, qa);
/* Remove temporary tuner implementation and obsolete helpers. */
if (fs.existsSync(files.tuner)) {
  fs.rmSync(files.tuner);
}
const temporaryScripts = [
  "scripts/upgrade-hero-tuner-layout.mjs",
  "scripts/set-hero-height.ps1",
  "scripts/set-hero-offset.ps1",
];
for (const relativeFile of temporaryScripts) {
  const file = path.join(root, relativeFile);
  if (fs.existsSync(file)) {
    fs.rmSync(file);
  }
}
console.log("");
console.log("Approved hero composition baked successfully.");
console.log(`Backup created at: ${backupDir}`);
console.log("Temporary hero tuner removed.");
console.log("");