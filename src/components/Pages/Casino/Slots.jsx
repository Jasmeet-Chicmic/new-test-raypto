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

const Slots = () => {
  const category = "Casino"; // Set the desired category
  const subcategory = "SLOTS"; // Set the desired subcategory
  const { isConnected } = useAppKitAccount();

  return (
    <StyledPageContainer>
      <LiveWinsSection title="Live wins" hasFilters={true} />
      {isConnected && (
        <div className="mt-4">
          <VipProgress />
        </div>
      )}
      <CasinoSlider />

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
    </StyledPageContainer>
  );
};

export default Slots;
