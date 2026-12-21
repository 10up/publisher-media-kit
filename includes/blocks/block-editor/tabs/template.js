/**
 * Default inner blocks for a newly inserted Tabs block.
 *
 * WordPress 7.2+ reads this from the block type settings. Older versions
 * receive it through the `template` prop of `InnerBlocks`.
 */
const TEMPLATE = [
	[ 'tenup/tabs-item', { header: '' }, [ [ 'core/paragraph', {} ] ] ],
];

export default TEMPLATE;
