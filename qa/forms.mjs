import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const base = "http://localhost:3200";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage({ reducedMotion: "reduce" });
  const values = {
    company: "Test organisation",
    email: "qa@example.invalid",
    name: "Test user",
    phone: "9999999999",
    message: "Test of local delivery only",
    subject: "QA review",
    designation: "Test role",
    website: "https://example.invalid",
    category: "Compute",
    coverage: "India",
  };
  for (const path of ["contact", "government", "careers", "partnerships"]) {
    await p.goto(base + "/" + path);
    await p.waitForTimeout(500);
    for (const [name, value] of Object.entries(values)) {
      const field = p.locator("form [name=" + name + "]");
      if (await field.count()) await field.fill(value);
    }
    if (path === "partnerships")
      await p.selectOption("form select", { index: 1 });
    await p.check("[name=consent]");
    const wait = p.waitForResponse((r) => r.url().includes("/api/enquiry/"));
    await p.locator("form button").click();
    const r = await wait;
    console.log(path, r.status(), await r.text());
    assert.equal(r.status(), 201);
    await p.getByRole("status").waitFor({ timeout: 3000 });
  }
  async function post(data, kind = "general", origin = base, ip = "192.0.2.8") {
    const body = new FormData();
    for (const [k, v] of Object.entries(data)) body.append(k, v);
    return (
      await fetch(base + "/api/enquiry/" + kind, {
        method: "POST",
        headers: { origin, "x-forwarded-for": ip },
        body,
      })
    ).status;
  }
  assert.equal(await post(values), 422);
  assert.equal(await post({ ...values, consent: "yes", fax: "spam" }), 422);
  assert.equal(
    await post(
      {
        ...values,
        consent: "yes",
        resume: new File(["invalid"], "cv.pdf", { type: "application/pdf" }),
      },
      "career",
    ),
    422,
  );
  assert.equal(await post(values, "general", "https://example.invalid"), 403);
  for (let i = 0; i < 9; i++)
    assert.equal(
      await post({}, "general", base, "192.0.2.9"),
      i === 8 ? 429 : 422,
    );
  console.log("Form validation passed");
} finally {
  await browser.close();
}
