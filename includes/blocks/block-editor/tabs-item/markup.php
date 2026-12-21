<?php
/**
 * Markup for the Tabs Item block
 *
 * @var array<string, mixed> $attributes The block's attributes.
 * @var string               $content    The rendered inner blocks.
 *
 * @package PublisherMediaKit\Blocks
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( empty( $attributes['header'] ) ) {
	return;
}
?>
<div class="tab-content <?php echo esc_attr( $attributes['className'] ?? '' ); ?>" id="tab-item-<?php echo esc_attr( sanitize_title_with_dashes( $attributes['header'] ) ); ?>" role="tabpanel">
	<?php echo wp_kses_post( $content ); ?>
</div>
