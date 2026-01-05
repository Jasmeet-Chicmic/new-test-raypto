import PropTypes from "prop-types";
import React from "react";
import { Link } from "react-router-dom";
import ArrowIcons from "../ArrowIcons/ArrowIcons";
import FilterButtonGroup from "../Buttons/FilterButtonGroup";
import NumberDropdown from "../NumberDropdown/NumberDropdown";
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
  activeOption,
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
    <>
      <div className="leaderboard-home">
        <StyledSectionHeader className="hoe bet-header-main" style={style}>
          <div className="icon-group">
            <div className="flex gap-2 items-center">
              {renderIcon()}
              <span className="casino-text">{casinoText}</span>
            </div>
            {sideButton && sideButtonLink ? (
              <Link to={sideButtonLink}>
                <span className="view-all-text">{sideButton}</span>
              </Link>
            ) : null}
          </div>

          <div className="tabsbx" style={{ display: "flex" }}>
            {hasRecommended && (
              <div className="recommended-button">
                <button className="recommended-button-text">Recommended</button>
              </div>
            )}
            {hasFilterOptions && (
              <FilterButtonGroup
                className="filter-button-group"
                options={filterOptions}
                onOptionChange={onOptionChange} // Pass the callback for option change
                activeOption={activeOption} // Pass the active option from parent
              />
            )}

            {hasArrows && (
              <ArrowIcons className="number-arrows-icons" scrollLeft={scrollLeft} scrollRight={scrollRight} />
            )}
          </div>

          {/* <div className="numberofresults"></div> */}

        </StyledSectionHeader>
      </div>
    </>
  );
};

SectionHeader.propTypes = {
  iconHeader: PropTypes.element,
  sideButton: PropTypes.string,
  sideButtonLink: PropTypes.string,
  casinoText: PropTypes.string,
  hasRecommended: PropTypes.bool,
  hasArrows: PropTypes.bool,
  hasFilterOptions: PropTypes.bool,
  onOptionChange: PropTypes.func,
  filterOptions: PropTypes.array,
  activeOption: PropTypes.string,
  scrollLeft: PropTypes.func,
  scrollRight: PropTypes.func,
  style: PropTypes.object,
  iconRoute: PropTypes.string,
};

export default SectionHeader;
