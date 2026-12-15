<?php
// Read-only export of every published page and Elementor template, run through WP-CLI on staging.
// Every editor counts: a page built without Elementor has its body in `content`, not `elementor`.

$types = array_values(array_diff(get_post_types(['public' => true]), ['attachment']));
$types[] = 'elementor_library';

$ids = get_posts([
    'post_type' => $types,
    'post_status' => 'publish',
    'numberposts' => -1,
    'fields' => 'ids',
]);

$pages = [];
foreach ($ids as $id) {
    $post = get_post($id);

    // Every Yoast and Rank Math key, so the export holds whichever plugin the site runs. These are
    // the editor's overrides only: an empty one means the plugin's default, which the baseline shows.
    $seo = [];
    foreach (get_post_meta($id) as $key => $values) {
        if (str_starts_with($key, '_yoast_wpseo_') || str_starts_with($key, 'rank_math_')) {
            $seo[$key] = maybe_unserialize($values[0]);
        }
    }

    $elementor = get_post_meta($id, '_elementor_data', true);

    $pages[] = [
        'id' => $id,
        'type' => $post->post_type,
        'slug' => $post->post_name,
        'title' => $post->post_title,
        'url' => get_permalink($id),
        'template' => get_post_meta($id, '_wp_page_template', true),
        'elementor_template_type' => get_post_meta($id, '_elementor_template_type', true),
        'elementor_conditions' => get_post_meta($id, '_elementor_conditions', true),
        'seo' => (object) $seo,
        'content' => $post->post_content,
        'elementor' => $elementor ? json_decode($elementor, true) : null,
    ];
}

echo json_encode($pages, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
