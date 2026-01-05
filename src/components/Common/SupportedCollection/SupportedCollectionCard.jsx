import React, { useEffect, useRef, useState } from "react";
import { StyledSupportedCollection } from "./styles";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
const SupportedCollectionCard = ({ cardWidth }) => {
  return (
    <StyledSupportedCollection cardWidth={cardWidth}>
      <Link to={"#"}>
        <div className="image-collection"></div>
        <div className="content-section">
          <div className="avatar"></div>
          <div className="text">
            <div className="title-container">
              <div className="title">Crypto Punks</div>
            </div>
            <div className="description">
              CryptoPunks launched as a fixed set of 10,000 items in mid-2017
              and became one of the inspirations for the ERC-721 standard. They
              have been featured in places like The New York ...
            </div>
          </div>
        </div>
      </Link>
    </StyledSupportedCollection>
  );
};

SupportedCollectionCard.propTypes = {
  cardWidth: PropTypes.number.isRequired,
};

export default SupportedCollectionCard;
