import React from "react";
import { StyledPageTitle } from "./styles";
import PropTypes from "prop-types";
const PageTitle = ({ icon: Icon, title }) => {
  return (
    <StyledPageTitle>
      <Icon />
      {title}
    </StyledPageTitle>
  );
};
PageTitle.propTypes = {
 icon: PropTypes.node,
 title: PropTypes.string,
};
export default PageTitle;
