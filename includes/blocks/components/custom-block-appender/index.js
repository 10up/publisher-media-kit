/* eslint-disable react/require-default-props -- Defaults are set with default parameters, React deprecated defaultProps on function components. */
/**
 * External dependencies
 */
import PropTypes from 'prop-types';

/**
 * WordPress dependencies
 */
import { Inserter } from '@wordpress/block-editor';
import { Button } from '@wordpress/components';
import { plus } from '@wordpress/icons';

/**
 * CustomBlockAppender.
 *
 * Provide a Button component to trigger the inserter.
 * Any undocumented props are spread onto the Button component.
 *
 * @param {object} props              All props sent to this component.
 * @param {string} props.rootClientId Client ID of the block where this is being used.
 * @param {string} [props.buttonText] Text to display in the Button.
 * @param {string|object} [props.icon] The icon to use. Defaults to an SVG icon, Dashicons are not loaded in the editor canvas.
 * @param {string} [props.label]      The label of the Button.
 * @returns {Function} The component.
 */
const CustomBlockAppender = ({
	rootClientId,
	buttonText = '',
	icon = plus,
	label = '',
	...buttonProps
}) => {
	return (
		<Inserter
			isAppender
			rootClientId={rootClientId}
			renderToggle={({ onToggle, disabled }) => (
				<Button
					onClick={onToggle}
					disabled={disabled}
					icon={icon}
					label={label}
					{...buttonProps}
				>
					{buttonText}
				</Button>
			)}
		/>
	);
};

CustomBlockAppender.propTypes = {
	rootClientId: PropTypes.string.isRequired,
	buttonText: PropTypes.string,
	label: PropTypes.string,
	icon: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
};

export default CustomBlockAppender;
