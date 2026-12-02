import fs from "node:fs";

const html = fs.readFileSync("index.html", "utf8");
const urls = [...new Set([...html.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((m) => m[1]))];

const results = [];
for (const url of urls) {
  try {
    const res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      headers: { "user-agent": "Mozilla/5.0" },
    });
    if (res.status === 405 || res.status === 403) {
      const getRes = await fetch(url, {
        method: "GET",
        redirect: "follow",
        headers: { "user-agent": "Mozilla/5.0" },
      });
      results.push({ url, status: getRes.status, ok: getRes.ok });
    } else {
      results.push({ url, status: res.status, ok: res.ok });
    }
  } catch (err) {
    results.push({ url, status: "ERR", ok: false, error: String(err) });
  }
}

console.log(JSON.stringify(results, null, 2));
