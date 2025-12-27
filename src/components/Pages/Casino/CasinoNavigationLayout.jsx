import React, { memo, useMemo } from "react";
import { Outlet, useLocation } from "react-router-dom";
import NavigationHeader from "../../Common/NavigationHeader/NavigationHeader";
import CasinoPageLayout from "./CasinoPageLayout";
import { StyledPageContainer } from "./styles";
import { GAME_ROUTES } from "../../../constants/routes.constants";

const CasinoNavigationLayout = ({ children }) => {
  const location = useLocation();
  const isGameRoute = useMemo(
    () => GAME_ROUTES.includes(location.pathname),
    [location.pathname]
  );
  const isHomeRoute = useMemo(
    () => location.pathname === '/',
    [location.pathname]
  );

  return (
    <>
      <div className="game-play">
        <StyledPageContainer>
          <CasinoPageLayout
            showVipProgress={isGameRoute}
            showCasinoSlider={!isGameRoute}
          >
            {isHomeRoute || !isGameRoute && <NavigationHeader isNftPage={false} />}
            {children || <Outlet />}
          </CasinoPageLayout>
        </StyledPageContainer>
      </div>
    </>
  );
};

export default memo(CasinoNavigationLayout);


