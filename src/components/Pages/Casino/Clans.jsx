import React from "react";

import { StyledPageContainer } from "../Casino/styles";

import { ReactComponent as CLANS_IMG } from "../../../assets/images/Frame (14).svg?react";
import PageIsInDevelopmentStage from "../../Common/PageNotReady/PageIsInDevelopmentStage";
import PageTitle from "../../Common/PageTitle/PageTitle";
import CasinoSlider from "./CasinoSlider";
import VipProgress from "../../Common/VipProgress/VipProgress";
import { useAppKitAccount } from "@reown/appkit/react";
import CasinoPageLayout from "./CasinoPageLayout";

const Clans = () => {
  const { isConnected } = useAppKitAccount();
  return (
    <StyledPageContainer>
       <CasinoPageLayout
      >
      <PageTitle icon={CLANS_IMG} title="Clans" />
     
      <PageIsInDevelopmentStage />
      </CasinoPageLayout>
    </StyledPageContainer>
  );
};

export default Clans;
