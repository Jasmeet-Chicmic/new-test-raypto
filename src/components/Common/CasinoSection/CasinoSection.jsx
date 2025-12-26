/**
 * CasinoSection Component
 * 
 * Displays a horizontal slider of game cards.
 * Uses the centralized gamesConfig and useGamesData hook for data.
 */

import React, { useMemo } from "react";
import SectionHeader from "../SectionHeader/SectionHeader";

import { ReactComponent as CASINO } from "../../../assets/images/Frame (9).svg?react";
import useSlider from "../../../hooks/useSlider";
import useGamesData from "../../../hooks/useGamesData";
import GameCard from "../GameCard/GameCard";
import Slider from "../Slider/Slider";
import { StyledCasinoSection } from "./StyledCasinoSection";
import { CasinoSectionSkeleton } from "../GameCardSkeleton";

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
    const { containerRef, scrollLeft, scrollRight } = useSlider();

    // Use the centralized games data hook
    const { games, isLoading } = useGamesData({
        gameTypes: gameTypes.length > 0 ? gameTypes : undefined,
        limit,
    });

    // Memoize CardsComponent to prevent recreating on every render
    const CardsComponent = useMemo(() => {
        return games.map((game, index) => (
            <GameCard
                key={`${game.gameType}-${index}`}
                coverImage={game.coverImage}
                name={game.name}
                route={game.disabled || game.isMaintenance ? "" : game.route}
                disabled={game.disabled}
                isMaintenance={game.isMaintenance}
                playingCount={game.playingCount}
            />
        ));
    }, [games]);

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
                <Slider
                    className="game-slider-component"
                    CardsComponent={CardsComponent}
                    containerRef={containerRef}
                />
            )}
        </StyledCasinoSection>
    );
};

export default React.memo(CasinoSection);
