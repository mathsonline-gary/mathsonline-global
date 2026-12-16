// Snapshot pages of a site: SEO fields, H1s, word and image counts, and full-page screenshots at
// each width. Run against production for the baseline, and against this app to verify it:
// node scripts/wordpress/snapshot.mjs <base URL> <name> [/path,/path], written to .wordpress/<name>/.
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const [
  base = "https://www.mathsonline.co",
  name = "baseline",
  pathList = "/,/about",
] = process.argv.slice(2);
const paths = pathList.split(",");
const widths = [1440, 768, 390];
const outDir = new URL(`../../.wordpress/${name}/`, import.meta.url);

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const pages = {};

for (const path of paths) {
  const result = {};
  for (const width of widths) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const response = await page.goto(new URL(path, base).href, {
      waitUntil: "networkidle",
    });

    // Lazy images and entrance animations only render once scrolled into view.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 300));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForLoadState("networkidle");

    result[width] = await page.evaluate(() => {
      const meta = (selector) =>
        document.querySelector(selector)?.getAttribute("content") ?? null;
      const visible = (el) => {
        const rect = el.getBoundingClientRect();
        const style = getComputedStyle(el);
        return (
          rect.width > 0 &&
          rect.height > 0 &&
          style.visibility !== "hidden" &&
          style.opacity !== "0"
        );
      };
      // The header and footer were ported separately (#27); count only the page's own content.
      const content =
        document.querySelector('[data-elementor-type="wp-page"]') ??
        document.querySelector("main");
      const words = content.innerText.split(/\s+/).filter(Boolean);
      // Images by file, wherever the page draws them: <img>, backgrounds, ::before and ::after.
      // WordPress serves `name-300x200.jpg`, Astro `name.<hash>.webp`; both reduce to `name`.
      const urls = [...content.querySelectorAll("*")]
        .filter(visible)
        .flatMap((el) => [
          el.tagName === "IMG" ? el.currentSrc || el.src : "",
          ...[null, "::before", "::after"].flatMap((pseudo) => {
            const style = getComputedStyle(el, pseudo);
            return [style.backgroundImage, style.content];
          }),
        ])
        .flatMap((value) =>
          value.startsWith("http")
            ? [value]
            : [...value.matchAll(/url\("?([^")]+)"?\)/g)].map((m) => m[1]),
        );
      const images = [
        ...new Set(
          urls.map((url) =>
            decodeURIComponent(new URL(url, location.href).pathname)
              .split("/")
              .pop()
              .replace(/\.[a-z]+$/i, "")
              .replace(/\.[\w-]{8}(_\w+)?$/, "")
              .replace(/(-\d+x\d+|-scaled)+$/, ""),
          ),
        ),
      ].sort();

      return {
        title: document.title,
        description: meta('meta[name="description"]'),
        canonical:
          document.querySelector('link[rel="canonical"]')?.href ?? null,
        robots: meta('meta[name="robots"]'),
        h1: [...document.querySelectorAll("h1")]
          .filter(visible)
          .map((h1) => h1.innerText.replace(/\s+/g, " ").trim()),
        wordCount: words.length,
        imageCount: images.length,
        images,
        words: words.join(" "),
      };
    });
    result[width].status = response?.status() ?? null;

    const file = `${path === "/" ? "home" : path.slice(1)}-${width}.png`;
    await page.screenshot({
      path: new URL(file, outDir).pathname,
      fullPage: true,
    });
    await page.close();
  }
  pages[path] = result;
}

await browser.close();
await writeFile(
  new URL("snapshot.json", outDir),
  JSON.stringify({ base, takenAt: new Date().toISOString(), pages }, null, 2),
);
console.log(`Wrote ${new URL(".", outDir).pathname}`);
