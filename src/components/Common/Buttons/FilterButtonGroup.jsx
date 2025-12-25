import PropTypes from "prop-types";
import React, {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {StyledFilterButtonGroup} from "./styles";
import {BET_FILTERS} from "../../../constants/constants";

const FilterButtonGroup = ({
 options,
 onOptionChange,
 activeOption: controlledActiveOption,
}) => {
 const {t} = useTranslation();

 // Map BET_FILTERS constants to translation keys
 const getFilterLabel = (option) => {
  switch (option) {
   case BET_FILTERS.MY_BETS:
    return t("common.betFilters.myBets");
   case BET_FILTERS.ALL_BETS:
    return t("common.betFilters.allBets");
   case BET_FILTERS.BIG_WINS:
    return t("common.betFilters.bigWins");
   default:
    return option; // Fallback to original value
  }
 };

 // Use controlled activeOption if provided, otherwise use internal state
 const [internalActiveOption, setInternalActiveOption] = useState(options[0]);
 const activeOption =
  controlledActiveOption !== undefined
   ? controlledActiveOption
   : internalActiveOption;

 useEffect(() => {
  // Only trigger callback if we're using internal state
  if (controlledActiveOption === undefined) {
   onOptionChange(internalActiveOption);
  }
 }, [internalActiveOption, onOptionChange, controlledActiveOption]);

 const handleOptionChange = (option) => {
  if (controlledActiveOption !== undefined) {
   // Controlled mode: just call the callback
   onOptionChange(option);
  } else {
   // Uncontrolled mode: update internal state
   setInternalActiveOption(option);
  }
 };

 return (
  <StyledFilterButtonGroup>
   <div className="btn-container">
    {options.map((option, index) => (
     <button
      key={index}
      className={`button ${option === activeOption ? "btn-active" : ""}`}
      onClick={() => handleOptionChange(option)}
     >
      {getFilterLabel(option)}
     </button>
    ))}
   </div>
  </StyledFilterButtonGroup>
 );
};

FilterButtonGroup.propTypes = {
 options: PropTypes.arrayOf(PropTypes.string).isRequired,
 activeClass: PropTypes.string.isRequired,
 inactiveClass: PropTypes.string.isRequired,
 onOptionChange: PropTypes.func.isRequired, // Callback for option change
 activeOption: PropTypes.string, // Optional controlled active option
};

export default FilterButtonGroup;
