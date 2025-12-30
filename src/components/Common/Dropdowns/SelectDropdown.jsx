import {useState, useRef, useEffect} from "react";
import PropTypes from "prop-types";
import {ChevronDown} from "lucide-react";
import "./SelectDropdown.css";

/**
 * SelectDropdown - A reusable custom dropdown component with modal-style menu
 *
 * @param {Object} props
 * @param {Array} props.options - Array of option objects with { value, label } structure
 * @param {string|number} props.value - Currently selected value
 * @param {Function} props.onChange - Callback function called with the new value when selection changes
 * @param {string} props.placeholder - Placeholder text when no value is selected
 * @param {string} props.label - Optional label text above the dropdown
 * @param {boolean} props.disabled - Whether the dropdown is disabled
 * @param {boolean} props.isLoading - Whether the dropdown is in loading state
 * @param {string} props.className - Additional CSS classes to apply to the container
 * @param {string} props.size - Size variant: 'sm', 'md', 'lg'
 */
const SelectDropdown = ({
 options = [],
 value,
 onChange,
 placeholder = "Select an option",
 label,
 disabled = false,
 isLoading = false,
 className = "",
 size = "md",
}) => {
 const [isOpen, setIsOpen] = useState(false);
 const dropdownRef = useRef(null);

 // Handle click outside to close dropdown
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

 // Handle escape key to close dropdown
 useEffect(() => {
  const handleEscKey = (event) => {
   if (event.key === "Escape") {
    setIsOpen(false);
   }
  };

  if (isOpen) {
   document.addEventListener("keydown", handleEscKey);
  }

  return () => {
   document.removeEventListener("keydown", handleEscKey);
  };
 }, [isOpen]);

 const handleOptionSelect = (optionValue) => {
  onChange(optionValue);
  setIsOpen(false);
 };

 const getSelectedLabel = () => {
  const selectedOption = options.find((opt) => opt.value === value);
  return selectedOption?.label || placeholder;
 };

 const isDisabled = disabled || isLoading;

 return (
  <div className={`select-dropdown-container ${className}`} ref={dropdownRef}>
   {label && <label className="select-dropdown-label">{label}</label>}
   <div className={`select-dropdown select-dropdown--${size}`}>
    <button
     type="button"
     className={`select-dropdown-trigger ${isOpen ? "open" : ""} ${
      value ? "has-value" : ""
     }`}
     onClick={() => !isDisabled && setIsOpen(!isOpen)}
     disabled={isDisabled}
     aria-haspopup="listbox"
     aria-expanded={isOpen}
    >
     <span className={value ? "selected-text" : "placeholder-text"}>
      {getSelectedLabel()}
     </span>
     {isLoading ? (
      <div className="select-dropdown-spinner" />
     ) : (
      <ChevronDown
       size={18}
       className={`dropdown-chevron ${isOpen ? "rotated" : ""}`}
      />
     )}
    </button>

    {isOpen && (
     <div className="select-dropdown-menu" role="listbox">
      {options.length === 0 ? (
       <div className="select-dropdown-empty">No options available</div>
      ) : (
       options.map((option) => (
        <button
         key={option.value}
         type="button"
         className={`select-dropdown-item ${
          value === option.value ? "selected" : ""
         }`}
         onClick={() => handleOptionSelect(option.value)}
         role="option"
         aria-selected={value === option.value}
        >
         {option.label}
        </button>
       ))
      )}
     </div>
    )}
   </div>
  </div>
 );
};

SelectDropdown.propTypes = {
 options: PropTypes.arrayOf(
  PropTypes.shape({
   value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
   label: PropTypes.string.isRequired,
  })
 ).isRequired,
 value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
 onChange: PropTypes.func.isRequired,
 placeholder: PropTypes.string,
 label: PropTypes.string,
 disabled: PropTypes.bool,
 isLoading: PropTypes.bool,
 className: PropTypes.string,
 size: PropTypes.oneOf(["sm", "md", "lg"]),
};

export default SelectDropdown;
