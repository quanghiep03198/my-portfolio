import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";
const browser = await chromium.launch({
  channel: process.env.BROWSER || "chrome",
});
try {
  const page = await browser.newPage({
    baseURL: process.env.BASE_URL || "http://localhost:3000",
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(4000);
  const prefix = process.env.PAGES_BASE_PATH || "";
  const home = prefix + "/";
  const vietnamese = prefix + (prefix ? "/vi/" : "/vi");
  const failures = [];
  page.on("response", (r) => {
    if (r.status() >= 400) failures.push(r.url());
  });
  for (const lang of ["en", "vi"]) {
    const current = lang === "en" ? home : vietnamese;
    const other = lang === "en" ? vietnamese : home;
    await page.goto(current);
    assert.equal(await page.locator("html").getAttribute("lang"), lang);
    assert.equal(await page.locator("details").count(), 5);
    const yanmar = page.locator("details").filter({ hasText: "Yanmar ERP" });
    assert.deepEqual(await yanmar.locator(".description span").allTextContents(), [
      "Java Core", "JSP", "SQL Server", "jQuery", "DevExtreme",
    ]);
    assert.match(await yanmar.innerText(), /07\.2023 — 10\.2023/);
    assert.match(await yanmar.textContent(), lang === "vi" ? /mã phụ tùng/ : /part numbers/);
    assert.match(await page.locator("#experience").innerText(), /HanbiSoft.*06\.2023 — 11\.2023/);
    assert.equal(await page.locator('#contact a[href="tel:+84336089988"]').count(), 1);
    assert.equal(await page.locator('#contact a[href="mailto:quanghiep03198@gmail.com"]').count(), 1);
    const github = page.locator("#contact").getByRole("link", { name: /GitHub/ });
    assert.equal(await github.getAttribute("href"), "https://github.com/quanghiep03198");
    assert.equal(await github.getAttribute("target"), "_blank");
    const href = await page.locator("a[download]").first().getAttribute("href");
    assert.deepEqual(
      await (await page.request.get(href)).body(),
      await readFile("public/cv.pdf"),
    );
    for (const width of [375, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      assert.equal(await page.locator("header").count(), 1);
      assert(await page.locator("#contact a").evaluateAll((links) =>
        links.every((link) => parseFloat(getComputedStyle(link).fontSize) <= 18),
      ));
      await page.screenshot({ path: "preview-" + lang + width + ".png" });
    }
    for (const item of (await page.locator("summary").all()).slice(0, 2))
      await item.press("Enter");
    assert.equal(await page.locator("details[open]").count(), 2);
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
    await page.locator('nav a[href="#work"]').click();
    await page.locator("header a[hreflang]").click();
    await page.waitForURL(other + "#work");
    await page.setViewportSize({ width: 375, height: 800 });
    const menu = page.getByRole("button", { name: "Menu" });
    await menu.click();
    await page.keyboard.press("Tab");
    assert.equal(await page.locator(":focus").getAttribute("href"), "#work");
    await page.keyboard.press("Escape");
    assert(await menu.evaluate((el) => el === document.activeElement));
    await page.setViewportSize({ width: 1440, height: 1200 });
    await page.goto(current + "#education");
    await page.locator("header a[hreflang]").click();
    await page.waitForURL(other + "#education");
    assert.deepEqual(failures, []);
    console.log(lang, "passed");
  }
} finally {
  await browser.close();
}



