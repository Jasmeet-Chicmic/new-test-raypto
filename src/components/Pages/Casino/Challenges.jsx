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

const Challenges = () => {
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
          labelSwitchToggle={"Featured First"}
          hasSortByOptions={true}
        />

        <Modal />

        <ChallengesCardSection />
      </div>
    </StyledPageContainer>
  );
};

export default Challenges;
