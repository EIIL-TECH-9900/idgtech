import { chromium } from "playwright-core";
import fs from "node:fs";
import sharp from "sharp";
fs.mkdirSync("qa/results", { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
page.on("pageerror", (e) => console.log(e.message.slice(0, 200)));
await page.goto(process.env.BASE || "http://localhost:3100", {
  timeout: 100000,
});
for (const [width, height] of [
  [1440, 900],
  [390, 844],
  [1100, 730],
]) {
  await page.setViewportSize({ width, height });
  await page.waitForTimeout(1100);
  await sharp(await page.screenshot())
    .resize(Math.min(width, 1080))
    .png()
    .toFile("qa/results/" + width + ".png");
}
await browser.close();
