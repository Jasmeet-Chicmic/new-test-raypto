import React from "react";
import CasinoSlider from "./CasinoSlider";
import VipProgress from "../../Common/VipProgress/VipProgress";
import { useAppKitAccount } from "@reown/appkit/react";
import NewTableView from "../../home/MainHome/NewTableView";
const CasinoPageLayout = ({
  children,
  showVipProgress = true,
  showCasinoSlider = true,
}) => {
  const { isConnected } = useAppKitAccount();

  return (
    < div className="main-page-container">
      {showVipProgress && isConnected && (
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

