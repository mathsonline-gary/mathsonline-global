// Fails on any version range in a manifest or the catalog: every version is exact (see
// "Dependencies" in .claude/CLAUDE.md). `pnpm add` honours `savePrefix: ""`, but tools that write
// package.json themselves (`shadcn add`, `astro add`) write `^`.
import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";

const EXACT = /^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/;
const allowed = (spec) =>
  EXACT.test(spec) || spec === "catalog:" || spec.startsWith("workspace:");

assert(["1.2.3", "1.0.0-rc.1", "catalog:", "workspace:*"].every(allowed));
assert(!["^1.2.3", "~1.2.3", ">=1.0.0", "1.x", "*", "latest"].some(allowed));

const ranges = [];

const FIELDS = [
  "dependencies",
  "devDependencies",
  "peerDependencies",
  "optionalDependencies",
];
for (const file of globSync([
  "package.json",
  "apps/*/package.json",
  "packages/*/package.json",
])) {
  const manifest = JSON.parse(readFileSync(file, "utf8"));
  for (const field of FIELDS) {
    for (const [name, spec] of Object.entries(manifest[field] ?? {})) {
      if (!allowed(spec)) ranges.push(`${file} ${field}: ${name} ${spec}`);
    }
  }
}

// The catalog is the indented `name: version` lines under the top-level `catalog:` key.
const workspace = readFileSync("pnpm-workspace.yaml", "utf8");
const catalog = workspace.split(/^catalog:\n/m)[1]?.split(/^\S/m)[0] ?? "";
for (const line of catalog.split("\n")) {
  const entry = line.match(/^\s+("[^"]+"|[^\s#"][^:]*):\s*(\S+)/);
  if (entry && !EXACT.test(entry[2]))
    ranges.push(`pnpm-workspace.yaml catalog: ${entry[1]} ${entry[2]}`);
}
assert(catalog.includes("react:"), "found no catalog in pnpm-workspace.yaml");

if (ranges.length > 0) {
  console.error(
    `Every version is exact; these are ranges:\n  ${ranges.join("\n  ")}`,
  );
  process.exit(1);
}
