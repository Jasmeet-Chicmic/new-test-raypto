import React, { useMemo } from "react";
import SectionHeader from "../SectionHeader/SectionHeader";

import { ReactComponent as CASINO } from "../../../assets/images/Frame (9).svg?react";
import CASINO_IMG_1 from "../../../assets/images/IMAGE (14).webp";
import CASINO_IMG_2 from "../../../assets/images/IMAGE (15).webp";
import CASINO_IMG_3 from "../../../assets/images/IMAGE (16).webp";
import CASINO_IMG_4 from "../../../assets/images/IMAGE (17).webp";
import CASINO_IMG_5 from "../../../assets/images/IMAGE (18).webp";
import CASINO_IMG_6 from "../../../assets/images/IMAGE (19).webp";
import useSlider from "../../../hooks/useSlider";
import HoverableImgMainHome from "../HoverableImage/HoverableImgMainHome";
import Slider from "../Slider/Slider";
import { StyledCasinoSection } from "./StyledCasinoSection";
import IMAGES_ALIAS from "../../../assets/images.js";
import { ROUTES } from "../../../constants/routes";
import { NUMBER_OF_CASINO_GAMES_ENABLED } from "../../../constants/constants.js";

const casinoImages = [
  { src: IMAGES_ALIAS.MinesCover, route: ROUTES.MINES, disabled: false, playingCount: 100 },
  { src: IMAGES_ALIAS.DiceCover, route: ROUTES.DICE, disabled: false, playingCount: 89 },
  // { src: IMAGES_ALIAS.CrashBanner, route: ROUTES.LIMBO, disabled: false, playingCount: 64 },
  { src: IMAGES_ALIAS.KenoCover, route: ROUTES.KENO, disabled: false, playingCount: 89 },
  { src: IMAGES_ALIAS.LimboCover, route: ROUTES.LIMBO, playingCount: 64, disabled: false },
  { src: IMAGES_ALIAS.TowerCover, route: ROUTES.TOWER, playingCount: 64, disabled: false },
  { src: IMAGES_ALIAS.WheelCover, route: ROUTES.WHEEL, disabled: true, playingCount: 0 },
  { src: IMAGES_ALIAS.CoinFlipCover, route: ROUTES.COIN_FLIP, disabled: true, playingCount: 0 },
];

const CasinoSection = ({
  title = "CASINO",
  icon: Icon = CASINO,
  buttonLabel,
  buttonLink,
  showRecommended = true,
  showArrows = true,
  casinoGames = [],
  route = "",
}) => {
  const { containerRef, scrollLeft, scrollRight } = useSlider();

  // Memoize the games list to prevent creating new array on every render
  const gamesList = useMemo(() => {
    if (casinoGames.length) {
      return casinoGames;
    }
    return [...casinoImages, ...casinoImages.slice(NUMBER_OF_CASINO_GAMES_ENABLED), ...casinoImages.slice(NUMBER_OF_CASINO_GAMES_ENABLED), ...casinoImages.slice(NUMBER_OF_CASINO_GAMES_ENABLED)];
  }, [casinoGames]);

  // Memoize CardsComponent to prevent recreating on every render
  const CardsComponent = useMemo(() => {
    return gamesList.map((game, index) => {
      // Support both object format { src, route } and string format
      const gameSrc = typeof game === "object" && game !== null ? game.src : game;
      const gameRoute = typeof game === "object" && game !== null ? game.route : route;
      const disabled = typeof game === "object" && game !== null ? game.disabled : false;
      const playingCount = typeof game === "object" && game !== null ? game.playingCount : 0;
      return (
        <HoverableImgMainHome
          key={`${gameRoute}-${index}`}
          src={gameSrc}
          alt={`casino-${index}`}
          route={disabled ? "" : gameRoute}
          disabled={disabled}
          playingCount={playingCount}
        />
      );
    });
  }, [gamesList, route]);

  return (
    <StyledCasinoSection className="slider-section">
      <SectionHeader
        iconHeader={Icon}
        casinoText={title}
        sideButton={buttonLabel}
        sideButtonLink={buttonLink}
        hasRecommended={showRecommended}
        hasArrows={showArrows}
        scrollLeft={scrollLeft}
        scrollRight={scrollRight}
        iconRoute={route}
      />

      <Slider className="game-slider-component" CardsComponent={CardsComponent} containerRef={containerRef} />
    </StyledCasinoSection>
  );
};

export default React.memo(CasinoSection);
