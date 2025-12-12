import React, { useMemo } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import PromotionCard from "../PromotionCard/PromotionCard";
import { PROMOTIONAL_GAMES } from "../../../assets/MockData/promotionalGames";

const SectionContainer = styled.div`
  margin-top: 40px;
  padding: 20px 0;
`;

const SectionTitle = styled.h2`
  font-size: 24px;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 24px 0;

  @media (max-width: 768px) {
    font-size: 20px;
    margin-bottom: 16px;
  }
`;

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  width: 100%;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const OtherPopularArticles = ({
    excludeGameType,
    title = "Other Popular Articles"
}) => {
    const navigate = useNavigate();

    // Filter out the current game and get other promotions
    const otherPromotions = useMemo(() => {
        if (!excludeGameType) {
            return PROMOTIONAL_GAMES;
        }
        return PROMOTIONAL_GAMES.filter(
            (promo) => promo.gameType !== excludeGameType
        );
    }, [excludeGameType]);

    const handleCardClick = (promotion) => {
        navigate(promotion.route);
    };

    if (otherPromotions.length === 0) {
        return null;
    }

    return (
        <SectionContainer>
            <SectionTitle>{title}</SectionTitle>
            <GridContainer>
                {otherPromotions.map((promotion) => (
                    <PromotionCard
                        key={promotion.id}
                        promotion={promotion}
                        onClick={handleCardClick}
                    />
                ))}
            </GridContainer>
        </SectionContainer>
    );
};

export default OtherPopularArticles;
