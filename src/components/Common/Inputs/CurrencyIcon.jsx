import React from "react";
import PropTypes from "prop-types";
const CurrencyIcon = (props) => {
  if (props.src) {
    return <img loading="lazy" src={props.src} alt="currency" {...props} />;
  }

  return (
    <svg fill="none" viewBox="0 0 96 96" style={{ width: "100%" }} {...props}>
      <path d="M96 48c0 26.51-21.49 48-48 48S0 74.51 0 48 21.49 0 48 0s48 21.49 48 48Z" fill="#627EEA" />
      <path opacity=".6" d="M49.5 12v26.61L72 48.66 49.5 12Z" fill="#fff" />
      <path d="M49.5 12 27 48.66l22.5-10.05V12Z" fill="#fff" />
      <path opacity=".6" d="M49.5 65.91V84L72 52.845 49.5 65.91Z" fill="#fff" />
      <path d="M49.5 84V65.895L27 52.845 49.5 84Z" fill="#fff" />
      <path opacity=".2" d="M49.5 61.725 72 48.66 49.5 38.61v23.115Z" fill="#fff" />
      <path opacity=".6" d="m27 48.66 22.5 13.065V38.61L27 48.66Z" fill="#fff" />
    </svg>
  );
};

CurrencyIcon.propTypes = {
  src: PropTypes.string,
};
export default CurrencyIcon;

