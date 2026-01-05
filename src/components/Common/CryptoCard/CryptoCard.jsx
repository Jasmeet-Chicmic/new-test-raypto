import React from "react";
import { StyledCryptoCard } from "./styles";
import PropTypes from "prop-types";

const CryptoCard = ({ imageSrc, symbol, value, percentage }) => {
  return (
    <StyledCryptoCard>
      <div className="padding-wrapper">
        <div className="card-wrapper">
          <img loading="lazy" src={imageSrc} alt="crypto" className="crypto-image" />
          <p className="symbol">{symbol}</p>
          <p className="value">{value}</p>
          <p className="percentage">{percentage}</p>
          <div className="leverage-info">
            <p className="leverage-text">1000 x Leverage</p>
          </div>
        </div>
      </div>
    </StyledCryptoCard>
  );
};

CryptoCard.propTypes = {
    imageSrc: PropTypes.string,
    symbol: PropTypes.string,
    value: PropTypes.string,
    percentage: PropTypes.string,
};

export default CryptoCard;
