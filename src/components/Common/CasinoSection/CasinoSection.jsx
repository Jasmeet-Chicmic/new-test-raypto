/**
 * CasinoSection Component
 *
 * Displays a horizontal slider of game cards using Swiper.
 * Uses the centralized gamesConfig and useGamesData hook for data.
 */

import React, {useMemo, useRef} from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import {Navigation} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import SectionHeader from "../SectionHeader/SectionHeader";
import {ReactComponent as CASINO} from "../../../assets/images/Frame (9).svg?react";
import useGamesData from "../../../hooks/useGamesData";
import GameCard from "../GameCard/GameCard";
import {StyledCasinoSection} from "./StyledCasinoSection";
import {CasinoSectionSkeleton} from "../GameCardSkeleton";
import PropTypes from "prop-types";
const CasinoSection = ({
 title = "CASINO",
 icon: Icon = CASINO,
 buttonLabel,
 buttonLink,
 showRecommended = true,
 showArrows = true,
 gameTypes = [], // Optional: filter by specific game types
 limit, // Optional: limit number of games
 route = "",
}) => {
 const swiperRef = useRef(null);

 // Use the centralized games data hook
 const {games, isLoading} = useGamesData({
  gameTypes: gameTypes.length > 0 ? gameTypes : undefined,
  limit,
 });

 // Scroll functions for arrow buttons
 const scrollLeft = () => {
  if (swiperRef.current?.swiper) {
   swiperRef.current.swiper.slidePrev();
  }
 };

 const scrollRight = () => {
  if (swiperRef.current?.swiper) {
   swiperRef.current.swiper.slideNext();
  }
 };

 // Swiper breakpoints for responsive slidesPerView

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

   {isLoading ? (
    <CasinoSectionSkeleton />
   ) : (
    <Swiper
     ref={swiperRef}
     className="game-slider-swiper"
     modules={[Navigation]}
     slidesPerView="auto"
     spaceBetween={12}
     grabCursor={true}
     slidesPerGroup={1}
    >
     {games.map((game, index) => (
      <SwiperSlide key={`${game.gameType}-${index}`} className="game-slide">
       <GameCard
        coverImage={game.coverImage}
        name={game.name}
        route={game.disabled || game.isMaintenance ? "" : game.route}
        disabled={game.disabled}
        isMaintenance={game.isMaintenance}
        playingCount={game.playingCount}
       />
      </SwiperSlide>
     ))}
    </Swiper>
   )}
  </StyledCasinoSection>
 );
};

CasinoSection.propTypes = {
 title: PropTypes.string,
 icon: PropTypes.any,
 buttonLabel: PropTypes.string,
 buttonLink: PropTypes.string,
 showRecommended: PropTypes.bool,
 showArrows: PropTypes.bool,
 gameTypes: PropTypes.arrayOf(PropTypes.string),
 limit: PropTypes.number,
 route: PropTypes.string,
};

export default React.memo(CasinoSection);
