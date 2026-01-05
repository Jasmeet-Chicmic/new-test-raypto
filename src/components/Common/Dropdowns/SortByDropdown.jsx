import React from "react";
import { StyleSortByDropdown } from "./styles";

const SortByDropdown = () => {
  return (
    <StyleSortByDropdown>
      <div className="dropdown-container">
        <div className="options-container">
          <div className="option active-option">Popular</div>
          <div className="option">New Releases</div>
          <div className="option">Alphabetical</div>
          <div className="option">Alphabetical Z-A</div>
          <div className="option">Prize Pool</div>
        </div>
      </div>
    </StyleSortByDropdown>
  );
};

export default SortByDropdown;
