import React from "react";
import { useTranslation } from "react-i18next";

//components

import CasinoSection from "../../Common/CasinoSection/CasinoSection";
import LiveWinsSection from "../../Common/WinnerCard/LiveWinsSection";
import { ROUTES } from "../../../constants/routes.constants";
import IMAGES from "../../../assets/images";
import PaymentMethodStrip from "../../Common/PaymentMethodStrip/PaymentMethodStrip";
import CasinoPageLayout from "../../Pages/Casino/CasinoPageLayout";
import LazyRender from "../../Common/LazyRender/LazyRender";
import { GAME_TYPES } from "../../../constants/constants";

const MainHome = ({ update }) => {
  const { t } = useTranslation();

  const steps = [
    {
      number: "01",
      text: t("home.registerAccount"),
    },
    {
      number: "02",
      text: t("home.makeDeposit"),
    },
    {
      number: "03",
      text: t("home.receiveRewards"),
    },
  ];

  return (
    <>
      {/* <div className="space-page-left"></div>   */}
      <div>
        <div>
          {/* Homepage main image area */}

          {/* <StepsSection
          hasMarginBottom={true}
          steps={steps}
          className="@xl:block hidden"
        /> */}

          {/* image area frame main */}

          <LiveWinsSection title={t("home.liveWins")} hasFilters={true} />

          {/* casino view - Recently Played renders immediately for good FCP */}
          <CasinoSection
            title={t("home.recentlyPlayed")}
            showRecommended={false}
            showArrows={false}
            casinoGames={[
              {
                src: IMAGES.MinesCover,
                route: ROUTES.MINES,
                gameType: GAME_TYPES.MINES,
                playingCount: 100,
              },
              {
                src: IMAGES.KenoCover,
                route: ROUTES.KENO,
                gameType: GAME_TYPES.KENO,
                playingCount: 10,
              },
              {
                src: IMAGES.DiceCover,
                route: ROUTES.DICE,
                gameType: GAME_TYPES.DICE,
                playingCount: 89,
              },
              {
                src: IMAGES.LimboCover,
                route: ROUTES.LIMBO,
                gameType: GAME_TYPES.LIMBO,
                playingCount: 15,
              },
              {
                src: IMAGES.TowerCover,
                route: ROUTES.TOWER,
                gameType: GAME_TYPES.DRAGON_TOWER,
                playingCount: 64,
              },
            ]}
          />

          {/* Below-the-fold sections - lazy rendered for better FCP */}
          <LazyRender minHeight="300px">
            <CasinoSection showRecommended={false} showArrows={true} />
          </LazyRender>

          <LazyRender minHeight="300px">
            <CasinoSection
              title={t("home.favouriteGames")}
              showRecommended={false}
              showArrows={true}
            />
          </LazyRender>

          <LazyRender minHeight="100px">
            <PaymentMethodStrip />
          </LazyRender>

          {/* Crypto view */}

          {/* <CryptoSection /> */}

          {/* Bonus */}

          {/* <BonusCardSection /> */}

          {/* Daily Bonuses */}

          {/* <BoxesSection /> */}

          {/* NFT LOOT BOXES */}
          {/* 
        <NTFSection
          title={t("home.nftLootboxes")}
          buttonText={t("home.viewAll")}
          buttonLink="/nft/lootboxes/play"
        /> */}

          {/* table view */}
        </div>
      </div>
    </>
  );
};

export default MainHome;
