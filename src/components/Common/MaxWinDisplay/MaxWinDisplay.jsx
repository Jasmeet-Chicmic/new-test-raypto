import React from "react";
import PropTypes from "prop-types";

/**
 * A reusable Max Win display component used across all casino games.
 * Displays formatted text with a highlighted amount.
 * 
 * @param {Object} props
 * @param {string} props.label - The label text (e.g., "Max Win")
 * @param {string|number} props.amount - The amount to display
 * @param {string} props.className - Additional CSS classes
 */
const MaxWinDisplay = ({ label = "Max Win", amount, className = "" }) => {
    // Format the amount with commas
    const formattedAmount = typeof amount === 'number'
        ? `$${amount.toLocaleString()}`
        : amount;

    return (
        <div className={`mine-button-bx w-full ${className}`}>
            <p className="font-semibold">
                {label}: <span className="text-[#7AC753]">{formattedAmount}</span>
            </p>
        </div>
    );
};

MaxWinDisplay.propTypes = {
    label: PropTypes.string,
    amount: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    className: PropTypes.string,
};

export default MaxWinDisplay;
