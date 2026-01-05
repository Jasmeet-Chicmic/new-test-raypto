import React, { useState, useRef, useEffect } from "react";
import { StyledNumberDropdown } from "./styles";
import PropTypes from "prop-types";
const NumberDropdown = ({ defaultValue = 6, min = 1, max = 10, onChange }) => {
  const [selectedValue, setSelectedValue] = useState(defaultValue);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const options = Array.from({ length: max - min + 1 }, (_, i) => min + i);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (value) => {
    setSelectedValue(value);
    setIsOpen(false);
    if (onChange) {
      onChange(value);
    }
  };

  return (
    <StyledNumberDropdown className="number-dropdown !hidden lg:block" ref={dropdownRef}>
      <button
        type="button"
        className="dropdown-button"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="dropdown-value">{selectedValue}</span>
        <span className={`dropdown-caret ${isOpen ? "open" : ""}`}>▼</span>
      </button>

      {isOpen && (
        <div className="dropdown-menu">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              className={`dropdown-option ${
                option === selectedValue ? "active" : ""
              }`}
              onClick={() => handleSelect(option)}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </StyledNumberDropdown>
  );
};

NumberDropdown.propTypes = {
 defaultValue: PropTypes.number,
 min: PropTypes.number,
 max: PropTypes.number,
 onChange: PropTypes.func,
};
export default NumberDropdown;

