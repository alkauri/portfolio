import fs from "node:fs";

const files = process.argv.slice(2);
for (const f of files) {
  const r = JSON.parse(fs.readFileSync(f, "utf8"));
  const c = r.categories;
  const a = r.audits;
  console.log(f, {
    performance: Math.round(c.performance.score * 100),
    accessibility: Math.round(c.accessibility.score * 100),
    bestPractices: Math.round(c["best-practices"].score * 100),
    seo: Math.round(c.seo.score * 100),
    lcp: a["largest-contentful-paint"].displayValue,
    cls: a["cumulative-layout-shift"].displayValue,
  });
}
