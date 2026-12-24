<?php
/**
 * Gutenberg Blocks setup
 *
 * @package PublisherMediaKit\Blocks\Tabs
 */

namespace PublisherMediaKit\Blocks\Tabs;

use function PublisherMediaKit\Core\script_url;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register the block
 *
 * @return void
 */
function register() {
	$n = function ( $function_name ) {
		return __NAMESPACE__ . "\\$function_name";
	};

	// Switches the tabs on the front end. WordPress enqueues it where the block renders.
	wp_register_script(
		'publisher_media_kit_frontend',
		script_url( 'frontend', 'frontend' ),
		array(),
		PUBLISHER_MEDIA_KIT_VERSION,
		array(
			'in_footer' => true,
			'strategy'  => 'defer',
		)
	);

	register_block_type_from_metadata(
		PUBLISHER_MEDIA_KIT_BLOCKS_PATH . '/tabs', // this is the directory where the block.json is found.
		array(
			'render_callback'     => $n( 'render_tabs_block_callback' ),
			'view_script_handles' => array( 'publisher_media_kit_frontend' ),
		)
	);

	// Enqueue assets.
	add_action( 'enqueue_block_editor_assets', $n( 'enqueue_block_editor_assets' ) );
	add_action( 'enqueue_block_assets', $n( 'enqueue_block_assets' ) );
}

/**
 * Enqueue the block editor script.
 *
 * The script registers the block and is only needed where the block editor is loaded.
 *
 * @return void
 */
function enqueue_block_editor_assets() {
	$asset_file = include PUBLISHER_MEDIA_KIT_PATH . 'dist/blocks/tabs-block.asset.php';

	wp_enqueue_script(
		'publisher-media-kit-tabs-block',
		PUBLISHER_MEDIA_KIT_URL . 'dist/blocks/tabs-block.js',
		$asset_file['dependencies'],
		$asset_file['version'],
		true
	);

	/*
	 * WordPress 7.2 reads the inner blocks template from the block type settings and
	 * deprecates the `template` prop of InnerBlocks, which older versions still need.
	 */
	wp_add_inline_script(
		'publisher-media-kit-tabs-block',
		'window.publisherMediaKitTabs = ' . wp_json_encode(
			array(
				'hasBlockTypeTemplates' => is_wp_version_compatible( '7.2' ),
			)
		) . ';',
		'before'
	);
}

/**
 * Enqueue block assets for the front end and the editor canvas.
 *
 * @return void
 */
function enqueue_block_assets() {
	$asset_file = include PUBLISHER_MEDIA_KIT_PATH . 'dist/blocks/tabs-block.asset.php';

	wp_enqueue_style(
		'publisher-media-kit-tabs-block',
		PUBLISHER_MEDIA_KIT_URL . 'dist/blocks/tabs-block.css',
		array(),
		$asset_file['version']
	);
}

/**
 * Render callback method for the block
 *
 * @param array<string, mixed> $attributes The blocks attributes.
 * @param string               $content    Data returned from InnerBlocks.Content.
 * @param \WP_Block            $block      Block information such as context.
 *
 * @return string The rendered block markup.
 */
function render_tabs_block_callback( $attributes, $content, $block ) {

	$template_locations = array(
		'partials/blocks/tabs/markup.php',
		'templates/partials/blocks/tabs/markup.php',
	);
	ob_start();
	// Look for a template in the theme.
	if ( ! locate_template(
		$template_locations,
		true,
		false,
		array(
			'attributes' => $attributes,
			'content'    => $content,
			'block'      => $block,
		)
	) ) {
		// require the default template.
		if ( file_exists( PUBLISHER_MEDIA_KIT_BLOCKS_PATH . '/tabs/markup.php' ) ) {
			require PUBLISHER_MEDIA_KIT_BLOCKS_PATH . '/tabs/markup.php';
		}
	}
	return ob_get_clean();
}
