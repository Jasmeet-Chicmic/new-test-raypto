import React from "react";
import {
 StyledGameCardSkeleton,
 StyledGameCardSkeletonMainHome,
 StyledSkeletonPlayingCount,
 StyledSkeletonContainer,
} from "./styles";

/**
 * Skeleton component for game cards in ImagesSection
 */
export const GameCardSkeleton = () => {
 return (
  <div className="casino-section">
   <StyledGameCardSkeleton className="casion-section-image">
    <div className="skeleton-card" />
   </StyledGameCardSkeleton>
  </div>
 );
};

/**
 * Skeleton component for main home game cards in CasinoSection slider
 */
export const GameCardSkeletonMainHome = () => {
 return (
  <div className="game-slider">
   <StyledGameCardSkeletonMainHome>
    <div className="skeleton-card" />
   </StyledGameCardSkeletonMainHome>
   {/* <StyledSkeletonPlayingCount>
    <span className="skeleton-indicator" />
    <span className="skeleton-text" />
   </StyledSkeletonPlayingCount> */}
  </div>
 );
};

/**
 * Skeleton loader for CasinoSection - displays a row of skeleton cards
 */
export const CasinoSectionSkeleton = ({count = 7}) => {
 return (
  <StyledSkeletonContainer className="casino-skeleton-container">
   {Array.from({length: count}).map((_, index) => (
    <GameCardSkeletonMainHome key={`skeleton-${index}`} />
   ))}
  </StyledSkeletonContainer>
 );
};

/**
 * Skeleton loader for ImagesSection - displays a grid of skeleton cards
 */
export const ImagesSectionSkeleton = ({count = 12}) => {
 return (
  <div className="image-cards skeleton-grid">
   {Array.from({length: count}).map((_, index) => (
    <div key={`skeleton-${index}`} className="image-card-button">
     <GameCardSkeleton />
    </div>
   ))}
  </div>
 );
};

export default GameCardSkeleton;
