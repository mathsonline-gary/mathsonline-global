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
