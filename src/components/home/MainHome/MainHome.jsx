import React from "react";
import { useTranslation } from "react-i18next";

//components

import CasinoSection from "../../Common/CasinoSection/CasinoSection";
import LiveWinsSection from "../../Common/WinnerCard/LiveWinsSection";
import PaymentMethodStrip from "../../Common/PaymentMethodStrip/PaymentMethodStrip";
import LazyRender from "../../Common/LazyRender/LazyRender";
import { GAME_TYPES } from "../../../constants/constants";

const MainHome = ({ update }) => {
  const { t } = useTranslation();

  // Define game types for "Recently Played" section
  // This can be made dynamic based on user's actual recent games in the future
  const recentlyPlayedGameTypes = [
    GAME_TYPES.MINES,
    GAME_TYPES.KENO,
    GAME_TYPES.DICE,
    GAME_TYPES.LIMBO,
    GAME_TYPES.DRAGON_TOWER,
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
            gameTypes={recentlyPlayedGameTypes}
          />

          {/* Below-the-fold sections - lazy rendered for better FCP */}
          <LazyRender minHeight="300px">
            <CasinoSection showRecommended={false} showArrows={true} title={t("home.casino")} />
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
