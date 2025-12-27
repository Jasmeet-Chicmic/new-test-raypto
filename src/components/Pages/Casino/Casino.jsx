/**
 * Casino Page
 * 
 * Displays a grid of all available casino games with search and filter functionality.
 * Uses the centralized ImagesSection which leverages the useGamesData hook.
 */

import React from "react";
import ImagesSection from "../../Common/ImagesSection/ImagesSection";
import SearchAndFilters from "../../Common/SearchAndFilters/SearchAndFilters";
import LiveWinsSection from "../../Common/WinnerCard/LiveWinsSection";

const Casino = () => {
  return (
    <>
      <LiveWinsSection title="Live wins" hasFilters={true} />
      <div className="content-container">
        <SearchAndFilters />
        <ImagesSection />
      </div>
    </>
  );
};

export default Casino;
