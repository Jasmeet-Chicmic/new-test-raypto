import React, { useState } from "react";

import { DATA_CONTENT } from "../../../assets/MockData/mockData";
import ImagesSection from "../../Common/ImagesSection/ImagesSection";
import SearchAndFilters from "../../Common/SearchAndFilters/SearchAndFilters";
import LiveWinsSection from "../../Common/WinnerCard/LiveWinsSection";
import SidebetsWelcome from "../../Modals/SidebetsWelcome";

const WithSidebets = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const category = "Casino";
  const subcategory = "WITH_SIDEBETS";

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <LiveWinsSection title="Live wins" hasFilters={true} />

      <div className="content-container">
        <SearchAndFilters hasSortByOptions={true} hasProviderOptions={true} />

        <ImagesSection
          category={category}
          subcategory={subcategory}
          images={DATA_CONTENT}
        />
        <SidebetsWelcome isOpen={isModalOpen} onClose={closeModal} />
      </div>
    </>
  );
};

export default WithSidebets;
