import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import styled from "styled-components";

const SkeletonWrapper = styled.div`
    width: 100%;
    display: grid;
    column-gap: 1%;
    row-gap: 3%;
    grid-template-columns: 45% 25% 28%;
    grid-template-rows: repeat(2, minmax(0, 1fr));
    grid-template-areas: "card0 card1 card3" "card0 card2 card3";
    min-height: 400px;

    @media (max-width: 1024px) {
        grid-template-columns: 1fr;
        grid-template-rows: auto;
        grid-template-areas: "card0";
        row-gap: 1rem;
        min-height: 300px;
        
        /* Hide cards other than card0 on tablet/mobile */
        & > *:not(:first-child) {
            display: none;
        }
    }

    @media (max-width: 500px) {
        min-height: 220px;
    }

    .react-loading-skeleton {
        --base-color: rgb(39, 49, 37);
        --highlight-color: rgb(45, 55, 43);
    }
`;

const SkeletonCard = styled.div`
    grid-area: ${({ $area }) => $area};
    border-radius: 22px;
    overflow: hidden;

    @media (max-width: 1024px) {
        border-radius: 16px;
    }

    .react-loading-skeleton {
        --base-color: rgb(39, 49, 37);
        --highlight-color: rgb(45, 55, 43);
    }
`;

const MobileSkeletonWrapper = styled.div`
    width: 100%;
    border-radius: 16px;
    overflow: hidden;

    .react-loading-skeleton {
        --base-color: rgb(39, 49, 37);
        --highlight-color: rgb(45, 55, 43);
    }
`;

/**
 * Desktop skeleton loader for CasinoSlider
 * Shows a 4-card grid layout matching the main slider structure
 */
export const CasinoSliderSkeleton = () => {
    return (
        <SkeletonWrapper>
            <SkeletonCard $area="card0">
                <Skeleton height={400} borderRadius={22} />
            </SkeletonCard>
            <SkeletonCard $area="card1">
                <Skeleton height={192} borderRadius={22} />
            </SkeletonCard>
            <SkeletonCard $area="card2">
                <Skeleton height={192} borderRadius={22} />
            </SkeletonCard>
            <SkeletonCard $area="card3">
                <Skeleton height={400} borderRadius={22} />
            </SkeletonCard>
        </SkeletonWrapper>
    );
};

/**
 * Mobile skeleton loader for CasinoSlider
 * Shows a single card layout with proper height
 */
export const CasinoSliderMobileSkeleton = () => {
    return (
        <MobileSkeletonWrapper>
            <Skeleton
                height={280}
                borderRadius={16}
            />
        </MobileSkeletonWrapper>
    );
};

export default CasinoSliderSkeleton;
