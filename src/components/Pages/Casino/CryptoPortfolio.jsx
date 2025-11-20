import React, { useState } from "react";

import { StyledPageContainer } from "../Casino/styles";

import { ReactComponent as PORTFOLIO_IMG } from "../../../assets/images/Frame (13).svg?react";
import PageIsInDevelopmentStage from "../../Common/PageNotReady/PageIsInDevelopmentStage";
import PageTitle from "../../Common/PageTitle/PageTitle";
import CryptoTrading from "../../Modals/CryptoTrading";
import CryptoTradingRisky from "../../Modals/CryptoTradingRisky";
import CasinoSlider from "./CasinoSlider";
import VipProgress from "../../Common/VipProgress/VipProgress";
import { useAppKitAccount } from "@reown/appkit/react";

const CryptoPortfolio = () => {
  const [isRiskyModalOpen, setIsRiskyModalOpen] = useState(true);
  const [isWelcomeModalOpen, setIsWelcomeModalOpen] = useState(true);

  const closeRiskyModal = () => {
    setIsRiskyModalOpen(false);
  };
  const closeWelcomeModal = () => {
    setIsWelcomeModalOpen(false);
  };

  const { isConnected } = useAppKitAccount();

  return (
    <StyledPageContainer>
      <PageTitle icon={PORTFOLIO_IMG} title="Crypto Portfolio" />
      {isConnected && (
        <div className="mt-4">
          <VipProgress />
        </div>
      )}
      <CasinoSlider />

      <PageIsInDevelopmentStage />

      <CryptoTradingRisky isOpen={isRiskyModalOpen} onClose={closeRiskyModal} />
      <CryptoTrading isOpen={isWelcomeModalOpen} onClose={closeWelcomeModal} />
    </StyledPageContainer>
  );
};

export default CryptoPortfolio;
