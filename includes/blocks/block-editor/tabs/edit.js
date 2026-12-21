/**
 * External dependencies
 */
import classnames from 'classnames';

/**
 * Wordpress dependencies
 */

import { createBlock } from '@wordpress/blocks';
import { compose, ifCondition } from '@wordpress/compose';
import { useState, useEffect, useRef, Fragment } from '@wordpress/element';
import { withSelect, withDispatch } from '@wordpress/data';
import { Button, NavigableMenu } from '@wordpress/components';
import { InnerBlocks, RichText, useBlockProps } from '@wordpress/block-editor';
import { decodeEntities } from '@wordpress/html-entities';
import { __ } from '@wordpress/i18n';
import { plus } from '@wordpress/icons';

/**
 * Internal dependencies
 */
import createFilterableComponent from '../../utils/createFilterableComponent';
import { editPropsShape } from './props-shape';
import TEMPLATE from './template';

import './editor.scss';

const FilterableTabsHeader = createFilterableComponent( 'tenup.tabs.header' );
const FilterableTabsFooter = createFilterableComponent( 'tenup.tabs.footer' );

/*
 * WordPress 7.2 reads the inner blocks template from the block type settings and
 * deprecates the `template` and `templateInsertUpdatesSelection` props of
 * `InnerBlocks`. Older versions still need the props.
 */
const LEGACY_TEMPLATE_PROPS = window.publisherMediaKitTabs
	?.hasBlockTypeTemplates
	? {}
	: { template: TEMPLATE, templateInsertUpdatesSelection: true };

