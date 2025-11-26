import React from "react";

import { DATA_CONTENT } from "../../../assets/MockData/mockData";
import ImagesSection from "../../Common/ImagesSection/ImagesSection";
import SearchAndFilters from "../../Common/SearchAndFilters/SearchAndFilters";
import LiveWinsSection from "../../Common/WinnerCard/LiveWinsSection";

const Slots = () => {
  const category = "Casino";
  const subcategory = "SLOTS";

  return (
    <>
      <LiveWinsSection title="Live wins" hasFilters={true} />

      <div className="content-container">
        <SearchAndFilters
          hasSwitchToggle={true}
          labelSwitchToggle={"Bonus Buys"}
          hasSortByOptions={true}
          hasProviderOptions={true}
        />

        <ImagesSection
          category={category}
          subcategory={subcategory}
          images={DATA_CONTENT}
        />
      </div>
    </>
  );
};

export default Slots;
