import React from "react";
import PropTypes from "prop-types";
import { StyledDivider } from "./styles";

const Divider = ({
  color = "#97B588",
  orientation = "horizontal",
  thickness = "1px",
  spacing = "0",
  className = "",
  style = {},
}) => {
  return (
    <StyledDivider 
    className="seperator"
    color={color}
    orientation={orientation}
    thickness={thickness}
    spacing={spacing}
    style={style}
  />
  );
};

Divider.propTypes = {
  color: PropTypes.string,
  orientation: PropTypes.oneOf(["horizontal", "vertical"]),
  thickness: PropTypes.string,
  spacing: PropTypes.string,
  className: PropTypes.string,
  style: PropTypes.object,
};

export default Divider;

