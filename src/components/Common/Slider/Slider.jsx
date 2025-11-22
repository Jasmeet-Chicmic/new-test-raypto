import React from "react";
import { StyledSlider } from "./StyledSlider";

const Slider = ({ CardsComponent, containerRef }) => {
  return <StyledSlider className="game-slider-in" ref={containerRef}>{CardsComponent}</StyledSlider>;
};

export default Slider;
