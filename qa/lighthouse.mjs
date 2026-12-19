import lighthouse from "lighthouse";
import { chromium } from "playwright-core";
import fs from "node:fs";
import desktop from "lighthouse/core/config/desktop-config.js";
fs.mkdirSync("qa/results", { recursive: true });
const trials = process.env.REPEAT_MOBILE
  ? ["mobile", "mobile", "mobile"]
  : ["mobile", "desktop"];
for (const [i, preset] of trials.entries()) {
  const port = 9331;
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--remote-debugging-port=" + port],
  });
  try {
    const { lhr, report } = await lighthouse(
      process.env.BASE || "http://localhost:3200/",
      {
        port,
        output: "html",
        onlyCategories: [
          "performance",
          "accessibility",
          "best-practices",
          "seo",
        ],
      },
      preset === "desktop" ? desktop : undefined,
    );
    fs.writeFileSync(
      "qa/results/" +
        preset +
        (process.env.REPEAT_MOBILE ? "-" + (i + 1) : "") +
        ".html",
      report,
    );
    console.log(
      preset,
      Object.entries(lhr.categories).map(([name, c]) => [name, c.score]),
      [
        "largest-contentful-paint",
        "cumulative-layout-shift",
        "total-blocking-time",
      ].map((k) => lhr.audits[k].displayValue),
    );
    console.log(
      Object.values(lhr.audits)
        .filter((a) => a.score !== null && a.score < 0.9)
        .map((a) => a.id),
    );
  } finally {
    await browser.close();
  }
}
