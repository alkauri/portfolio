import { writeFile, mkdir } from "node:fs/promises";

const USER = "alkauri";
const headers = {
  "User-Agent": "portfolio-build",
  Accept: "application/vnd.github+json",
};
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

try {
  const ures = await fetch(`https://api.github.com/users/${USER}`, { headers });
  if (!ures.ok) throw new Error(`user ${ures.status}`);
  const user = await ures.json();

  const rres = await fetch(
    `https://api.github.com/users/${USER}/repos?per_page=100&type=owner&sort=pushed`,
    { headers }
  );
  if (!rres.ok) throw new Error(`repos ${rres.status}`);
  const repos = (await rres.json()).filter((r) => !r.fork);

  const langs = {};
  for (const r of repos) {
    if (r.language) langs[r.language] = (langs[r.language] || 0) + 1;
  }
  const topLanguages = Object.entries(langs)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({ name, count }));

  const data = {
    updatedAt: new Date().toISOString(),
    publicRepos: user.public_repos,
    topLanguages,
    recent: repos.slice(0, 3).map((r) => ({
      name: r.name,
      url: r.html_url,
      language: r.language,
      pushedAt: r.pushed_at,
    })),
  };

  await mkdir("data", { recursive: true });
  await writeFile("data/github.json", JSON.stringify(data, null, 2) + "\n", "utf8");
  console.log("ok", data.publicRepos, topLanguages);
} catch (e) {
  console.warn("gh-stats gagal, data lama dipertahankan:", e.message);
}
