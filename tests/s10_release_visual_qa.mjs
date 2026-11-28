// Supplement the shared Journey QA with S10 teaching cards and frozen history.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE ?? "playwright");
const output = process.env.QA_OUTPUT_DIR;
assert(output);
mkdirSync(output, { recursive: true });
const base = process.env.QA_SITE_URL ?? "http://127.0.0.1:4177";
const browser = await chromium.launch({ executablePath: process.env.QA_BROWSER_PATH });
const results = [];
try {
  for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 1000 }]) {
    const page = await browser.newPage({ viewport, reducedMotion: "reduce" });
    for (const route of ["/students/slides/s10/", "/students/learn/s10/", "/students/journey/"]) {
      assert.equal((await page.goto(`${base}${route}`)).status(), 200);
      await page.evaluate(() => document.fonts.ready);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      const text = await page.locator("main").innerText();
      for (const phrase of ["Boolean AND", "truth table", "two Boolean parameters"]) {
        assert(!text.includes(phrase), `${route} exposes ${phrase}`);
      }
      for (const code of await page.locator("pre").all()) {
        assert(await code.evaluate((element) => {
          const overflow = getComputedStyle(element).overflowX;
          return element.scrollWidth <= element.clientWidth + 1 || overflow === "auto" || overflow === "scroll";
        }), `${route} has inaccessible overflowing code`);
      }
      for (const image of await page.locator("img").all()) {
        await image.scrollIntoViewIfNeeded();
        await image.evaluate((element) => element.decode());
        assert(await image.evaluate((element) => element.getBoundingClientRect().right <= innerWidth + 1), `${route} clips an image`);
      }
      if (route.includes("slides/s10")) {
        const cards = page.locator(".slide-card");
        assert.equal(await cards.count(), 20);
        for (let i = 0; i < await cards.count(); i++) {
          await cards.nth(i).scrollIntoViewIfNeeded();
          assert(await cards.nth(i).isVisible());
        }
        await cards.nth(4).screenshot({ path: join(output, `${viewport.width}-prediction-gate.png`) });
        await cards.nth(18).screenshot({ path: join(output, `${viewport.width}-runtime-hero.png`) });
      } else if (route.includes("learn/s10")) {
        await page.locator(".slide-card").nth(1).screenshot({ path: join(output, `${viewport.width}-learn-code.png`) });
      } else {
        for (const [name, selector] of [["journey", ".journey-map-section"], ["python", ".python-journey"], ["s08", "#stop-s08"], ["s09", "#stop-s09"], ["s10", "#stop-s10"]]) {
          const section = page.locator(selector);
          await section.scrollIntoViewIfNeeded();
          await section.screenshot({ path: join(output, `${viewport.width}-${name}.png`) });
        }
        assert.equal(await page.locator('#stop-s09 [aria-current="step"]').count(), 0);
        assert.equal(await page.locator('#stop-s10 [aria-current="step"]').count(), 0);
        assert.equal(await page.locator('.python-journey[data-python-current="S10"]').count(), 1);
      }
      results.push({ route, viewport, overflow: false, clippedCode: false, clippedImage: false, futureDetails: false });
    }
    await page.close();
  }
} finally {
  await browser.close();
}
writeFileSync(join(output, "report.json"), JSON.stringify(results, null, 2));
console.log(`${results.length} S10 content and visual checks passed`);
