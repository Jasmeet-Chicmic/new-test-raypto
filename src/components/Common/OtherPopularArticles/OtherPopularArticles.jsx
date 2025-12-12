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
  padding: 0 0 36px 0;
  font-weight: 700;
  font-size: 28px;
  text-align: center;
  color: #7AC753;
  position:relative;

  &::after{
    content:"";
    position:absolute;
    left:0;
    bottom:24px;
    width:100%;
    height:1px;
    background:linear-gradient(90deg, rgba(121, 216, 43, 0) 0%, #70D028 49.94%, rgba(121, 216, 43, 0) 100%);
  }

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
