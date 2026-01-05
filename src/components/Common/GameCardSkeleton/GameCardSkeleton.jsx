import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import styled from "styled-components";
import PropTypes from "prop-types";
// Wrapper with custom skeleton colors
const SkeletonWrapper = styled.div`
 .react-loading-skeleton {
  --base-color: rgb(39, 49, 37);
  --highlight-color: rgb(45, 55, 43);
 }
`;

/**
 * Skeleton styles for regular game cards (used in ImagesSection)
 */
const StyledGameCardSkeleton = styled.div`
 position: relative;
 display: flex;
 width: 100%;
 height: 0;
 padding-bottom: 140%;
 border-radius: 8px;
 overflow: hidden;

 .skeleton-inner {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
 }
`;

/**
 * Skeleton styles for main home game cards (used in CasinoSection slider)
 */
const StyledGameCardSkeletonMainHome = styled.div`
 position: relative;
 display: flex;
 width: 100%;
 height: 100%;
 padding-top: 20px;
 border-radius: 8px;
 overflow: hidden;

 .skeleton-inner {
  border-radius: 8px;
  width: 100%;
  min-width: 140px;
  height: 186px;

  @media screen and (max-width: 500px) {
   min-width: 95px;
   height: 140px;
  }
 }
`;

/**
 * Container for skeleton cards in slider
 */
const StyledSkeletonContainer = styled.div`
 display: flex;
 gap: 16px;
 overflow-x: hidden;
 padding: 0 4px;

 .game-slider {
  flex-shrink: 0;
  width: 140px;

  @media screen and (max-width: 500px) {
   width: 95px;
  }
 }
`;

/**
 * Skeleton component for game cards in ImagesSection
 */
export const GameCardSkeleton = () => {
 return (
  <SkeletonWrapper className="casino-section">
   <StyledGameCardSkeleton className="casion-section-image">
    <div className="skeleton-inner">
     <Skeleton height="100%" borderRadius={8} />
    </div>
   </StyledGameCardSkeleton>
  </SkeletonWrapper>
 );
};

/**
 * Skeleton component for main home game cards in CasinoSection slider
 */
export const GameCardSkeletonMainHome = () => {
 return (
  <SkeletonWrapper className="game-slider">
   <StyledGameCardSkeletonMainHome>
    <div className="skeleton-inner">
     <Skeleton height="100%" borderRadius={8} />
    </div>
   </StyledGameCardSkeletonMainHome>
  </SkeletonWrapper>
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

CasinoSectionSkeleton.propTypes = {
 count: PropTypes.number,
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
ImagesSectionSkeleton.propTypes = {
 count: PropTypes.number,
};
export default GameCardSkeleton;
