// Compare two snapshots from snapshot.mjs, page by page and width by width, and write the report
// to .wordpress/report.md: node scripts/wordpress/verify.mjs [baseline] [local].
import { readFile, writeFile } from "node:fs/promises";

const [baselineName = "baseline", localName = "local"] = process.argv.slice(2);
const dir = new URL("../../.wordpress/", import.meta.url);
const load = async (name) =>
  JSON.parse(await readFile(new URL(`${name}/snapshot.json`, dir), "utf8"));
const [baseline, local] = await Promise.all([
  load(baselineName),
  load(localName),
]);

// Canonicals are compared by path, without the trailing slash WordPress adds (#32).
const path = (url) => url && new URL(url).pathname.replace(/(.)\/$/, "$1");

// Items in one list and not the other, as a multiset: what a port dropped or added.
const bagDiff = (a, b) => {
  const counts = new Map();
  for (const item of a) counts.set(item, (counts.get(item) ?? 0) + 1);
  for (const item of b) counts.set(item, (counts.get(item) ?? 0) - 1);
  return [...counts]
    .filter(([, n]) => n > 0)
    .map(([w, n]) => (n > 1 ? `${w} ×${n}` : w));
};

const lines = [
  `# WordPress migration: ${baselineName} vs ${localName}`,
  "",
  `- ${baselineName}: ${baseline.base}, ${baseline.takenAt}`,
  `- ${localName}: ${local.base}, ${local.takenAt}`,
];

for (const [page, widths] of Object.entries(baseline.pages)) {
  lines.push(
    "",
    `## ${page}`,
    "",
    `| Field | Width | ${baselineName} | ${localName} | Match |`,
    "| -- | -- | -- | -- | -- |",
  );
  const extra = [];
  for (const [width, want] of Object.entries(widths)) {
    const got = local.pages[page]?.[width];
    if (!got) {
      lines.push(`| (page) | ${width} | present | missing | ✗ |`);
      continue;
    }
    const fields = {
      status: [want.status, got.status],
      title: [want.title, got.title],
      description: [want.description, got.description],
      canonical: [path(want.canonical), path(got.canonical)],
      robots: [want.robots, got.robots],
      h1: [want.h1.join(" / "), got.h1.join(" / ")],
      wordCount: [want.wordCount, got.wordCount],
      imageCount: [want.imageCount, got.imageCount],
    };
    for (const [field, [a, b]] of Object.entries(fields)) {
      lines.push(
        `| ${field} | ${width} | ${a} | ${b} | ${a === b ? "✓" : "✗"} |`,
      );
    }
    for (const [label, a, b] of [
      ["words", want.words.split(" "), got.words.split(" ")],
      ["images", want.images, got.images],
    ]) {
      const missing = bagDiff(a, b);
      const added = bagDiff(b, a);
      if (missing.length || added.length) {
        extra.push(
          "",
          `**${width}px ${label}** missing: ${missing.join(", ") || "none"}; added: ${added.join(", ") || "none"}`,
        );
      }
    }
  }
  lines.push(...extra);
}

const report = new URL("report.md", dir);
await writeFile(report, `${lines.join("\n")}\n`);
console.log(lines.join("\n"));
