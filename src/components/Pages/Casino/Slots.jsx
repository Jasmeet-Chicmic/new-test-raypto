import React from "react";

import { DATA_CONTENT } from "../../../assets/MockData/mockData"; // Import from the correct path
import ImagesSection from "../../Common/ImagesSection/ImagesSection";
import NavigationHeader from "../../Common/NavigationHeader/NavigationHeader";
import SearchAndFilters from "../../Common/SearchAndFilters/SearchAndFilters";
import LiveWinsSection from "../../Common/WinnerCard/LiveWinsSection";
import { StyledPageContainer } from "./styles";
import CasinoSlider from "./CasinoSlider";
import VipProgress from "../../Common/VipProgress/VipProgress";
import { useAppKitAccount } from "@reown/appkit/react";
import CasinoPageLayout from "./CasinoPageLayout";

const Slots = () => {
  const category = "Casino"; // Set the desired category
  const subcategory = "SLOTS"; // Set the desired subcategory
  const { isConnected } = useAppKitAccount();

  return (
    <StyledPageContainer>
      <CasinoPageLayout>
      <LiveWinsSection title="Live wins" hasFilters={true} />
     

      <NavigationHeader isNftPage={false} />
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
      </CasinoPageLayout>
    </StyledPageContainer>
  );
};

export default Slots;
