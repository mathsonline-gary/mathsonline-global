# scripts/wordpress

One-off tools for migrating the UK WordPress site into this app (issue #32). Everything they write
goes to `../../.wordpress/`, which git ignores. Delete this directory, and any dependency added for
it, once the migration is done.

## Export from staging

Read-only commands only: no `search-replace`, `flush-css` or plugin updates. Check that staging's
database was synced from production recently. From `apps/www-uk`, with a `@staging` WP-CLI alias:

```bash
mkdir -p .wordpress
wp @staging plugin list --format=csv > .wordpress/plugins.csv
wp @staging post list --post_type=page --post_status=publish --fields=ID,post_name,post_title,url --format=csv > .wordpress/content.csv
wp @staging post list --post_type=elementor_library --fields=ID,post_title,post_status --format=csv > .wordpress/elementor-templates.csv
wp @staging eval-file - --skip-plugins < scripts/wordpress/export.php > .wordpress/export.json
```

`--skip-plugins` keeps Elementor's PHP 8.3 warnings out of the JSON; the script reads post meta only.

## Baseline and verify

Snapshot a site's pages (`/` and `/about` unless a comma-separated list of paths follows the name): status, title, description, canonical, robots, H1s,
visible words and the image files drawn, plus full-page screenshots at 1440, 768 and 390. The
baseline comes from production; staging stands in only while production is not reachable.

```bash
pnpm exec playwright install chromium   # once
node scripts/wordpress/snapshot.mjs https://www.mathsonline.co baseline
pnpm build && pnpm exec astro preview --port 3002 &   # build needs API_URL set; the pages never call it
node scripts/wordpress/snapshot.mjs http://localhost:3002 local
node scripts/wordpress/verify.mjs baseline local   # writes .wordpress/report.md
```

For other pages, pass the WordPress paths to both snapshots; this app's redirects from the
WordPress slugs to its own routes keep the two snapshots' keys the same:

```bash
node scripts/wordpress/snapshot.mjs https://www.mathsonline.co baseline-rest /faq,/contact
node scripts/wordpress/snapshot.mjs http://localhost:3002 local-rest /faq,/contact
node scripts/wordpress/verify.mjs baseline-rest local-rest
```

Words and images are compared as lists, so the report names what a port dropped or added, not only
how many. Counts at 390 and 768 run higher on WordPress: its mobile testimonial slider clones its
slides, and some sections exist twice, once per breakpoint.
