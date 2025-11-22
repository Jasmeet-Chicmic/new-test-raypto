import React from "react";
import { useAppKitAccount } from "@reown/appkit/react";

//components
import Banner from "../../Common/Banner/Banner";
import BonusCardSection from "../../Common/BonusCard/BonusCardSection";
import BoxesSection from "../../Common/BoxCard/BoxesSection";
import CasinoSection from "../../Common/CasinoSection/CasinoSection";
import CryptoSection from "../../Common/CryptoCard/CryptoSection";
import NTFSection from "../../Common/NFTCard/NTFSectionWithHeader";
import StepsSection from "../../Common/StepSection/StepsSection";
import LiveWinsSection from "../../Common/WinnerCard/LiveWinsSection";
import NewTableView from "./NewTableView";
import CasinoSlider from "../../Pages/Casino/CasinoSlider";
import VipProgress from "../../Common/VipProgress/VipProgress";
import MINE_COVER_IMG from "../../../assets/images/mine-cover.png";
import { ROUTES } from "../../../constants/routes";
import IMAGES from "../../../assets/images";
import PaymentMethodStrip from "../../Common/PaymentMethodStrip/PaymentMethodStrip";
const steps = [
  {
    number: "01",
    text: "Register Account",
  },
  {
    number: "02",
    text: "Make a Deposit and Play",
  },
  {
    number: "03",
    text: "Receive Rewards",
  },
];

const MainHome = ({ update }) => {
  const { isConnected } = useAppKitAccount();
  return (
    <>
      {/* <div className="space-page-left"></div>   */}
      <div className="main-page-container">
        <div className="container">
          {isConnected && (
          <div className="vip-progress">
            <VipProgress />
          </div>
        )}
        {/* <Banner /> */}
        <CasinoSlider />
      

        {/* Homepage main image area */}

        {/* <StepsSection
          hasMarginBottom={true}
          steps={steps}
          className="@xl:block hidden"
        /> */}

        {/* image area frame main */}

        <LiveWinsSection title="Live wins" hasFilters={true} />

        {/* casino view */}
        <CasinoSection
          title="Recently Played"
          showRecommended={false}
          showArrows={false}
          casinoGames={[
            { src: IMAGES.MinesCover, route: ROUTES.MINES },
           
          ]}
        />
        <CasinoSection showRecommended={false} showArrows={true} />
        <CasinoSection
          title="Recommended Games"
          showRecommended={false}
          showArrows={true}
        />
                <PaymentMethodStrip/>
       

        {/* Crypto view */}

        {/* <CryptoSection /> */}

        {/* Bonus */}

        {/* <BonusCardSection /> */}

        {/* Daily Bonuses */}

        {/* <BoxesSection /> */}

        {/* NFT LOOT BOXES */}
  {/* 
        <NTFSection
          title="NFT Lootboxes"
          buttonText="View All"
          buttonLink="/nft/lootboxes/play"
        /> */}

        {/* table view */}
        <NewTableView />
        </div>
      </div>
    </>
  );
};

export default MainHome;
