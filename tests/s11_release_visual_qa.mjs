// Inspect the fresh S11 static export at desktop and phone widths.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE ?? "playwright");
const AxeBuilder = require(process.env.AXE_MODULE ?? "@axe-core/playwright").default;
const output = process.env.QA_OUTPUT_DIR;
assert(output);
mkdirSync(output, { recursive: true });
const base = process.env.QA_SITE_URL ?? "http://127.0.0.1:4177";
const browser = await chromium.launch({ executablePath: process.env.QA_BROWSER_PATH });
const results = [];
try {
  for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 1000 }]) {
    const context = await browser.newContext({ viewport, reducedMotion: "reduce" });
    const page = await context.newPage();
    for (const route of ["/students/slides/", "/students/slides/s11/", "/students/learn/s11/", "/students/journey/"]) {
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      assert.equal((await page.goto(`${base}${route}`)).status(), 200);
      await page.evaluate(() => document.fonts.ready);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      assert.equal(errors.length, 0);
      const text = await page.locator("main").innerText();
      for (const phrase of ["Boolean OR", "Accept either of two conditions.", "contrasting AND vs OR"]) {
        assert(!text.includes(phrase), `${route} exposes ${phrase}`);
      }
      for (const code of await page.locator("pre").all()) {
        assert(await code.evaluate((element) => element.scrollWidth <= element.clientWidth + 1 || ["auto", "scroll"].includes(getComputedStyle(element).overflowX)), `${route} clips code`);
      }
      const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
      assert.deepEqual(axe.violations, [], `${route} accessibility violations`);
      if (route === "/students/slides/") {
        for (const [sid, location] of [["s10", "Weather Reader"], ["s11", "Twin Star Vault"]]) {
          const row = page.locator("li").filter({ has: page.locator(`a[href="/students/slides/${sid}/"]`) });
          assert((await row.innerText()).includes(`${location} · Moonlit Ridge`));
          assert.equal(await row.locator(`a[href="/students/learn/${sid}/"]`).count(), 1);
        }
        const row = page.locator("li").filter({ hasText: "Allow Either Key" });
        assert(/coming soon/i.test(await row.innerText()));
        assert.equal(await row.locator("a").count(), 0);
        await page.locator(".slides-list-section").screenshot({ path: join(output, `${viewport.width}-slides-index.png`) });
      } else {
        assert(text.includes("11 / 30"));
        assert(text.includes("Twin Star Vault"));
        if (route.includes("s11/")) {
          await page.locator(".slides-hero").screenshot({ path: join(output, `${viewport.width}-${route.includes("learn") ? "learn" : "slides"}-hero.png`) });
        } else {
          for (const [label, selector] of [["map", ".journey-map-section"], ["stop", "#stop-s11"], ["python", ".python-journey"]]) {
            await page.locator(selector).screenshot({ path: join(output, `${viewport.width}-${label}.png`) });
          }
          assert.equal(await page.locator('.python-journey[data-python-current="S11"]').count(), 1);
          for (let n = 6; n <= 10; n++) {
            const card = await page.locator(`#stop-s${String(n).padStart(2, "0")}`).innerText();
            assert(!card.includes("Twin Star Vault"));
          }
        }
      }
      results.push({ route, viewport, overflow: false, pageErrors: errors, accessibilityViolations: 0, futureDetails: false });
    }
    await context.close();
  }
} finally {
  await browser.close();
}
writeFileSync(join(output, "report.json"), JSON.stringify(results, null, 2));
console.log(`${results.length} S11 browser and accessibility checks passed`);
