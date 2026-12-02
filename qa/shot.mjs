import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const outIdx = args.indexOf("--out");
const outDir = outIdx !== -1 && args[outIdx + 1] ? args[outIdx + 1] : "qa/before";
const urlIdx = args.indexOf("--url");
const baseUrl = urlIdx !== -1 && args[urlIdx + 1] ? args[urlIdx + 1] : "http://127.0.0.1:4173";

fs.mkdirSync(outDir, { recursive: true });

const viewports = [
  { name: "390x844", width: 390, height: 844 },
  { name: "768x1024", width: 768, height: 1024 },
  { name: "1440x900", width: 1440, height: 900 },
];
const themes = ["glacio", "fusion"];
const sections = ["home", "about", "skills", "projects", "research", "contact"];

const browser = await chromium.launch({
  channel: "chrome",
  headless: true,
});

const axeResults = {};

try {
  for (const vp of viewports) {
    for (const theme of themes) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
      });
      await context.addInitScript((t) => {
        try { localStorage.setItem("theme", t); } catch {}
      }, theme);
      const page = await context.newPage();
      await page.goto(baseUrl, { waitUntil: "networkidle" });
      await page.evaluate(async () => {
        await document.fonts.ready;
      });
      await page.waitForTimeout(450);

      for (const sec of sections) {
        const exists = await page.locator(`#${sec}`).count();
        if (!exists) continue;
        await page.locator(`#${sec}`).scrollIntoViewIfNeeded();
        await page.waitForTimeout(300);
        const file = path.join(outDir, `${vp.name}-${theme}-${sec}.png`);
        await page.screenshot({ path: file });
      }

      if (vp.name === "1440x900") {
        const axe = await new AxeBuilder({ page }).analyze();
        axeResults[theme] = {
          violations: axe.violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            description: v.description,
            nodes: v.nodes.length,
            targets: v.nodes.slice(0, 3).map((n) => n.target),
          })),
        };
      }

      await context.close();
    }
  }
} finally {
  await browser.close();
}

fs.writeFileSync(
  path.join(outDir, "axe.json"),
  JSON.stringify(axeResults, null, 2),
  "utf8"
);
console.log("Screenshots + axe saved to", outDir);
console.log(JSON.stringify(axeResults, null, 2));
