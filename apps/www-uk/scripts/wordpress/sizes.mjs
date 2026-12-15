// Prints each visible heading, paragraph and link on a page with its font, size and position, at 390, 768 and 1440: `node scripts/wordpress/sizes.mjs <url>`.
import { chromium } from "playwright";
const b = await chromium.launch();
for (const w of [390, 768, 1440]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } });
  await p.goto(process.argv[2], { waitUntil: "networkidle" });
  const rows = await p.evaluate(() => {
    const seen = new Set(),
      out = [];
    for (const el of document.querySelectorAll(
      "main h1,main h2,main h3,main h4,main p,main li,main a,main blockquote, [data-elementor-type=wp-page] :is(h1,h2,h3,h4,p,a,li,.elementor-heading-title)",
    )) {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      const t = el.innerText.trim().replace(/\s+/g, " ").slice(0, 28);
      if (!t || seen.has(t)) continue;
      seen.add(t);
      const s = getComputedStyle(el);
      if (s.visibility === "hidden") continue;
      out.push(
        `${String(Math.round(r.top + scrollY)).padStart(5)} ${String(Math.round(r.left)).padStart(4)}+${String(Math.round(r.width)).padEnd(4)} ${s.fontSize.padEnd(6)} ${s.fontWeight} lh${s.lineHeight.padEnd(7)} ${s.fontFamily.split(",")[0].slice(0, 12).padEnd(12)} ${t}`,
      );
    }
    return out.sort((a, b) => parseInt(a) - parseInt(b));
  });
  console.log(`== ${w}`);
  console.log(rows.join("\n"));
  await p.close();
}
await b.close();
