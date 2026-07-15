import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import puppeteer from "puppeteer-core";

const root = process.cwd();
const outDir = path.join(root, "qa", "screenshots");
const port = Number(process.env.QA_PORT || 4173);
const baseUrl = `http://127.0.0.1:${port}`;
const report = { generatedAt: new Date().toISOString(), screenshots: [], checks: [], consoleErrors: [] };

function resolveChromePath() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/tmp/tfw-chromium",
  ].filter(Boolean);
  const found = candidates.find((candidate) => existsSync(candidate));
  if (!found) throw new Error("No Chrome/Chromium executable found. Set CHROME_PATH.");
  return found;
}

await mkdir(outDir, { recursive: true });

function record(name, pass, detail = "") {
  report.checks.push({ name, pass, detail });
  if (!pass) throw new Error(`${name}: ${detail || "failed"}`);
}

async function waitForServer() {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error("Next.js server did not become ready");
}

const server = spawn(process.execPath, [path.join(root, "node_modules", "next", "dist", "bin", "next"), "start", "-H", "127.0.0.1", "-p", String(port)], {
  cwd: root,
  stdio: ["ignore", "pipe", "pipe"],
  env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
});

let browser;
try {
  await waitForServer();
  browser = await puppeteer.launch({
    executablePath: resolveChromePath(),
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none"],
  });
  const page = await browser.newPage();
  page.on("console", (message) => {
    if (message.type() === "error" && !message.text().includes("status of 404")) report.consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => report.consoleErrors.push(error.message));
  page.on("requestfailed", (request) => {
    if (request.failure()?.errorText !== "net::ERR_ABORTED") report.consoleErrors.push(`REQUEST FAILED: ${request.url()} ${request.failure()?.errorText || ""}`);
  });

  async function open(route, viewport) {
    await page.setViewport({ width: viewport.width, height: viewport.height, deviceScaleFactor: 1 });
    await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
    const response = await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle0" });
    await page.evaluate(() => document.fonts.ready);
    return response;
  }

  async function capture(name, route, width, height, fullPage = true) {
    await open(route, { width, height });
    const metrics = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth }));
    record(`${name} has no horizontal overflow`, metrics.scrollWidth <= metrics.clientWidth + 1, JSON.stringify(metrics));
    const file = path.join(outDir, `${name}.png`);
    await page.screenshot({ path: file, fullPage, captureBeyondViewport: true });
    report.screenshots.push({ name, route, width, height, fullPage, path: file });
  }

  async function captureElement(name, selector) {
    const element = await page.$(selector);
    if (!element) throw new Error(`Element not found for capture: ${selector}`);
    await page.evaluate((sel) => document.querySelector(sel)?.scrollIntoView({ block: "center" }), selector);
    const file = path.join(outDir, `${name}.png`);
    await element.screenshot({ path: file });
    report.screenshots.push({ name, element: selector, path: file });
  }

  const homepageSizes = [
    ["homepage-1440", 1440, 900], ["homepage-1024", 1024, 900], ["homepage-768", 768, 1024],
    ["homepage-430", 430, 932], ["homepage-390", 390, 844], ["homepage-360", 360, 800],
  ];
  for (const [name, width, height] of homepageSizes) await capture(name, "/", width, height);
  await capture("vacancies-1440", "/vacancies", 1440, 900);
  await captureElement("job-search-1440", "#open-roles");
  await capture("vacancies-768", "/vacancies", 768, 1024);
  await capture("vacancies-390", "/vacancies", 390, 844);
  await capture("employers-1440", "/employers", 1440, 900);
  await capture("contact-390", "/contact", 390, 844);

  await open("/", { width: 390, height: 844 });
  const footer = await page.$("footer");
  if (!footer) throw new Error("Footer not found");
  const footerPath = path.join(outDir, "footer-390.png");
  await footer.screenshot({ path: footerPath });
  report.screenshots.push({ name: "footer-390", route: "/", width: 390, height: 844, fullPage: false, element: "footer", path: footerPath });
  const footerBox = await footer.boundingBox();
  record("footer is not clipped at 390", Boolean(footerBox && footerBox.width <= 390), JSON.stringify(footerBox));

  /* ---- First-viewport composition at 1440 × 900 ---- */
  await open("/", { width: 1440, height: 900 });
  const firstViewport = await page.evaluate(() => {
    const bottom = (selector) => document.querySelector(selector)?.getBoundingClientRect().bottom ?? null;
    const logo = document.querySelector(".site-header .tfw-logo")?.getBoundingClientRect();
    const orb = document.querySelector(".site-header .tfw-orb")?.getBoundingClientRect();
    const slogan = document.querySelector(".site-header .tfw-logo__slogan");
    const sloganStyle = slogan ? getComputedStyle(slogan) : null;
    const employerButton = document.querySelector(".home-hero .button--employer");
    const containers = [...document.querySelectorAll("main section .container")].map((node) => node.getBoundingClientRect().left);
    return {
      viewportHeight: innerHeight,
      headlineBottom: bottom(".home-hero h1"),
      introBottom: bottom(".hero-intro"),
      candidateCtaBottom: bottom(".home-hero .button--candidate"),
      employerCtaBottom: bottom(".home-hero .button--employer"),
      heroMediaBottom: bottom(".home-hero"),
      heroCardTop: document.querySelector(".hero-support-card")?.getBoundingClientRect().top ?? null,
      prototypeBar: document.querySelectorAll(".prototype-bar").length,
      heroTrustMarks: document.querySelectorAll(".hero-trust > *").length,
      heroEyebrow: document.querySelectorAll(".home-hero .eyebrow").length,
      navbarSubline: document.querySelectorAll(".site-header .tfw-logo__navbar-subline").length,
      logoWidth: logo?.width ?? 0,
      orbHeight: orb?.height ?? 0,
      sloganVisible: Boolean(sloganStyle && sloganStyle.display !== "none" && sloganStyle.visibility !== "hidden"),
      sloganFontSize: sloganStyle ? parseFloat(sloganStyle.fontSize) : 0,
      employerButtonBg: employerButton ? getComputedStyle(employerButton).backgroundColor : null,
      containerDelta: Math.max(...containers) - Math.min(...containers),
      animated: document.querySelectorAll("main .tfw-orb--animated").length,
      oldLogoNodes: document.querySelectorAll(".brand-orb, .brand-wordmark, img[src*='old-logo'], img[src*='live-site']").length,
      rainbow: document.querySelectorAll(".gradient-text").length,
      customLogos: document.querySelectorAll(".tfw-logo").length,
      sectorCards: document.querySelectorAll(".sector-card").length,
      proofSection: document.querySelectorAll(".proof-section").length,
    };
  });
  const inView = (value) => value !== null && value <= firstViewport.viewportHeight;
  record("hero headline is in the first 1440×900 viewport", inView(firstViewport.headlineBottom), JSON.stringify(firstViewport));
  record("hero supporting copy is in the first 1440×900 viewport", inView(firstViewport.introBottom), JSON.stringify(firstViewport));
  record("Find jobs and Hire staff CTAs are in the first 1440×900 viewport", inView(firstViewport.candidateCtaBottom) && inView(firstViewport.employerCtaBottom), JSON.stringify(firstViewport));
  record("the full-background hero is in the first 1440×900 viewport", inView(firstViewport.heroMediaBottom), JSON.stringify(firstViewport));
  record("the recruitment support card renders within the first viewport", firstViewport.heroCardTop !== null && firstViewport.heroCardTop <= firstViewport.viewportHeight, JSON.stringify(firstViewport));
  record("the three-part institutional trust bar renders in the hero", firstViewport.heroTrustMarks === 3, JSON.stringify(firstViewport));
  record("the Coventry University-owned hero eyebrow is removed", firstViewport.heroEyebrow === 0, JSON.stringify(firstViewport));
  record("the prototype review bar is removed", firstViewport.prototypeBar === 0, JSON.stringify(firstViewport));
  record("the navbar ownership subline is removed from the lockup", firstViewport.navbarSubline === 0, JSON.stringify(firstViewport));
  record("navbar lockup is materially larger than the rejected baseline (≥255px wide)", firstViewport.logoWidth >= 255, `width ${firstViewport.logoWidth}`);
  record("navbar orb is at least 44px", firstViewport.orbHeight >= 44, `orb ${firstViewport.orbHeight}`);
  record("navbar slogan is visible on desktop", firstViewport.sloganVisible && firstViewport.sloganFontSize >= 10, JSON.stringify({ visible: firstViewport.sloganVisible, fontSize: firstViewport.sloganFontSize }));
  record("dominant employer/trust surface uses the sky-blue token", firstViewport.employerButtonBg === "rgb(88, 180, 229)", `background ${firstViewport.employerButtonBg}`);
  record("major sections share one x-axis", firstViewport.containerDelta <= 1, JSON.stringify(firstViewport));
  record("the redesigned hero contains no decorative animated orb", firstViewport.animated === 0, JSON.stringify(firstViewport));
  record("rejected credibility/proof section is removed from the homepage", firstViewport.proofSection === 0, JSON.stringify(firstViewport));
  record("legacy logo selectors are absent", firstViewport.oldLogoNodes === 0, JSON.stringify(firstViewport));
  record("custom wordmark is present", firstViewport.customLogos >= 2, JSON.stringify(firstViewport));
  record("rainbow headline class is absent", firstViewport.rainbow === 0, JSON.stringify(firstViewport));
  record("sector grid contains all nine balanced cards", firstViewport.sectorCards === 9, JSON.stringify(firstViewport));

  const heroTrustMarks = await page.$$eval(".hero-trust > *", (items) => items.map((item) => item.textContent?.replace(/\s+/g, " ").trim()));
  record("institutional ownership, REC membership and experience render once in the hero", heroTrustMarks.some((text) => text?.includes("Coventry University")) && heroTrustMarks.some((text) => text?.includes("REC member")) && heroTrustMarks.some((text) => text?.includes("Established 2005") && text?.includes("70+ years")), JSON.stringify(heroTrustMarks));

  const trustCardText = await page.$eval(".hero-support-card", (node) => node.textContent || "");
  record("hero support card uses the approved candidate and employer service story", ["Recruitment that works both ways", "Local support for candidates and employers", "Explore suitable local roles", "Apply with clear, human support", "Share the vacancy requirement", "Reach relevant regional candidates", "Coventry, Warwickshire and the West Midlands"].every((fact) => trustCardText.includes(fact)), trustCardText);
  const visibleHomepageText = await page.$eval("main", (node) => node.innerText);
  record("homepage has no visible review or disclaimer commentary", !/(prototype|concept content|published evidence|verification required|snapshot|newer concept|bounded service)/i.test(visibleHomepageText), visibleHomepageText.match(/prototype|concept content|published evidence|verification required|snapshot|newer concept|bounded service/gi)?.join(", ") || "clean");

  const sectionOrder = await page.evaluate(() => {
    const position = (selector) => {
      const node = document.querySelector(selector);
      if (!node) return null;
      return [...document.querySelectorAll("main section")].indexOf(node.closest("section"));
    };
    return {
      hero: position(".home-hero"),
      search: position(".home-search-section"),
      audience: position(".audience-section"),
      testimonial: position(".testimonial-carousel"),
      services: position(".services-section"),
      sectors: position(".sectors-section"),
    };
  });
  record("homepage quick search is section two and immediately follows the hero", sectionOrder.hero !== null && sectionOrder.search === sectionOrder.hero + 1, JSON.stringify(sectionOrder));
  record("two-journeys follows quick search and remains ahead of supporting sections", sectionOrder.audience === sectionOrder.search + 1 && sectionOrder.testimonial > sectionOrder.audience && sectionOrder.testimonial < sectionOrder.services && sectionOrder.testimonial < sectionOrder.sectors, JSON.stringify(sectionOrder));

  /* ---- Focused captures ---- */
  const heroPath = path.join(outDir, "hero-closeup-1440.png");
  await page.screenshot({ path: heroPath, fullPage: false });
  report.screenshots.push({ name: "hero-closeup-1440", route: "/", width: 1440, height: 900, fullPage: false, path: heroPath });
  await open("/", { width: 768, height: 1024 });
  const heroTabletPath = path.join(outDir, "hero-768.png");
  await page.screenshot({ path: heroTabletPath, fullPage: false });
  report.screenshots.push({ name: "hero-768", route: "/", width: 768, height: 1024, fullPage: false, path: heroTabletPath });

  await open("/", { width: 390, height: 844 });
  const heroMobilePath = path.join(outDir, "hero-390.png");
  await page.screenshot({ path: heroMobilePath, fullPage: false });
  report.screenshots.push({ name: "hero-390", route: "/", width: 390, height: 844, fullPage: false, path: heroMobilePath });

  await open("/", { width: 1440, height: 900 });

  await captureElement("home-search-1440", ".home-search-section");
  await captureElement("two-journeys-1440", ".audience-section");
  await captureElement("testimonial-1440", ".testimonial-section");

  const generatedImages = await page.$$eval(".people-grid img", (images) => images.map((image) => ({ complete: image.complete, naturalWidth: image.naturalWidth, src: image.getAttribute("src") })));
  record("generated editorial images load", generatedImages.length === 2 && generatedImages.every((image) => image.complete && image.naturalWidth > 0), JSON.stringify(generatedImages));

  const testimonialEvidence = await page.$eval(".testimonial-section", (node) => ({ cards: node.querySelectorAll(".testimonial-card").length, controls: node.querySelectorAll(".testimonial-controls").length, text: node.textContent || "" }));
  record("testimonial section shows one grounded case study without review labels", testimonialEvidence.cards === 1 && testimonialEvidence.controls === 0 && testimonialEvidence.text.includes("Serco Integrated Services case study") && !/Published evidence|Concept content/i.test(testimonialEvidence.text), JSON.stringify(testimonialEvidence));

  await page.click(".home-job-search__advanced > summary");
  record("homepage advanced filters expand", await page.$eval(".home-job-search__advanced", (node) => node.hasAttribute("open")));
  await page.type("#home-job-keyword", "Training Officer");
  await Promise.all([page.waitForNavigation({ waitUntil: "networkidle0" }), page.click(".home-job-search__submit")]);
  record("homepage search carries filters into vacancy results", page.url().includes("keyword=Training+Officer") && await page.$$eval(".job-results .job-card", (nodes) => nodes.length) === 1, page.url());

  await open("/", { width: 390, height: 844 });
  await captureElement("testimonial-390", ".testimonial-section");
  const mobileTestimonialCards = await page.$$eval(".testimonial-section .testimonial-card", (nodes) => nodes.length);
  record("mobile testimonial section shows one grounded card", mobileTestimonialCards === 1, String(mobileTestimonialCards));

  const routes = ["/", "/candidates", "/employers", "/vacancies", "/jobs/cleaner-part-time-0900-1300", "/jobs/training-officer", "/apply", "/contact", "/request-staff", "/about", "/design-notes"];
  for (const route of routes) {
    const response = await open(route, { width: 1024, height: 900 });
    record(`${route} returns successfully`, response?.status() === 200 || response?.status() === 304, `status ${response?.status()}`);
  }
  const notFoundResponse = await open("/jobs/unknown-role", { width: 1024, height: 900 });
  record("unknown job slug returns 404", notFoundResponse?.status() === 404, `status ${notFoundResponse?.status()}`);

  await open("/vacancies", { width: 1440, height: 900 });
  await page.type("#job-keyword", "Cleaner");
  await page.click(".job-search__submit");
  await page.waitForFunction(() => document.querySelector(".result-count")?.textContent?.trim().startsWith("1"));
  record("keyword search filters to one role", await page.$$eval(".job-results .job-card", (nodes) => nodes.length) === 1);
  await page.click(".clear-link");
  await page.select("#desktop-employment", "part-time");
  await page.click(".filter-panel .button--employer");
  await page.waitForFunction(() => document.querySelector(".result-count")?.textContent?.trim().startsWith("1"));
  record("employment filter works", await page.$$eval(".job-results .job-card", (nodes) => nodes.length) === 1);
  await page.click(".filter-summary .clear-link");
  await page.type("#job-location", "CV1");
  await page.click(".job-search__submit");
  await page.waitForSelector(".empty-state");
  record("unknown source locations are conservatively excluded", await page.$$eval(".job-results .job-card", (nodes) => nodes.length) === 0);

  await open("/vacancies", { width: 390, height: 844 });
  await page.click(".mobile-filter-button");
  record("mobile filter dialog opens", await page.$eval(".filter-dialog", (node) => node.hasAttribute("open")));
  await page.select("#mobile-employment", "part-time");
  await page.click(".filter-dialog .button--candidate");
  await page.waitForFunction(() => !document.querySelector(".filter-dialog")?.hasAttribute("open"));
  record("mobile filter dialog applies a working filter", await page.$$eval(".job-results .job-card", (nodes) => nodes.length) === 1);

  await open("/contact", { width: 390, height: 844 });
  await page.type('input[name="name"]', "Prototype Reviewer");
  await page.type('input[name="email"]', "review@example.com");
  await page.select('select[name="audience"]', "Looking for work");
  await page.type('textarea[name="message"]', "Testing the working prototype form.");
  await page.click('input[name="consent"]');
  await page.click('.prototype-form button[type="submit"]');
  await page.waitForSelector(".form-success");
  record("contact form reaches its success state", Boolean(await page.$(".form-success")));

  await open("/", { width: 390, height: 844 });
  const mobileTrust = await page.$$eval(".hero-trust > *", (nodes) => ({ count: nodes.length, allInViewport: nodes.every((node) => node.getBoundingClientRect().left >= 0 && node.getBoundingClientRect().right <= innerWidth) }));
  record("mobile hero shows all three trust blocks without overflow", mobileTrust.count === 3 && mobileTrust.allInViewport, JSON.stringify(mobileTrust));
  await page.click(".menu-toggle");
  record("mobile navigation opens accessibly", await page.$eval(".menu-toggle", (node) => node.getAttribute("aria-expanded") === "true"));
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => document.querySelector(".menu-toggle")?.getAttribute("aria-expanded") === "false");
  record("Escape closes mobile navigation", await page.$eval(".menu-toggle", (node) => node.getAttribute("aria-expanded") === "false"));
  await page.focus(".menu-toggle");
  const focusStyle = await page.$eval(".menu-toggle", (node) => { const style = getComputedStyle(node); return { outlineStyle: style.outlineStyle, outlineWidth: style.outlineWidth }; });
  record("focus-visible styling is present", focusStyle.outlineStyle !== "none" && focusStyle.outlineWidth !== "0px", JSON.stringify(focusStyle));

  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await page.goto(`${baseUrl}/`, { waitUntil: "networkidle0" });
  const motion = await page.$eval(".hero-support-card", (node) => ({ animationName: getComputedStyle(node).animationName, animationDuration: getComputedStyle(node).animationDuration }));
  record("reduced-motion reduces the hero card entrance animation", motion.animationName === "none" || parseFloat(motion.animationDuration) <= 0.001, JSON.stringify(motion));

  record("browser console has no errors", report.consoleErrors.length === 0, JSON.stringify(report.consoleErrors));
  await writeFile(path.join(outDir, "qa-report.json"), `${JSON.stringify(report, null, 2)}\n`);
  console.log(`QA passed: ${report.checks.length} checks, ${report.screenshots.length} screenshots.`);
} finally {
  if (browser) await browser.close();
  server.kill("SIGTERM");
}
