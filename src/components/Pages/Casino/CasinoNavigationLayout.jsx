import React, { memo } from "react";
import { Outlet } from "react-router-dom";
import NavigationHeader from "../../Common/NavigationHeader/NavigationHeader";
import CasinoPageLayout from "./CasinoPageLayout";
import { StyledPageContainer } from "./styles";

const CasinoNavigationLayout = () => (
  <StyledPageContainer>
    <CasinoPageLayout>
      <NavigationHeader isNftPage={false} />
      <Outlet />
    </CasinoPageLayout>
  </StyledPageContainer>
);

export default memo(CasinoNavigationLayout);

