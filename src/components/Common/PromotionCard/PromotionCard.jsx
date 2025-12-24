import React from "react";
import styled from "styled-components";
import IMAGES_ALIAS from "../../../assets/images";

const CardContainer = styled.div`
  // background: linear-gradient(270.03deg, rgba(17, 95, 0, 0.15) -154.88%, rgba(129, 129, 129, 0.15) -10.36%, rgba(64, 150, 45, 0.15) 155.58%);
  border: 1px solid #355421;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  min-height: 300px;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0px 8px 20px rgba(122, 199, 83, 0.2);
    border-color: #7AC753;
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  padding-top: 100%;
  overflow: hidden;
  // background: rgba(0, 0, 0, 0.3);
`;

const GameImage = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: max-content;
  background: linear-gradient(270.03deg, rgba(17, 95, 0, 0.15) -154.88%, rgba(129, 129, 129, 0.15) -10.36%, rgba(64, 150, 45, 0.15) 155.58%);
  // object-fit: cover;
  object-fit: contain;
`;

const ContentContainer = styled.div`
  padding: 16px;
  width: 100%;
  position: absolute;
  bottom: 0;
  background: linear-gradient(270.03deg, rgba(17, 95, 0, 0.15) -154.88%, rgba(129, 129, 129, 0.15) -10.36%, rgba(64, 150, 45, 0.15) 155.58%);
  box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(35px);
  border-radius: var(--r-sm);
  min-height: 165px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-direction: column;
`;

const Title = styled.h3`
  font-size: 16px;
  font-weight: 500;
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
  color: #ffffff;
  margin: 0;
  font-size: 12px;
  line-height: 19px;
  font-weight: 500;
`;

const PromotionCard = ({ promotion, onClick }) => {
    // Map image string to actual image from IMAGES_ALIAS
   

    return (
        <CardContainer onClick={() => onClick(promotion)}>
            <ImageContainer>
                <GameImage src={promotion.image} alt={promotion.title} />
            </ImageContainer>
            <ContentContainer>
                <div>
                  <Title>{promotion.title}</Title>
                  <p className="font-semibold text-[13px] leading-[16px] text-white/50">120k Prize Pool</p>
                </div>
                <div>
                  {/* <Subtitle>{promotion.subtitle}</Subtitle> */}
                  <p className="mt-4 font-semibold text-[13px] leading-[16px] text-white/50">Ends at</p>
                  <Date>{promotion.date}</Date>
                </div>
            </ContentContainer>
        </CardContainer>
    );
};

export default PromotionCard;
