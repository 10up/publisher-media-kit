<?php
/**
 * Block pattern: Cover image with the page title.
 *
 * @package PublisherMediaKit
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

?>
<!-- wp:cover {"url":"<?php echo esc_url( PUBLISHER_MEDIA_KIT_URL ); ?>assets/images/cover-image.jpeg","dimRatio":50,"align":"full","className":"pmk-cover"} -->
<div class="wp-block-cover alignfull is-light pmk-cover"><span aria-hidden="true" class="wp-block-cover__background has-background-dim"></span><img class="wp-block-cover__image-background" alt="" src="<?php echo esc_url( PUBLISHER_MEDIA_KIT_URL ); ?>assets/images/cover-image.jpeg" data-object-fit="cover"/><div class="wp-block-cover__inner-container"><!-- wp:heading {"textAlign":"center","level":1} -->
<h1 class="wp-block-heading has-text-align-center">Media Kit</h1>
<!-- /wp:heading -->

<!-- wp:paragraph {"style":{"typography":{"textAlign":"center"}}} -->
<p class="has-text-align-center">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer dui<br>tortor, porttitor ut enim non, iaculis sagittis dolor.</p>
<!-- /wp:paragraph -->

<!-- wp:buttons {"layout":{"type":"flex","justifyContent":"center","orientation":"horizontal"}} -->
<div class="wp-block-buttons"><!-- wp:button {"className":"pmk-button is-style-fill"} -->
<div class="wp-block-button pmk-button is-style-fill"><a class="wp-block-button__link wp-element-button">CONTACT US</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div></div>
<!-- /wp:cover -->
