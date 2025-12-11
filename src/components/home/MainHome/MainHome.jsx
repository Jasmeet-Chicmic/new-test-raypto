import React from "react";

//components

import CasinoSection from "../../Common/CasinoSection/CasinoSection";
import LiveWinsSection from "../../Common/WinnerCard/LiveWinsSection";
import { ROUTES } from "../../../constants/routes";
import IMAGES from "../../../assets/images";
import PaymentMethodStrip from "../../Common/PaymentMethodStrip/PaymentMethodStrip";
import CasinoPageLayout from "../../Pages/Casino/CasinoPageLayout";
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
  return (
    <>
      {/* <div className="space-page-left"></div>   */}
      <div >
   
        <div>
   
        
     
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
            { src: IMAGES.MinesCover, route: ROUTES.MINES, playingCount: 100 },
            { src: IMAGES.KenoCover, route: ROUTES.KENO, playingCount: 89 },
            { src: IMAGES.DiceCover, route: ROUTES.DICE, playingCount: 89 },
            { src: IMAGES.LimboCover, route: ROUTES.LIMBO, playingCount: 64 },
            { src: IMAGES.TowerCover, route: ROUTES.TOWER, playingCount: 64 },
           
          ]}
        />
        <CasinoSection showRecommended={false} showArrows={true} />
        <CasinoSection
          title="Favourites Games"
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

        </div>
  

      </div>
    </>
  );
};

export default MainHome;
