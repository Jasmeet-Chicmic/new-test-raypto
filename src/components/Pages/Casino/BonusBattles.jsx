import React, { useState } from "react";

import { DATA_CONTENT } from "../../../assets/MockData/mockData";
import ImagesSection from "../../Common/ImagesSection/ImagesSection";
import NavigationHeader from "../../Common/NavigationHeader/NavigationHeader";
import SearchAndFilters from "../../Common/SearchAndFilters/SearchAndFilters";
import LiveWinsSection from "../../Common/WinnerCard/LiveWinsSection";
import BonusBattlesWelcome from "../../Modals/BonusBattlesWelcome";
import { StyledPageContainer } from "./styles";
import CasinoSlider from "./CasinoSlider";
import VipProgress from "../../Common/VipProgress/VipProgress";
import { useAppKitAccount } from "@reown/appkit/react";
import CasinoPageLayout from "./CasinoPageLayout";

const BonusBattle = () => {
  const [isWelcomeModalOpen, setIsWelcomeModalOpen] = useState(true);

  const closeWelcomeModal = () => {
    setIsWelcomeModalOpen(false);
  };

  const category = "Casino";
  const subcategory = "BONUS_BATTLE";

  const { isConnected } = useAppKitAccount();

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
      </div>

      <BonusBattlesWelcome
        isOpen={isWelcomeModalOpen}
        onClose={closeWelcomeModal}
      />
      </CasinoPageLayout>
    </StyledPageContainer>
  );
};

export default BonusBattle;
