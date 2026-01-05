/**
 * ImagesSection Component
 * 
 * Displays a grid of game cards with search/filter functionality.
 * Uses the centralized useGamesData hook for data.
 */

import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import NotFound from "../NotFound/NotFound";
import { StyledImageSection } from "./styles";
import { useAppSelector } from "../../../store/hooks";
import { ImagesSectionSkeleton } from "../GameCardSkeleton";
import useGamesData from "../../../hooks/useGamesData";
import GameCard from "../GameCard/GameCard";
import PropTypes from "prop-types";
const ImagesSection = ({ onClick }) => {
  const searchState = useAppSelector((state) => state.search);
  const navigate = useNavigate();

  // Use the centralized games data hook
  const { games, isLoading } = useGamesData();

  // Local state for filtered/sorted games
  const [filteredGames, setFilteredGames] = useState([]);

  useEffect(() => {
    // Apply filtering based on the search state
    let result = games.filter((game) => {
      const passesSearchQuery = game.name
        ?.toLowerCase()
        ?.includes(searchState.searchQuery?.toLowerCase() || "");
      const passesProviderFilter =
        searchState.selectedProvider === "All" || true; // Provider not applicable for now

      return passesSearchQuery && passesProviderFilter;
    });

    // Apply sorting
    if (searchState.selectedSort === "Alphabetical") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    } else if (searchState.selectedSort === "Alphabetical Z-A") {
      result = [...result].sort((a, b) => b.name.localeCompare(a.name));
    }

    setFilteredGames(result);
  }, [searchState.selectedSort, searchState.searchQuery, searchState.selectedProvider, games]);

  return (
    <StyledImageSection>
      {isLoading ? (
        <ImagesSectionSkeleton />
      ) : (
        <>
          <div className="image-cards">
            {filteredGames.map((game, index) => (
              <div
                key={`${game.name}-${index}`}
                className="image-card-button"
                onClick={() => {
                  if (!game.disabled && !game.isMaintenance && game.route) {
                    navigate(game.route);
                    onClick && onClick();
                  }
                }}
                style={{
                  cursor: game.disabled || game.isMaintenance ? "not-allowed" : "pointer",
                }}
                role="button"
                tabIndex={0}
                onKeyDown={() => {}}
              >
                <GameCard
                  coverImage={game.coverImage}
                  name={game.name}
                  route={game.disabled || game.isMaintenance ? "" : game.route}
                  disabled={game.disabled}
                  isMaintenance={game.isMaintenance}
                  playingCount={game.playingCount}
                  showPlayingCount={false}
                />
              </div>
            ))}
          </div>
          {filteredGames.length === 0 ? <NotFound text="NO GAMES FOUND" /> : null}
        </>
      )}
    </StyledImageSection>
  );
};

ImagesSection.propTypes = {
  onClick: PropTypes.func,
};

export default ImagesSection;
