import React from "react";
import PropTypes from "prop-types";
import { StyledBoxCard } from "./styles";

const BoxCard = ({ imageSrc, title, amount }) => {
  return (
    <StyledBoxCard>
      <div className="box-wrapper">
        <div className="content">
          <img loading="lazy" src={imageSrc} alt="cart" className="box-image" />
          <p className="box-title">{title}</p>
        </div>
        <p className="box-amount">{amount}</p>
      </div>
    </StyledBoxCard>
  );
};

BoxCard.propTypes = {
  imageSrc: PropTypes.string,
  title: PropTypes.string,
  amount: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default BoxCard;
