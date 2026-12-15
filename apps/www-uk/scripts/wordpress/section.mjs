// Screenshot the section holding a heading on production and the local dev server, at 390, 768 and 1440: `node scripts/wordpress/section.mjs "<heading text>" <name>`.
import { chromium } from "playwright";
const [text, name] = process.argv.slice(2);
const b = await chromium.launch();
for (const [site, base] of [
  ["prod", "https://www.mathsonline.co/"],
  ["local", "http://127.0.0.1:3002/"],
])
  for (const w of [390, 768, 1440]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    await p.goto(base, { waitUntil: "networkidle" });
    for (let y = 0; y < 20000; y += 400) {
      await p.evaluate((y) => scrollTo(0, y), y);
      await p.waitForTimeout(40);
    }
    const h = p
      .locator(
        `h2:visible:has-text("${text}"), .elementor-heading-title:visible:has-text("${text}")`,
      )
      .first();
    await h.scrollIntoViewIfNeeded();
    await p.waitForTimeout(600);
    const box = await h.boundingBox();
    const top = box.y + (await p.evaluate(() => scrollY));
    await p.screenshot({
      path: `.wordpress/side/${name}-${site}-${w}.png`,
      fullPage: true,
      clip: {
        x: 0,
        y: Math.max(0, top - 120),
        width: w,
        height: w === 390 ? 3400 : 1300,
      },
    });
    await p.close();
  }
await b.close();
