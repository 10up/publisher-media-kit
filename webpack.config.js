const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );
const CopyWebpackPlugin = require( 'copy-webpack-plugin' );
const path = require( 'path' );

const fromRoot = ( file ) => path.resolve( process.cwd(), file );

// The plugin loads dist/js/*.js and dist/css/*.css (includes/core.php), and
// dist/blocks/*.js, .css and .asset.php (includes/blocks/block-editor/*/register.php).
module.exports = {
	...defaultConfig,
	entry: {
		'js/admin': fromRoot( 'assets/js/admin/admin.js' ),
		'js/frontend': fromRoot( 'assets/js/frontend/frontend.js' ),
		'js/shared': fromRoot( 'assets/js/shared/shared.js' ),
		'css/admin-style': fromRoot( 'assets/css/admin/admin-style.scss' ),
		'css/shared-style': fromRoot( 'assets/css/shared/shared-style.scss' ),
		// A source named style.scss would be split out to css/style-style.css.
		'css/style': fromRoot( 'assets/css/frontend/frontend.scss' ),
		'blocks/tabs-block': fromRoot(
			'includes/blocks/block-editor/tabs/register.js'
		),
		'blocks/tabs-item-block': fromRoot(
			'includes/blocks/block-editor/tabs-item/register.js'
		),
	},
	output: {
		...defaultConfig.output,
		path: fromRoot( 'dist' ),
	},
	plugins: [
		// Drop the RTL stylesheets, which the plugin doesn't enqueue.
		...defaultConfig.plugins.filter(
			( plugin ) => plugin.constructor.name !== 'RtlCssPlugin'
		),
		// Pages created with 1.2.0's patterns load their images from dist/images/.
		new CopyWebpackPlugin( {
			patterns: [
				{ from: fromRoot( 'assets/images' ), to: 'images' },
			],
		} ),
	],
};
