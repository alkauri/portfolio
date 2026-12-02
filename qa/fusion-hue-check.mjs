import { chromium } from "playwright-core";

const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(process.argv[2] || "http://127.0.0.1:4173", { waitUntil: "networkidle" });
await page.evaluate(() => document.documentElement.setAttribute("data-theme", "fusion"));
await page.waitForTimeout(800);

const bad = await page.evaluate(() => {
  const hs = (r, g, b) => {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    if (!d) return [0, 0];
    let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h = (h * 60 + 360) % 360;
    const l = (mx + mn) / 2;
    return [h, d / (1 - Math.abs(2 * l - 1))];
  };
  const out = new Set();
  for (const el of document.querySelectorAll("body *")) {
    const cs = getComputedStyle(el);
    for (const prop of ["color", "backgroundColor", "outlineColor"]) {
      const m = cs[prop].match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/);
      if (!m) continue;
      if ((m[4] === undefined ? 1 : +m[4]) < 0.08) continue;
      const [h, s] = hs(+m[1], +m[2], +m[3]);
      if (s > 0.25 && h > 170 && h < 260) {
        out.add(`${el.tagName.toLowerCase()}.${String(el.className).trim().split(/\s+/)[0]} ${prop} ${cs[prop]}`);
      }
    }
  }
  return [...out];
});

console.log(bad.length ? bad.join("\n") : "OK: tidak ada warna biru pada tema Fusion (heuristik)");
await browser.close();
process.exit(bad.length ? 1 : 0);
