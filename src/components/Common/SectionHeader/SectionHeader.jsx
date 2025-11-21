import PropTypes from "prop-types";
import React from "react";
import { Link } from "react-router-dom";
import ArrowIcons from "../ArrowIcons/ArrowIcons";
import FilterButtonGroup from "../Buttons/FilterButtonGroup";
import { StyledSectionHeader } from "./styles";

const SectionHeader = ({
  iconHeader: Icon,
  sideButton,
  sideButtonLink,
  casinoText,
  hasRecommended,
  hasArrows = true,
  hasFilterOptions,
  onOptionChange,
  filterOptions,
  scrollLeft,
  scrollRight,
  style,
  iconRoute = "",
}) => {
  const renderIcon = () => {
    if (!Icon) return null;
    
    const iconElement = <Icon className="icon-header" />;
    
    if (iconRoute && iconRoute.trim() !== "") {
      return (
        <Link to={iconRoute} className="icon-link">
          {iconElement}
        </Link>
      );
    }
    
    return iconElement;
  };

  return (
    <StyledSectionHeader style={style}>
      <div className="icon-group">
        {renderIcon()}
        <span className="casino-text">{casinoText}</span>
        {sideButton && sideButtonLink ? (
          <Link to={sideButtonLink}>
            <span className="view-all-text">{sideButton}</span>
          </Link>
        ) : null}
      </div>

      <div style={{ display: "flex" }}>
        {hasRecommended && (
          <div className="recommended-button">
            <button className="recommended-button-text">Recommended</button>
          </div>
        )}
        {hasFilterOptions && (
          <FilterButtonGroup
            options={filterOptions}
            onOptionChange={onOptionChange} // Pass the callback for option change
          />
        )}
        {hasArrows && (
          <ArrowIcons scrollLeft={scrollLeft} scrollRight={scrollRight} />
        )}
      </div>
    </StyledSectionHeader>
  );
};

SectionHeader.propTypes = {
  casinoText: PropTypes.string.isRequired,
  icon1Src: PropTypes.string.isRequired,
  icon2Src: PropTypes.string.isRequired,
};

export default SectionHeader;
