/**
 * Wordpress dependencies
 */

import { __ } from '@wordpress/i18n';
import { InnerBlocks, RichText, useBlockProps } from '@wordpress/block-editor';
import { compose } from '@wordpress/compose';
import { withSelect } from '@wordpress/data';
import { applyFilters } from '@wordpress/hooks';
import { decodeEntities } from '@wordpress/html-entities';

/**
 * Internal dependencies
 */
import CustomBlockAppender from '../../components/custom-block-appender';
import createFilterableComponent from '../../utils/createFilterableComponent';
import { editPropsShape } from './props-shape';

const FilterableTabsItemHeader = createFilterableComponent(
	'tenup.tabsItem.header'
);
const FilterableTabsItemFooter = createFilterableComponent(
	'tenup.tabsItem.footer'
);

const TabsItemEdit = ( props ) => {
	const {
		isSelected,
		hasSelectedInnerBlock,
		setAttributes,
		clientId,
		position,
		name,
		attributes: { header },
	} = props;

	const blockProps = useBlockProps();
	const classes =
		isSelected || hasSelectedInnerBlock()
			? 'tab-content is-active'
			: 'tab-content';

	return (
		<div { ...blockProps }>
			<FilterableTabsItemHeader blockProps={ props } />
			<div className={ classes }>
				<div
					data-tab-block={ clientId }
					className={ `tab-header orientation-horizontal position-${ position }` }
				>
					{ /* The reason we don't have the RichText field in the parent block is so that when you are editing tab header text you are selecting
					the child block. */ }
					<RichText
						tagName="div"
						value={ header }
						placeholder={ __(
							'Tab Header',
							'publisher-media-kit'
						) }
						onChange={ ( newHeader ) => {
							// eslint-disable-next-line prettier/prettier
							setAttributes({ header: decodeEntities(newHeader).replace( /<\/?[a-z][^>]*?>/gi, ' ' ) });
						} }
						allowedFormats={ [] }
					/>
				</div>

				<InnerBlocks
					__experimentalCaptureToolbars
					allowedBlocks={ applyFilters(
						'tenup.tabs.allowedBlocks',
						true,
						name
					) }
					renderAppender={ () => (
						<CustomBlockAppender
							className="tabs-item-appender"
							rootClientId={ clientId }
							isTertiary
							showTooltip
							label={ __(
								'Insert Tab Content',
								'publisher-media-kit'
							) }
						/>
					) }
				/>
			</div>
			<FilterableTabsItemFooter blockProps={ props } />
		</div>
	);
};

TabsItemEdit.propTypes = {
	...editPropsShape,
};
export default compose(
	withSelect( ( select, { clientId } ) => {
		const { hasSelectedInnerBlock, getBlockParents, getBlock } =
			select( 'core/block-editor' );

		const parentBlockIds = getBlockParents( clientId );
		const parentBlockId = parentBlockIds[ parentBlockIds.length - 1 ];

		const parentBlock = getBlock( parentBlockId );

		let position = 0;

		parentBlock.innerBlocks.forEach( ( parentInnerBlock, key ) => {
			if ( parentInnerBlock.clientId === clientId ) {
				position = key;
			}
		} );

		return {
			position,
			hasSelectedInnerBlock,
		};
	} )
)( TabsItemEdit );
