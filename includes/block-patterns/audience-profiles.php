<?php
/**
 * Block pattern: Audience profiles in two columns.
 *
 * @package PublisherMediaKit
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

?>
<!-- wp:group {"align":"wide","className":"pmk-audience-profiles"} -->
<div class="wp-block-group alignwide pmk-audience-profiles"><!-- wp:heading {"textAlign":"center"} -->
<h2 class="wp-block-heading has-text-align-center">Audience Profiles</h2>
<!-- /wp:heading -->

<!-- wp:columns {"align":"wide"} -->
<div class="wp-block-columns alignwide"><!-- wp:column -->
<div class="wp-block-column"><!-- wp:image {"width":"53px","height":"auto","align":"center","className":"is-resized"} -->
<figure class="wp-block-image aligncenter is-resized" id="block-ad47cc21-f741-4805-a4d7-85e15762d9d9"><img src="<?php echo esc_url( PUBLISHER_MEDIA_KIT_URL ); ?>assets/images/icon-woman.png" alt="Female visitors" style="width:53px;height:auto"/></figure>
<!-- /wp:image -->

<!-- wp:paragraph {"style":{"typography":{"textAlign":"center"}}} -->
<p class="has-text-align-center" id="block-80c8c75b-6f07-4ca5-a041-fe48703c3e56">The average female visitor is<br><strong>38 years old</strong></p>
<!-- /wp:paragraph --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:image {"width":"57px","height":"auto","align":"center","className":"is-resized"} -->
<figure class="wp-block-image aligncenter is-resized" id="block-7db2072f-dbec-47c8-afdb-8e3c78404377"><img src="<?php echo esc_url( PUBLISHER_MEDIA_KIT_URL ); ?>assets/images/icon-man.png" alt="Male visitors" style="width:57px;height:auto"/></figure>
<!-- /wp:image -->

<!-- wp:paragraph {"style":{"typography":{"textAlign":"center"}}} -->
<p class="has-text-align-center" id="block-5faaca4c-38a7-4e2f-aee3-a7312df7cd8f">The average male visitor is<br><strong>52 years old</strong></p>
<!-- /wp:paragraph --></div>
<!-- /wp:column --></div>
<!-- /wp:columns --></div>
<!-- /wp:group -->
