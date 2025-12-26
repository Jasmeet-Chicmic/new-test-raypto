import React from "react";
import CasinoSlider from "./CasinoSlider";
import VipProgress from "../../Common/VipProgress/VipProgress";
import { useAppSelector } from "../../../store/hooks";
import NewTableView from "../../home/MainHome/NewTableView";
import { GAME_ROUTES } from "../../../constants/routes.constants";
import { useLocation } from "react-router-dom";
import LazyRender from "../../Common/LazyRender/LazyRender";
const CasinoPageLayout = ({
  children,
  showVipProgress = true,
  showCasinoSlider = true,
}) => {
  const { isLoggedIn } = useAppSelector((state) => state.ui);
  const { pathname } = useLocation();
  const isGameRoute = GAME_ROUTES.includes(pathname)
  return (
    <>
      <div className="custom-container">
        {showVipProgress && isLoggedIn && (
          <div className="mt-4">
            <VipProgress />
          </div>
        )}

        {showCasinoSlider && <CasinoSlider />}
      </div>
      < div className={` ${isGameRoute ? "game-container" : "custom-container"} mt-6`}>
        {children}
      </div>
      < div className="custom-container">
        <LazyRender minHeight="300px">
          <NewTableView />
        </LazyRender>
      </div>
    </>
  );
};

export default CasinoPageLayout;

