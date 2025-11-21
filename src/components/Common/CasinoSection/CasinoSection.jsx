import React from "react";
import SectionHeader from "../SectionHeader/SectionHeader";

import { ReactComponent as CASINO } from "../../../assets/images/Frame (9).svg?react";
import CASINO_IMG_1 from "../../../assets/images/IMAGE (14).png";
import CASINO_IMG_2 from "../../../assets/images/IMAGE (15).png";
import CASINO_IMG_3 from "../../../assets/images/IMAGE (16).png";
import CASINO_IMG_4 from "../../../assets/images/IMAGE (17).png";
import CASINO_IMG_5 from "../../../assets/images/IMAGE (18).png";
import CASINO_IMG_6 from "../../../assets/images/IMAGE (19).png";
import useSlider from "../../../hooks/useSlider";
import HoverableImgMainHome from "../HoverableImage/HoverableImgMainHome";
import Slider from "../Slider/Slider";
import { StyledCasinoSection } from "./StyledCasinoSection";
import IMAGES_ALIAS from "../../../assets/images.js";
const casinoImages = [
  IMAGES_ALIAS.BlackJackBanner,
  IMAGES_ALIAS.CrashBanner,
  IMAGES_ALIAS.DailyLotteryBanner,
  IMAGES_ALIAS.PlinkoBanner,
  IMAGES_ALIAS.ProgressivePlayBanner,
  IMAGES_ALIAS.SlotBanner,
  IMAGES_ALIAS.VideoSlotBanner,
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

  if(!casinoGames.length) {
    casinoGames = [...casinoImages];
  }
 
  
  const CardsComponent = casinoGames.map((game, index) => {
    // Support both object format { src, route } and string format
    const gameSrc = typeof game === "object" && game !== null ? game.src : game;
    const gameRoute = typeof game === "object" && game !== null ? game.route : route;
    
    return (
      <HoverableImgMainHome 
        key={index} 
        src={gameSrc} 
        alt={`casino-${index}`}
        route={gameRoute}
      />
    );
  });

  return (
    <StyledCasinoSection>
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

      <Slider CardsComponent={CardsComponent} containerRef={containerRef} />
    </StyledCasinoSection>
  );
};

export default CasinoSection;
