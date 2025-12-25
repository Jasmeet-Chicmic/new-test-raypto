import styled, {keyframes} from "styled-components";

// Shimmer animation for skeleton loading effect
const shimmer = keyframes`
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
`;

// Base skeleton mixin styles
const skeletonBase = `
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.05) 0%,
    rgba(255, 255, 255, 0.1) 50%,
    rgba(255, 255, 255, 0.05) 100%
  );
  background-size: 200% 100%;
  border-radius: 8px;
`;

/**
 * Skeleton styles for regular game cards (used in ImagesSection)
 */
export const StyledGameCardSkeleton = styled.div`
 position: relative;
 display: flex;
 width: 100%;
 height: 100%;
 padding-bottom: 140%;
 border-radius: 8px;

 .skeleton-card {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 8px;
  ${skeletonBase}
  animation: ${shimmer} 1.5s ease-in-out infinite;
 }
`;

/**
 * Skeleton styles for main home game cards (used in CasinoSection slider)
 */
export const StyledGameCardSkeletonMainHome = styled.div`
 position: relative;
 display: flex;
 width: 100%;
 height: 100%;
 padding-top: 20px;
 border-radius: 8px;

 .skeleton-card {
  border-radius: 8px;
  width: 100%;
  min-width: 140px;
  height: 186px;
  ${skeletonBase}
  animation: ${shimmer} 1.5s ease-in-out infinite;

  @media screen and (max-width: 500px) {
   min-width: 95px;
   height: 140px;
  }
 }
`;

/**
 * Skeleton for playing count text below main home cards
 */
export const StyledSkeletonPlayingCount = styled.div`
 display: flex;
 align-items: center;
 justify-content: center;
 gap: 6px;
 margin-top: 8px;

 .skeleton-indicator {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  ${skeletonBase}
  animation: ${shimmer} 1.5s ease-in-out infinite;
 }

 .skeleton-text {
  width: 60px;
  height: 14px;
  border-radius: 4px;
  ${skeletonBase}
  animation: ${shimmer} 1.5s ease-in-out infinite;
 }
`;

/**
 * Container for skeleton cards in slider
 */
export const StyledSkeletonContainer = styled.div`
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
