import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import puppeteer from "puppeteer-core";

const root = process.cwd();
const outDir = path.join(root, "qa", "screenshots");
const port = Number(process.env.QA_PORT || 4173);
const baseUrl = `http://127.0.0.1:${port}`;
const chromePath = process.env.CHROME_PATH || "/tmp/tfw-chromium";
const report = { generatedAt: new Date().toISOString(), screenshots: [], checks: [], consoleErrors: [] };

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
    executablePath: chromePath,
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

  const homepageSizes = [
    ["homepage-1440", 1440, 1000], ["homepage-1024", 1024, 900], ["homepage-768", 768, 1024],
    ["homepage-430", 430, 932], ["homepage-390", 390, 844], ["homepage-360", 360, 800],
  ];
  for (const [name, width, height] of homepageSizes) await capture(name, "/", width, height);
  await capture("vacancies-1440", "/vacancies", 1440, 1000);
  await capture("vacancies-768", "/vacancies", 768, 1024);
  await capture("vacancies-390", "/vacancies", 390, 844);
  await capture("employers-1440", "/employers", 1440, 1000);
  await capture("contact-390", "/contact", 390, 844);

  await open("/", { width: 390, height: 844 });
  const footer = await page.$("footer");
  if (!footer) throw new Error("Footer not found");
  const footerPath = path.join(outDir, "footer-390.png");
  await footer.screenshot({ path: footerPath });
  report.screenshots.push({ name: "footer-390", route: "/", width: 390, height: 844, fullPage: false, element: "footer", path: footerPath });
  const footerBox = await footer.boundingBox();
  record("footer is not clipped at 390", Boolean(footerBox && footerBox.width <= 390), JSON.stringify(footerBox));

  await open("/", { width: 1440, height: 1000 });
  const homeProof = await page.evaluate(() => {
    const coventry = document.querySelector('.credibility-rail img[alt="Coventry University"]')?.getBoundingClientRect();
    const rec = document.querySelector('.credibility-rail img[alt*="Recruitment and Employment"]')?.getBoundingClientRect();
    const containers = [...document.querySelectorAll("main section .container")].map((node) => node.getBoundingClientRect().left);
    const animated = document.querySelectorAll("main .tfw-orb--animated").length;
    const oldLogoNodes = document.querySelectorAll(".brand-orb, .brand-wordmark, img[src*='old-logo'], img[src*='live-site']").length;
    const rainbow = document.querySelectorAll(".gradient-text").length;
    return {
      coventryBottom: coventry?.bottom ?? null,
      recBottom: rec?.bottom ?? null,
      viewportHeight: innerHeight,
      containerDelta: Math.max(...containers) - Math.min(...containers),
      animated,
      oldLogoNodes,
      rainbow,
      customLogos: document.querySelectorAll(".tfw-logo").length,
      sectorCards: document.querySelectorAll(".sector-card").length,
    };
  });
  record("Coventry University proof appears in first desktop viewport", homeProof.coventryBottom !== null && homeProof.coventryBottom <= homeProof.viewportHeight, JSON.stringify(homeProof));
  record("REC proof appears in first desktop viewport", homeProof.recBottom !== null && homeProof.recBottom <= homeProof.viewportHeight, JSON.stringify(homeProof));
  record("major sections share one x-axis", homeProof.containerDelta <= 1, JSON.stringify(homeProof));
  record("only one main-content orb animates", homeProof.animated === 1, JSON.stringify(homeProof));
  record("legacy logo selectors are absent", homeProof.oldLogoNodes === 0, JSON.stringify(homeProof));
  record("custom wordmark is present", homeProof.customLogos >= 2, JSON.stringify(homeProof));
  record("rainbow headline class is absent", homeProof.rainbow === 0, JSON.stringify(homeProof));
  record("sector grid contains all nine balanced cards", homeProof.sectorCards === 9, JSON.stringify(homeProof));

  const generatedImages = await page.$$eval(".people-grid img", (images) => images.map((image) => ({ complete: image.complete, naturalWidth: image.naturalWidth, src: image.getAttribute("src") })));
  record("generated editorial images load", generatedImages.length === 2 && generatedImages.every((image) => image.complete && image.naturalWidth > 0), JSON.stringify(generatedImages));

  await page.evaluate(() => document.querySelector(".testimonial-carousel")?.scrollIntoView({ block: "center" }));
  const firstTestimonial = await page.$eval(".testimonial-card--prominent blockquote", (node) => node.textContent);
  await page.click('button[aria-label="Show next testimonial"]');
  const secondTestimonial = await page.$eval(".testimonial-card--prominent blockquote", (node) => node.textContent);
  record("testimonial next control changes the active item", firstTestimonial !== secondTestimonial);
  await page.focus(".testimonial-carousel");
  await page.keyboard.press("ArrowRight");
  const keyboardTestimonial = await page.$eval(".testimonial-card--prominent blockquote", (node) => node.textContent);
  record("testimonial carousel supports arrow-key navigation", secondTestimonial !== keyboardTestimonial);

  await open("/", { width: 390, height: 844 });
  const mobileTestimonialLayout = await page.$eval(".testimonial-card--preview", (node) => getComputedStyle(node).display);
  record("mobile testimonial carousel shows one card", mobileTestimonialLayout === "none", mobileTestimonialLayout);
  await page.evaluate(() => {
    const carousel = document.querySelector(".testimonial-carousel");
    if (!carousel) return;
    const start = new Event("touchstart", { bubbles: true });
    Object.defineProperty(start, "changedTouches", { value: [{ clientX: 300 }] });
    carousel.dispatchEvent(start);
    const end = new Event("touchend", { bubbles: true });
    Object.defineProperty(end, "changedTouches", { value: [{ clientX: 160 }] });
    carousel.dispatchEvent(end);
  });
  record("testimonial carousel supports swipe navigation", await page.$eval(".testimonial-count", (node) => node.textContent?.includes("02")));

  const routes = ["/", "/candidates", "/employers", "/vacancies", "/jobs/cleaner-part-time-0900-1300", "/jobs/training-officer", "/apply", "/contact", "/request-staff", "/about", "/design-notes"];
  for (const route of routes) {
    const response = await open(route, { width: 1024, height: 900 });
    record(`${route} returns successfully`, response?.status() === 200 || response?.status() === 304, `status ${response?.status()}`);
  }
  const notFoundResponse = await open("/jobs/unknown-role", { width: 1024, height: 900 });
  record("unknown job slug returns 404", notFoundResponse?.status() === 404, `status ${notFoundResponse?.status()}`);

  await open("/vacancies", { width: 1440, height: 1000 });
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
  record("contact form reaches its explicit prototype success state", Boolean(await page.$(".form-success")));

  await open("/", { width: 390, height: 844 });
  const mobileTrust = await page.$$eval(".mobile-trust-summary span", (nodes) => ({ count: nodes.length, allInViewport: nodes.every((node) => node.getBoundingClientRect().bottom <= innerHeight) }));
  record("mobile first viewport includes all four trust facts", mobileTrust.count === 4 && mobileTrust.allInViewport, JSON.stringify(mobileTrust));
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
  const motion = await page.$eval(".matching-card .tfw-orb__svg", (node) => ({ animationName: getComputedStyle(node).animationName, animationDuration: getComputedStyle(node).animationDuration }));
  record("reduced-motion disables the animated orb", motion.animationName === "none" || motion.animationDuration === "0s", JSON.stringify(motion));

  record("browser console has no errors", report.consoleErrors.length === 0, JSON.stringify(report.consoleErrors));
  await writeFile(path.join(outDir, "qa-report.json"), `${JSON.stringify(report, null, 2)}\n`);
  console.log(`QA passed: ${report.checks.length} checks, ${report.screenshots.length} screenshots.`);
} finally {
  if (browser) await browser.close();
  server.kill("SIGTERM");
}
