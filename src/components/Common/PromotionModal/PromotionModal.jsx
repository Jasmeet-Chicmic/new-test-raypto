import React from "react";
import styled from "styled-components";
import { X } from "lucide-react";
import IMAGES_ALIAS from "../../../assets/images";

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
  animation: fadeIn 0.3s ease;

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;

const ModalContent = styled.div`
  background: linear-gradient(270.03deg, rgba(17, 95, 0, 0.25) -154.88%, rgba(129, 129, 129, 0.25) -10.36%, rgba(64, 150, 45, 0.25) 155.58%);
  border: 1px solid #355421;
  border-radius: 12px;
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  animation: slideUp 0.3s ease;

  @keyframes slideUp {
    from {
      transform: translateY(50px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  background: rgba(122, 199, 83, 0.2);
  border: 1px solid #7AC753;
  border-radius: 6px;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #ffffff;
  transition: all 0.2s;
  z-index: 10;

  &:hover {
    background: rgba(122, 199, 83, 0.3);
    transform: scale(1.1);
  }
`;

const DescriptionContainer = styled.div`
  padding: 40px 30px 30px;

  @media (max-width: 768px) {
    padding: 50px 20px 20px;
  }
`;

const DescriptionHeader = styled.div`
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  flex-direction: row;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

const GameIcon = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const GameInfo = styled.div`
  flex: 1;
`;

const GameTags = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
  flex-wrap: wrap;
`;

const Tag = styled.span`
  padding: 6px 12px;
  font-size: 13px;
  color: #97B588;
  background: rgba(22, 21, 23, 0.5);
  border-radius: 6px;
  font-weight: 500;
`;

const Title = styled.h2`
  font-size: 24px;
  color: #7AC753;
  text-transform: uppercase;
  font-weight: 700;
  margin: 0 0 12px 0;
`;

const DescriptionText = styled.p`
  color: #97B588;
  font-size: 15px;
  font-weight: 400;
  line-height: 1.6;
  margin: 8px 0;
`;

const PromotionModal = ({ promotion, onClose }) => {
    if (!promotion) return null;

    // Map image string to actual image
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

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <ModalOverlay onClick={handleOverlayClick}>
            <ModalContent>
                <CloseButton onClick={onClose}>
                    <X size={20} />
                </CloseButton>
                <DescriptionContainer>
                    <DescriptionHeader>
                        <GameIcon>
                            <img src={getImage(promotion.image)} alt={promotion.title} />
                        </GameIcon>
                        <GameInfo>
                            <GameTags>
                                {promotion.description.tags?.map((tag, index) => (
                                    <Tag key={index}>{tag}</Tag>
                                ))}
                            </GameTags>
                            {promotion.description.title && (
                                <Title>{promotion.description.title}</Title>
                            )}
                            {promotion.description.paragraphs?.map((paragraph, index) => (
                                <DescriptionText key={index}>{paragraph}</DescriptionText>
                            ))}
                        </GameInfo>
                    </DescriptionHeader>
                </DescriptionContainer>
            </ModalContent>
        </ModalOverlay>
    );
};

export default PromotionModal;
