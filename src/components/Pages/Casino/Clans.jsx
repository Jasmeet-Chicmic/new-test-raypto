import React from "react";

import { StyledPageContainer } from "../Casino/styles";

import { ReactComponent as CLANS_IMG } from "../../../assets/images/Frame (14).svg?react";
import PageIsInDevelopmentStage from "../../Common/PageNotReady/PageIsInDevelopmentStage";
import PageTitle from "../../Common/PageTitle/PageTitle";
import CasinoSlider from "./CasinoSlider";

const Clans = () => {
  return (
    <StyledPageContainer>
      <PageTitle icon={CLANS_IMG} title="Clans" />
      <CasinoSlider />

      <PageIsInDevelopmentStage />
    </StyledPageContainer>
  );
};

export default Clans;
