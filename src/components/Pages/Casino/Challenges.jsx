import React from "react";

import ChallengesCardSection from "../../Common/ChallengesCard/ChallengesCardSection";
import NavigationHeader from "../../Common/NavigationHeader/NavigationHeader";
import SearchAndFilters from "../../Common/SearchAndFilters/SearchAndFilters";
import LiveWinsSection from "../../Common/WinnerCard/LiveWinsSection";
import Modal from "../../Modals/Modal";
import { StyledPageContainer } from "./styles";
import CasinoSlider from "./CasinoSlider";
import VipProgress from "../../Common/VipProgress/VipProgress";
import { useAppKitAccount } from "@reown/appkit/react";
import CasinoPageLayout from "./CasinoPageLayout";

const Challenges = () => {
  const { isConnected } = useAppKitAccount();
  return (
    <StyledPageContainer>
      <CasinoPageLayout>
      <LiveWinsSection title="Live wins" hasFilters={true} />
      

      <NavigationHeader isNftPage={false} />
      <div className="content-container">
        <SearchAndFilters
          hasSwitchToggle={true}
          labelSwitchToggle={"Featured First"}
          hasSortByOptions={true}
        />

        <Modal />

        <ChallengesCardSection />
      </div>
      </CasinoPageLayout>
    </StyledPageContainer>
  );
};

export default Challenges;