const TabsEdit = ( props ) => {
	const {
		attributes: { tabsTitle },
		setAttributes,
		isSelected,
		clientId,
		block,
		selectBlock,
		insertBlock,
		removeBlock,
		activeClass = 'is-active',
	} = props;
	const { innerBlocks } = block;
	const [ tabCount, setTabCount ] = useState( innerBlocks.length );
	const [ editTab, setEditTab ] = useState( '' );
	const wrapperRef = useRef();

	const blockProps = useBlockProps( {
		ref: wrapperRef,
		className: classnames( { 'is-tab-editing': editTab } ),
	} );

	const classes = classnames( {
		border: ! isSelected,
		'components-tab-panel__tabs-item-is-editing': editTab,
	} );

	/**
	 * Get the wrapper element of a block.
	 *
	 * The editor canvas is an iframe, so the element has to be looked up in the
	 * document that owns this block and not in the global `document`.
	 *
	 * @param {string} blockClientId The client ID of the block.
	 * @return {HTMLElement|null} The wrapper element, if it is rendered.
	 */
	const getBlockElement = ( blockClientId ) => {
		const { ownerDocument } = wrapperRef.current || {};

		return ownerDocument
			? ownerDocument.getElementById( `block-${ blockClientId }` )
			: null;
	};

	useEffect( () => {
		// eslint-disable-next-line prettier/prettier
		const firstBlock = innerBlocks.length > 0 ? innerBlocks[0].clientId : null;

		// When last tab item is deleted
		if ( innerBlocks.length < 1 && tabCount > innerBlocks.length ) {
			removeBlock( clientId );
		}

		// Action when tab is deleted
		if ( innerBlocks.length > 0 && tabCount > innerBlocks.length ) {
			selectBlock( firstBlock );

			// reset count
			setTabCount( innerBlocks.length );
		}

		// Hacky but required in order to select which is the innerblocks assigned to header
		if ( editTab ) {
			const editTabElement = getBlockElement( editTab );

			if ( editTabElement ) {
				editTabElement.setAttribute( 'data-is-tab-header-editing', 1 );
			}
		}
	}, [
		selectBlock,
		clientId,
		tabCount,
		setTabCount,
		editTab,
		block,
		innerBlocks,
		removeBlock,
		activeClass,
	] );

	/**
	 * Hacky solution to positioning the tab header in the correct place
	 */
	useEffect( () => {
		const wrapper = wrapperRef.current;

		if ( ! wrapper ) {
			return;
		}

		innerBlocks.forEach( ( innerBlock ) => {
			const tabHeader = wrapper.querySelector(
				`.tab-header[data-tab-block="${ innerBlock.clientId }"]`
			);
			const tabHeaderButton = wrapper.querySelector(
				`.components-tab-panel__tabs-item[data-tab-block="${ innerBlock.clientId }"]`
			);

			if ( ! tabHeader || ! tabHeaderButton ) {
				return;
			}

			const { width } = tabHeaderButton.getBoundingClientRect();

			tabHeader.style.left = `${ tabHeaderButton.offsetLeft }px`;
			tabHeader.style.width = `${ width - 2 }px`;
			tabHeader.style.top = '-58px';
		} );
	} );

	const onSelect = ( tabName ) => {
		// Set selected tab
		setEditTab( tabName );
		selectBlock( tabName );
	};

	const resetEditing = () => {
		if ( ! wrapperRef.current ) {
			return;
		}

		wrapperRef.current
			.querySelectorAll(
				':scope > .wp-block-tenup-tabs .wp-block[data-is-tab-header-editing]'
			)
			.forEach( ( tabElement ) =>
				tabElement.removeAttribute( 'data-is-tab-header-editing' )
			);
	};

	const tabPanels = innerBlocks.map( ( innerBlock ) => {
		const { attributes, clientId: tabClientId } = innerBlock;
		const { header } = attributes;
		return (
			<Fragment key={ tabClientId }>
				<Button
					orientation="horizontal"
					data-tab-block={ tabClientId }
					className={ classnames(
						'tab-item',
						{ untitled: ! header },
						'components-tab-panel__tabs-item'
					) }
					label={
						header || __( 'Tab Header', 'publisher-media-kit' )
					}
					onClick={ () => {
						resetEditing();
						onSelect( tabClientId );

						const tabElement = getBlockElement( tabClientId );

						if ( tabElement ) {
							tabElement.setAttribute(
								'data-is-tab-header-editing',
								1
							);
						}
					} }
				>
					{ decodeEntities( header ) ||
						__( 'Tab Header', 'publisher-media-kit' ) }
				</Button>
			</Fragment>
		);
	} );

	return (
		<div { ...blockProps }>
			<div
				className={ `wp-block-tenup-tabs ${ classes } tabs-horizontal` }
			>
				<FilterableTabsHeader blockProps={ props } />
				<div className="tab-control">
					<div className="tabs-header">
						<RichText
							tagName="h2"
							className="tab-title"
							onChange={ ( newTitle ) =>
								setAttributes( { tabsTitle: newTitle } )
							}
							value={ tabsTitle }
						/>
						<NavigableMenu
							stopNavigationEvents
							eventToOffset={ () => {
								return false;
							} }
							role="tablist"
							orientation="horizontal"
							className="components-tab-panel__tabs tab-list"
						>
							{ tabPanels }
							<Button
								className="add-tab-button"
								icon={ plus }
								label={ __(
									'Add New Tab',
									'publisher-media-kit'
								) }
								onClick={ () => {
									const created = createBlock(
										'tenup/tabs-item',
										{
											header: '',
										},
										[ createBlock( 'core/paragraph' ) ]
									);
									insertBlock( created, undefined, clientId );
									resetEditing();
									onSelect( created.clientId );
								} }
							/>
						</NavigableMenu>
					</div>
				</div>
				<div className="tab-group">
					<InnerBlocks
						orientation="horizontal"
						allowedBlocks={ [ 'tenup/tabs-item' ] }
						__experimentalCaptureToolbars
						{ ...LEGACY_TEMPLATE_PROPS }
					/>
				</div>
				<FilterableTabsFooter blockProps={ props } />
			</div>
		</div>
	);
};

TabsEdit.propTypes = {
	...editPropsShape,
};

export default compose(
	withSelect( ( select, { clientId } ) => {
		const { getBlock } = select( 'core/block-editor' );

		return {
			block: getBlock( clientId ),
		};
	} ),
	withDispatch( ( dispatch ) => {
		const { selectBlock, insertBlock, removeBlock } =
			dispatch( 'core/block-editor' );
		return {
			selectBlock: ( id ) => selectBlock( id ),
			insertBlock,
			removeBlock,
		};
	} ),
	ifCondition( ( { block } ) => {
		return block && block.innerBlocks;
	} )
)( TabsEdit );
