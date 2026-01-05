import React from "react";
import { StyledSlider } from "./StyledSlider";
import PropTypes from "prop-types";
const Slider = ({ CardsComponent, containerRef }) => {
  return <StyledSlider className="game-slider-in" ref={containerRef}>{CardsComponent}</StyledSlider>;
};

Slider.propTypes = {
  CardsComponent: PropTypes.node.isRequired,
  containerRef: PropTypes.object.isRequired,
};

export default Slider;
