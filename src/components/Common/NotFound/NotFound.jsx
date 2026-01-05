import React from "react";
import { StyledNotFound } from "./styles";
import PropTypes from "prop-types";
const NotFound = ({ text }) => {
  return (
    <StyledNotFound>
      <div className="not-found-text">{text}</div>
    </StyledNotFound>
  );
};

NotFound.propTypes = {
 text: PropTypes.string,
};
export default NotFound;
