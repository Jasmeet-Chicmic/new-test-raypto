import React from "react";

import { DATA_CONTENT } from "../../../assets/MockData/mockData";
import ImagesSection from "../../Common/ImagesSection/ImagesSection";
import NavigationHeader from "../../Common/NavigationHeader/NavigationHeader";
import SearchAndFilters from "../../Common/SearchAndFilters/SearchAndFilters";
import LiveWinsSection from "../../Common/WinnerCard/LiveWinsSection";
import { StyledPageContainer } from "./styles";
import CasinoSlider from "./CasinoSlider";
import VipProgress from "../../Common/VipProgress/VipProgress";
import { useAppKitAccount } from "@reown/appkit/react";

const WithChallenges = () => {
  const category = "Casino";
  const subcategory = "WITH_CHALLENGES";
  const { isConnected } = useAppKitAccount();

  return (
    <StyledPageContainer>
      <CasinoSlider>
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
      </CasinoSlider>
    </StyledPageContainer>
  );
};

export default WithChallenges;
