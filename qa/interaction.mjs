import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  await page.addInitScript(() => {
    window.timings = [];
    new PerformanceObserver((list) => {
      for (const e of list.getEntries())
        if (e.interactionId) window.timings.push(e.duration);
    }).observe({ type: "event", buffered: true, durationThreshold: 16 });
  });
  await page.goto(process.env.BASE || "http://localhost:3200");
  await page.waitForTimeout(650);
  for (const label of [
    "Next slide",
    "Previous slide",
    "Open menu",
    "Close menu",
    "Search website",
    "Close search",
  ]) {
    await page.getByRole("button", { name: label, exact: true }).tap();
    await page.waitForTimeout(220);
  }
  for (const target of [".pillar button", ".layerRow button"]) {
    await page.locator(target).nth(1).tap();
    await page.waitForTimeout(500);
  }
  console.log(
    "Local tap durations over threshold (ms)",
    await page.evaluate(() => [...new Set(window.timings)]),
  );
  await page.goto(pathToFileURL("public/brand/guidelines.html").href);
  await page.evaluate(() => document.fonts.ready);
  assert(
    await page.evaluate(() =>
      Array.from(document.images).every((i) => i.naturalWidth > 0),
    ),
  );
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 840 });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  }
  console.log("Brand guide images and widths checked");
} finally {
  await browser.close();
}
