import React from "react";
import {Search, X} from "lucide-react";

/**
 * SearchFilter - A reusable search input component
 *
 * @param {Object} props
 * @param {string} props.value - Current search value
 * @param {(value: string) => void} props.onChange - Change handler
 * @param {string} [props.placeholder] - Input placeholder
 * @param {string} [props.className] - Additional CSS class for the wrapper
 */
const SearchFilter = ({value, onChange, placeholder, className = ""}) => {
 return (
  <>
  <div className="referral-filter flex flex-col gap-1 flex-1">
    <div className="referral-filter-label">Search</div>
    <div className={`referral-filter-search w-full flex-1 ${className}`}>
    <Search size={16} className="referral-filter-search-icon" />
    <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="referral-filter-input"
    />
    {value && (
        <button
        type="button"
        className="referral-filter-clear-btn"
        onClick={() => onChange("")}
        >
        <X size={14} />
        </button>
    )}
    </div>
  </div>
  </>
 );
};

export default SearchFilter;
