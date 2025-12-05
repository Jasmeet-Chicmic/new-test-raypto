import React from "react";
import PropTypes from "prop-types";
import "./CustomSelectDropdown.css";

/**
 * A reusable custom select dropdown component styled to match the game aesthetic.
 * Can be used for difficulty selection or any other dropdown needs in games.
 * 
 * @param {Object} props
 * @param {Array} props.options - Array of option objects with { value, label } structure
 * @param {string|number} props.value - Currently selected value
 * @param {Function} props.onChange - Callback function called with the new value when selection changes
 * @param {boolean} props.disabled - Whether the dropdown is disabled
 * @param {string} props.className - Additional CSS classes to apply
 */
const CustomSelectDropdown = ({
    options = [],
    value,
    onChange,
    disabled = false,
    className = "",
}) => {
    const handleChange = (e) => {
        const selectedValue = e.target.value;

        // Try to parse as number if the original value is a number
        const parsedValue = !isNaN(selectedValue) && typeof value === 'number'
            ? Number(selectedValue)
            : selectedValue;

        onChange(parsedValue);
    };

    return (
        <div className={`game-custom-select ${className}`}>
            <select
                value={value}
                onChange={handleChange}
                disabled={disabled}
                className="w-full"
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

CustomSelectDropdown.propTypes = {
    options: PropTypes.arrayOf(
        PropTypes.shape({
            value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
            label: PropTypes.string.isRequired,
        })
    ).isRequired,
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    onChange: PropTypes.func.isRequired,
    disabled: PropTypes.bool,
    className: PropTypes.string,
};

export default CustomSelectDropdown;
