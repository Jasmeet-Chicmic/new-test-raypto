import React from "react";
import Modal from "./Modal";
import { StyleNFTMarketplaceWelcome } from "./styles";
import PropTypes from "prop-types";
const CryptoTrading = ({ isOpen, onClose }) => {
  return (
    <Modal maxWidth={640} isOpen={isOpen}>
      <StyleNFTMarketplaceWelcome
        url={
          ""
        }
      >
        <div className="content-container">
          <h1 className="heading" style={{ margin: "0px" }}>
            CRYPTO TRADING
          </h1>
          <p>
            Crypto Trading is not an activity covered by our gaming license and
            is offered by Raypto independently.
          </p>
          <button className="acknowledge-button" onClick={onClose}>
            I Acknowledge
          </button>
        </div>
      </StyleNFTMarketplaceWelcome>
    </Modal>
  );
};

CryptoTrading.propTypes = {
 isOpen: PropTypes.bool,
 onClose: PropTypes.func,
};

export default CryptoTrading;
