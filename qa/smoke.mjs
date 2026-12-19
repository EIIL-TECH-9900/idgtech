import { chromium } from "playwright-core";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
fs.mkdirSync("qa/results", { recursive: true });
const base = process.env.BASE || "http://localhost:3200";
const browser = await chromium.launch({ channel: "chrome" });
const errors = new Set(),
  links = new Set(),
  titles = new Set();
const sitemap = await (await fetch(base + "/sitemap.xml")).text();
const paths = Array.from(
  sitemap.matchAll(/<loc>(.*?)<\/loc>/g),
  (m) => new URL(m[1]).pathname,
);
assert(paths.length >= 44);
console.log(paths.length, "pages");
const context = await browser.newContext({ reducedMotion: "reduce" });
const audit = {};
async function inspect(paths) {
  const page = await context.newPage();
  page.on("pageerror", (e) => errors.add(e.message.slice(0, 160)));
  page.on("console", (m) => {
    if (m.type() === "error") errors.add(m.text().slice(0, 180));
  });
  for (const path of paths) {
    const res = await page.goto(base + path, {
      waitUntil: "load",
      timeout: 60000,
    });
    if (!res.ok()) errors.add(path + " " + res.status());
    const title = await page.title();
    if (!title || titles.has(title)) errors.add("title " + path);
    titles.add(title);
    if (
      (await page.locator("h1").count()) !== 1 ||
      !(await page.locator("meta[name=description]").count())
    )
      errors.add("metadata " + path);
    if (
      process.env.CANONICAL &&
      new URL(await page.locator("link[rel=canonical]").getAttribute("href"))
        .href !==
        base + path
    )
      errors.add("canonical " + path);
    for (const link of await page
      .locator("a[href]")
      .evaluateAll((nodes) => nodes.map((a) => a.pathname)))
      links.add(link);
    for (const width of [1440, 390, 320]) {
      await page.setViewportSize({ width, height: 840 });
      if (
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )
      )
        errors.add("overflow " + path + " " + width);
    }
    if (
      [
        "/",
        "/technology",
        "/contact",
        "/industries",
        "/government",
        "/capabilities/data-centres",
        "/partnerships",
        "/careers",
      ].includes(path)
    ) {
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      audit[path] = result.violations.map((v) => [
        v.id,
        v.nodes.map((n) => n.target).slice(0, 4),
      ]);
    }
  }
  await page.close();
}
try {
  await Promise.all(
    [0, 1, 2].map((k) => inspect(paths.filter((_, i) => i % 3 === k))),
  );
  for (const href of links)
    if (!paths.includes(href)) errors.add("link " + href);
  console.log("errors", Array.from(errors), "axe", JSON.stringify(audit));
  fs.writeFileSync("qa/results/axe.json", JSON.stringify(audit, null, 2));
  const p = await context.newPage();
  p.setDefaultTimeout(5500);
  await p.goto(base);
  await p.getByLabel("Next slide").click();
  await p.getByText("Critical Workloads", { exact: false }).first().waitFor();
  await p.getByLabel("Previous slide").click();
  await p.locator("summary").nth(1).press("Enter");
  await p.locator(".megaGrid:visible").waitFor();
  await p.keyboard.press("Escape");
  await p.getByLabel("Search website", { exact: true }).first().click();
  await p.locator("dialog input").fill("SCADA");
  await p.locator("dialog a").first().click();
  await p.waitForURL("**/capabilities/industrial-systems");
  await p.goto(base);
  await p.locator(".pillar button").nth(1).click();
  await p.locator("#pillar1").waitFor();
  await p.locator(".layerRow button").nth(3).click();
  assert.equal(
    await p.locator(".layer").nth(3).getAttribute("aria-pressed"),
    "true",
  );
  await p.goto(base + "/industries");
  await p.selectOption("#industry", "5");
  await p.getByText("Map imaging", { exact: false }).waitFor();
  await p.goto(base + "/technology");
  await p.locator(".network button").last().click();
  await p.goto(base + "/insights");
  await p.getByRole("button", { name: "Engineering", exact: true }).click();
  assert.equal(await p.locator(".articles a").count(), 1);
  await p.setViewportSize({ width: 390, height: 844 });
  await p.getByLabel("Open menu").click();
  await p.locator("summary").nth(2).click();
  await p.locator("nav").getByText("Healthcare", { exact: true }).click();
  await p.waitForURL("**/industries/healthcare");
  assert.equal((await p.goto(base + "/missing")).status(), 404);
  const nojs = await browser.newPage({ javaScriptEnabled: false });
  await nojs.goto(base);
  assert.equal(await nojs.locator(".pillarBody:visible").count(), 4);
  assert.equal(await nojs.locator(".layerRow>div:visible").count(), 5);
  console.log("Interaction checks passed");
  assert.equal(errors.size, 0);
  assert(Object.values(audit).every((v) => !v.length));
} finally {
  await browser.close();
}
