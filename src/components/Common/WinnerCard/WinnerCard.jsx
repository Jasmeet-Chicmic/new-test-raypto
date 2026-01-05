import React from "react";
import { StyledWinnerCard } from "./styles";
import PropTypes from "prop-types";
const WinnerCard = ({ imgSrc, cartIconSrc, username, price }) => {
  return (
    <StyledWinnerCard>
      <div className="card-content">
        <img loading="lazy" src={imgSrc} alt="cart" className="card-image" />
        <div className="user-details">
          <img loading="lazy" src={cartIconSrc} alt="cart" className="cart-icon" />
          <p className="username">{username}</p>
        </div>
        <p className="price">{`$${price}`}</p>
      </div>
    </StyledWinnerCard>
  );
};

WinnerCard.propTypes = {
    imgSrc: PropTypes.string,
    cartIconSrc: PropTypes.string,
    username: PropTypes.string,
    price: PropTypes.number,
};
export default WinnerCard;
