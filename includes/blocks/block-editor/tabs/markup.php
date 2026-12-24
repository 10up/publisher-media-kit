<?php
/**
 * Markup for the Tabs block wrapper
 *
 * @var array<string, mixed> $attributes The block's attributes.
 * @var string               $content    The rendered inner blocks.
 *
 * @package PublisherMediaKit\Blocks
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

?>
<div class="tabs horizontal <?php echo esc_attr( $attributes['className'] ?? '' ); ?>">
	<!-- Tabs Placeholder -->
	<div class="tab-group">
		<?php echo wp_kses_post( $content ); ?>
	</div> <!-- /.tab-group -->
</div> <!-- /.tabs -->
