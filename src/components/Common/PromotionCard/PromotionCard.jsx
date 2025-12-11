import React from "react";
import styled from "styled-components";
import IMAGES_ALIAS from "../../../assets/images";

const CardContainer = styled.div`
  background: linear-gradient(270.03deg, rgba(17, 95, 0, 0.15) -154.88%, rgba(129, 129, 129, 0.15) -10.36%, rgba(64, 150, 45, 0.15) 155.58%);
  border: 1px solid #355421;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0px 8px 20px rgba(122, 199, 83, 0.2);
    border-color: #7AC753;
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  padding-top: 75%; // 4:3 aspect ratio
  overflow: hidden;
  background: rgba(0, 0, 0, 0.3);
`;

const GameImage = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const ContentContainer = styled.div`
  padding: 16px;
`;

const Title = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  margin: 0 0 4px 0;
  line-height: 1.3;
`;

const Subtitle = styled.p`
  font-size: 14px;
  color: #97B588;
  margin: 0 0 8px 0;
`;

const Date = styled.p`
  font-size: 12px;
  color: #7AC753;
  margin: 0;
`;

const PromotionCard = ({ promotion, onClick }) => {
    // Map image string to actual image from IMAGES_ALIAS
    const getImage = (imageKey) => {
        const imageMap = {
            MINES_COVER: IMAGES_ALIAS.MinesCover,
            DICE_COVER: IMAGES_ALIAS.DiceCover,
            KENO_COVER: IMAGES_ALIAS.KenoCover,
            LIMBO_COVER: IMAGES_ALIAS.LimboCover,
            WHEEL_COVER: IMAGES_ALIAS.WheelCover,
            COIN_FLIP_COVER: IMAGES_ALIAS.CoinFlipCover,
        };
        return imageMap[imageKey] || IMAGES_ALIAS.MinesCover;
    };

    return (
        <CardContainer onClick={() => onClick(promotion)}>
            <ImageContainer>
                <GameImage src={getImage(promotion.image)} alt={promotion.title} />
            </ImageContainer>
            <ContentContainer>
                <Title>{promotion.title}</Title>
                <Subtitle>{promotion.subtitle}</Subtitle>
                <Date>{promotion.date}</Date>
            </ContentContainer>
        </CardContainer>
    );
};

export default PromotionCard;
