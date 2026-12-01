<?php
/**
 * Gutenberg Blocks setup
 *
 * @package PublisherMediaKit\Blocks\Tabs
 */

namespace PublisherMediaKit\Blocks\Tabs;

/**
 * Register the block
 */
function register() {
	$n = function ( $function_name ) {
		return __NAMESPACE__ . "\\$function_name";
	};

	if ( function_exists( 'register_block_type_from_metadata' ) ) {
		register_block_type_from_metadata(
			PUBLISHER_MEDIA_KIT_PATH . 'dist/blocks/block-editor/tabs', // this is the directory where the block.json is found.
			[
				'render_callback' => $n( 'render_tabs_block_callback' ),
			]
		);
	}

	add_action( 'enqueue_block_editor_assets', $n( 'enqueue_block_editor_assets' ) );
}

/**
 * Add data the block editor script needs.
 */
function enqueue_block_editor_assets() {
	/*
	 * WordPress 7.2 reads the inner blocks template from the block type settings and
	 * deprecates the `template` prop of InnerBlocks, which older versions still need.
	 */
	wp_add_inline_script(
		'tenup-tabs-editor-script',
		'window.publisherMediaKitTabs = ' . wp_json_encode(
			[
				'hasBlockTypeTemplates' => is_wp_version_compatible( '7.2' ),
			]
		) . ';',
		'before'
	);
}

/**
 * Render callback method for the block
 *
 * @param array  $attributes The blocks attributes
 * @param string $content    Data returned from InnerBlocks.Content
 * @param array  $block      Block information such as context.
 *
 * @return string The rendered block markup.
 */
function render_tabs_block_callback( $attributes, $content, $block ) {

	$template_locations = [
		'partials/blocks/tabs/markup.php',
		'templates/partials/blocks/tabs/markup.php',
	];
	ob_start();
	// Look for a template in the theme.
	if ( ! locate_template(
		$template_locations,
		true,
		false,
		[
			'attributes' => $attributes,
			'content'    => $content,
			'block'      => $block,
		]
	) ) {
		// require the default template.
		if ( file_exists( PUBLISHER_MEDIA_KIT_BLOCKS_PATH . '/tabs/markup.php' ) ) {
			require PUBLISHER_MEDIA_KIT_BLOCKS_PATH . '/tabs/markup.php';
		}
	}
	return ob_get_clean();
}
