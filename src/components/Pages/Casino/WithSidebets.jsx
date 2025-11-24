import React, { useState } from "react";

import { DATA_CONTENT } from "../../../assets/MockData/mockData";
import ImagesSection from "../../Common/ImagesSection/ImagesSection";
import NavigationHeader from "../../Common/NavigationHeader/NavigationHeader";
import SearchAndFilters from "../../Common/SearchAndFilters/SearchAndFilters";
import LiveWinsSection from "../../Common/WinnerCard/LiveWinsSection";
import SidebetsWelcome from "../../Modals/SidebetsWelcome";
import { StyledPageContainer } from "./styles";
import CasinoSlider from "./CasinoSlider";
import VipProgress from "../../Common/VipProgress/VipProgress";
import { useAppKitAccount } from "@reown/appkit/react";
import CasinoPageLayout from "./CasinoPageLayout";

const WithSidebets = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const category = "Casino";
  const subcategory = "WITH_SIDEBETS";
  const { isConnected } = useAppKitAccount();

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <StyledPageContainer>
      <CasinoPageLayout>
      <LiveWinsSection title="Live wins" hasFilters={true} />
     

      <NavigationHeader isNftPage={false} />
      <div className="content-container">
        <SearchAndFilters hasSortByOptions={true} hasProviderOptions={true} />

        <ImagesSection
          category={category}
          subcategory={subcategory}
          images={DATA_CONTENT}
        />
        <SidebetsWelcome isOpen={isModalOpen} onClose={closeModal} />
      </div>
      </CasinoPageLayout>
    </StyledPageContainer>
  );
};

export default WithSidebets;
