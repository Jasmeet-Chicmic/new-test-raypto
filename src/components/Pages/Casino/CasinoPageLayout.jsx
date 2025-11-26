import React from "react";
import CasinoSlider from "./CasinoSlider";
import VipProgress from "../../Common/VipProgress/VipProgress";
import { useAppSelector } from "../../../store/hooks";
import NewTableView from "../../home/MainHome/NewTableView";
const CasinoPageLayout = ({
  children,
  showVipProgress = true,
  showCasinoSlider = true,
}) => {
  const { isLoggedIn } = useAppSelector((state) => state.ui);

  return (
    < div className="custom-container">
      {showVipProgress && isLoggedIn && (
        <div className="mt-4">
          <VipProgress />
        </div>
      )}
      {showCasinoSlider && <CasinoSlider />}
      {children}
      <NewTableView />
    </div>
  );
};

export default CasinoPageLayout;

