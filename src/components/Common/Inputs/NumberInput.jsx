import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";

const NumberInput = ({
    value,
    onChange,
    min,
    max,
    step = "0.01",
    disabled = false,
    className = "",
}) => {
    // Internal state to handle display value
    const [inputValue, setInputValue] = useState(value?.toString() || "0");

    // Sync internal state with external value
    useEffect(() => {
        if (value !== undefined && value !== null && value !== "") {
            setInputValue(value.toString());
        } else {
            setInputValue("0");
        }
    }, [value]);

    const handleChange = (event) => {
        let newValue = event.target.value;

        // Handle empty string - allow it during typing
        if (newValue === "") {
            setInputValue("");
            return;
        }

        // Remove leading zeros (except for "0." pattern)
        if (newValue.length > 1 && newValue.startsWith("0") && newValue[1] !== ".") {
            newValue = newValue.substring(1);
        }

        const numValue = parseFloat(newValue);

        // Validate against min/max if provided
        if (!isNaN(numValue)) {
            if (min !== undefined && numValue < min) {
                return;
            }
            if (max !== undefined && numValue > max) {
                return;
            }
        }

        setInputValue(newValue);
        onChange({
            ...event,
            target: {
                ...event.target,
                value: newValue
            }
        });
    };

    const handleBlur = (event) => {
        // If empty on blur, set to 0
        if (inputValue === "" || inputValue === null || inputValue === undefined) {
            setInputValue("0");
            onChange({
                ...event,
                target: {
                    ...event.target,
                    value: "0"
                }
            });
        }
    };

    return (
        <input
            className={className}
            type="number"
            value={inputValue}
            min={min}
            max={max}
            step={step}
            disabled={disabled}
            onChange={handleChange}
            onBlur={handleBlur}
        />
    );
};

NumberInput.propTypes = {
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    onChange: PropTypes.func.isRequired,
    min: PropTypes.number,
    max: PropTypes.number,
    step: PropTypes.string,
    disabled: PropTypes.bool,
    className: PropTypes.string,
};

export default NumberInput;
