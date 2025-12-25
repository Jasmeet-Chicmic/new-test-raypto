import React from "react";
import {StyledHoverableImage} from "./styles";
import IMAGES from "../../../assets/images";

const HoverableImage = ({
 src,
 alt,
 isDisabled = false,
 isMaintenance = false,
}) => {
 return (
  <div className="casino-section">
   <StyledHoverableImage className="casion-section-image">
    <div className={`game ${isDisabled || isMaintenance ? "grey-out" : ""}`}>
     <img
      loading="lazy"
      src={src}
      alt={alt}
      height={186}
      width={140}
      className="image-card"
     />

     {/* {isMaintenance && (
      <div className="maintenance-overlay">
       <img
        src={IMAGES.Settings}
        alt="Maintenance"
        className="maintenance-icon"
       />
       <span className="maintenance-text">Under Maintenance</span>
      </div>
     )} */}

     {isDisabled || isMaintenance && <div className="disabled-overlay"></div>}
    </div>
   </StyledHoverableImage>
  </div>
 );
};

export default HoverableImage;
