import React from "react";

import { StyledPageContainer } from "../Casino/styles";

import { ReactComponent as CLANS_IMG } from "../../../assets/images/Frame (14).svg?react";
import PageIsInDevelopmentStage from "../../Common/PageNotReady/PageIsInDevelopmentStage";
import PageTitle from "../../Common/PageTitle/PageTitle";
import CasinoSlider from "./CasinoSlider";
import VipProgress from "../../Common/VipProgress/VipProgress";
import { useAppKitAccount } from "@reown/appkit/react";

const Clans = () => {
  const { isConnected } = useAppKitAccount();
  return (
    <StyledPageContainer>
      <PageTitle icon={CLANS_IMG} title="Clans" />
      {isConnected && (
        <div className="mt-4">
          <VipProgress />
        </div>
      )}
      <CasinoSlider />

      <PageIsInDevelopmentStage />
    </StyledPageContainer>
  );
};

export default Clans;
