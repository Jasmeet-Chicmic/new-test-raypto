import React from "react";
import { StyledHoverableImage } from "./styles";

const HoverableImage = ({ src, alt, isDisabled = false }) => {
  return (
    <div className="casino-section">
      <StyledHoverableImage className="casion-section-image">
        <div className={`game ${isDisabled ? "grey-out" : ""}`}>
          <img loading="lazy" src={src} alt={alt} className="image-card" />
        </div>
      </StyledHoverableImage>
    </div>
  );
};

export default HoverableImage;
