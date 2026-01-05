import React from "react";
import "./DateRangeFilter.css";
import PropTypes from "prop-types";
/**
 * DateRangeFilter - A reusable date range picker component
 *
 * @param {Object} props
 * @param {string} props.fromDate - Start date value (YYYY-MM-DD)
 * @param {string} props.toDate - End date value (YYYY-MM-DD)
 * @param {(date: string) => void} props.onFromDateChange - From date change handler
 * @param {(date: string) => void} props.onToDateChange - To date change handler
 * @param {Object} [props.labels] - Custom labels for the inputs
 * @param {string} [props.labels.from] - Label for from date
 * @param {string} [props.labels.to] - Label for to date
 */
const DateRangeFilter = ({
 fromDate,
 toDate,
 onFromDateChange,
 onToDateChange,
 labels = {from: "From", to: "To"},
}) => {
 const handleFromDateChange = (e) => {
  const newFromDate = e.target.value;
  onFromDateChange(newFromDate);

  // If fromDate is cleared, also clear toDate
  if (!newFromDate) {
   onToDateChange("");
  } else if (toDate && toDate < newFromDate) {
   // If toDate is already set but is before the new fromDate, clear it
   onToDateChange("");
  }
 };

 return (
  <div className="date-range-filter">
   <div className="date-range-filter-group">
    <label>{labels.from}</label>
    <input
     type="date"
     value={fromDate}
     onChange={handleFromDateChange}
     className="date-range-filter-input"
    />
   </div>
   <div className="date-range-filter-group">
    <label>{labels.to}</label>
    <input
     type="date"
     value={toDate}
     onChange={(e) => onToDateChange(e.target.value)}
     className="date-range-filter-input"
     disabled={!fromDate}
     min={fromDate}
    />
   </div>
  </div>
 );
};

DateRangeFilter.propTypes = {
 fromDate: PropTypes.string,
 toDate: PropTypes.string,
 onFromDateChange: PropTypes.func.isRequired,
 onToDateChange: PropTypes.func.isRequired,
 labels: PropTypes.shape({
  from: PropTypes.string,
  to: PropTypes.string,
 }),
};
export default DateRangeFilter;
