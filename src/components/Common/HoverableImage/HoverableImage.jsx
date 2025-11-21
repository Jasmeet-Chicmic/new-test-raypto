import React from "react";
import { StyledHoverableImage } from "./styles";

const HoverableImage = ({ src, alt }) => {
  return (
    <div className="casino-section">
      <StyledHoverableImage className="casion-section-image">
      <div className={`game ${true ? "grey-out" : ""}`}>
        <img src={src} alt={alt} className="image-card" />
        </div>
      </StyledHoverableImage>
    </div>
  );
};

export default HoverableImage;
