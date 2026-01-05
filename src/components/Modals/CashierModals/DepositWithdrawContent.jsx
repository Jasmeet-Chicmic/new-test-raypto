import React, { useState } from "react";
import { ReactComponent as VISA_IMG } from "../../../assets/images/Frame (18).svg?react";
import { ReactComponent as DEBIT_IMG } from "../../../assets/images/Frame (19).svg?react";
import { ReactComponent as PAY_IMG } from "../../../assets/images/Frame (20).svg?react";
import { ReactComponent as GOOGLE_IMG } from "../../../assets/images/Frame (21).svg?react";
import BitcoinContent from "./BitcoinContent";
import BuyCryptoContent from "./BuyCryptoContent";
import ERC20Content from "./ERC20Content";
import EthereumContent from "./EthereumContent";
import LitecoinContent from "./LitecoinContent";
import NFTContent from "./NFTContent";
import RollbitContent from "./RollbitContent";
import SolanaContent from "./SolanaContent";
import { StyledModalContent } from "./styles";

import PropTypes from "prop-types";
const DepositWithdrawContent = ({ option }) => {
  const [selectedOption, setSelectedOption] = useState(null); // Use null instead of a boolean

  const handleOptionClick = (option) => {
    setSelectedOption(option);
  };

  const handleBack = () => {
    setSelectedOption("");
  };

  const renderComponent = () => {
    switch (selectedOption) {
      case "Bitcoin":
        return <BitcoinContent handleBack={handleBack} />;
      case "Ethereum":
        return <EthereumContent handleBack={handleBack} />;
      case "Litecoin":
        return <LitecoinContent handleBack={handleBack} />;
      case "Solana":
        return <SolanaContent handleBack={handleBack} />;
      case "Rollbit Coin":
        return <RollbitContent handleBack={handleBack} />;
      case "ERC-20":
        return <ERC20Content handleBack={handleBack} />;
      case "NFT":
        return <NFTContent handleBack={handleBack} />;
      case "Buy Crypto":
        return <BuyCryptoContent handleBack={handleBack} />;
      default:
        return null;
    }
  };

  return (
    <StyledModalContent>
      {/* {selectedOption ? (
        renderComponent()
      ) : (
        <>
          <h1 className="title">Deposit options</h1>
          <div className="options">
            <div className="option">
              <div className="icons-container">
                <img loading="lazy"
                  src="https://s2.coinmarketcap.com/static/img/coins/64x64/1.webp"
                  size="32"
                  className="icon-img"
                  alt=""
                />
              </div>
              <div className="option-title">
                Bitcoin<div className="option-subtitle">BTC</div>
              </div>
            </div>
            <div className="option">
              <div className="icons-container">
                <img loading="lazy"
                  src="https://s2.coinmarketcap.com/static/img/coins/64x64/1027.webp"
                  size="32"
                  className="icon-img"
                  alt=""
                />
              </div>
              <div className="option-title">
                Ethereum<div className="option-subtitle">ETH</div>
              </div>
            </div>
            <div className="option" onClick={() => handleOptionClick("Litecoin")}>
              <div className="icons-container">
                <img loading="lazy"
                  src="https://s2.coinmarketcap.com/static/img/coins/64x64/2.webp"
                  size="32"
                  className="icon-img"
                  alt=""
                />
              </div>
              <div className="option-title">
                Litecoin<div className="option-subtitle">LTC</div>
              </div>
            </div>
            <div className="option" onClick={() => handleOptionClick("Solana")}>
              <div className="icons-container">
                <img loading="lazy"
                  src="https://s2.coinmarketcap.com/static/img/coins/64x64/16116.webp"
                  size="32"
                  className="icon-img"
                  alt=""
                />
              </div>
              <div className="option-title">
                Solana<div className="option-subtitle">SOL</div>
              </div>
            </div>
            <div
              className="option"
              onClick={() => handleOptionClick("Rollbit Coin")}
            >
              <div className="icons-container">
                <svg
                  height="128"
                  viewBox="0 0 128 128"
                  width="128"
                  xmlns="http://www.w3.org/2000/svg"
                  size="32"
                  style={{
                    fill: "currentcolor",
                    width: "32px",
                    minWidth: "32px",
                    height: "auto",
                  }}
                >
                  <g fill="none" fill-rule="evenodd">
                    <rect
                      fill="#fea101"
                      fill-rule="nonzero"
                      height="128"
                      rx="64"
                      width="128"
                    ></rect>
                    <path
                      d="m105.5 64c0-19.0538-15.4587-34.5-34.528-34.5-.89 0-1.7722.0336-2.6453.0997l-52.3267 2.3646 35.6073 3.4682-.0204.0138 12.7262.9537-14.3151.1924c-4.2458 3.2488-7.7148 7.4604-10.0802 12.3083l-12.8195 1.5457 11.5268 1.4596c-1.4101 3.7635-2.1811 7.8388-2.1811 12.094s.771 8.3305 2.1811 12.094l-11.5268 1.4596 12.8195 1.5457c2.3647 4.8465 5.8323 9.057 10.0765 12.3054l14.3188.1952-12.7263.9537c.0068.0046.0137.0092.0205.0139l-35.6073 3.4682 52.3267 2.3646c.8731.0661 1.7553.0997 2.6453.0997 19.0693 0 34.528-15.4462 34.528-34.5zm-47.476 0c0 7.1452 5.797 12.9375 12.948 12.9375s12.948-5.7923 12.948-12.9375-5.797-12.9375-12.948-12.9375-12.948 5.7923-12.948 12.9375z"
                      fill="#fff"
                    ></path>
                  </g>
                </svg>
              </div>
              <div className="option-title">
                Raypto Coin<div className="option-subtitle">RLB</div>
              </div>
            </div>
            <div className="option" onClick={() => handleOptionClick("ERC-20")}>
              <div className="icons-container">
                <div className="multiple-icons">
                  <img loading="lazy"
                    src="https://s2.coinmarketcap.com/static/img/coins/64x64/18876.webp"
                    size="32"
                    className="icon-img"
                    alt=""
                  />
                  <img loading="lazy"
                    src="https://s2.coinmarketcap.com/static/img/coins/64x64/18852.webp"
                    size="32"
                    className="icon-img"
                    alt=""
                  />
                  <img loading="lazy"
                    src="https://s2.coinmarketcap.com/static/img/coins/64x64/1975.webp"
                    size="32"
                    className="icon-img"
                    alt=""
                  />
                </div>
              </div>
              <div className="option-title">
                <div>
                  ERC-20<div className="option-subtitle">(USDx, APE, and more)</div>
                </div>
              </div>
            </div>
            <div className="option" onClick={() => handleOptionClick("NFT")}>
              <div className="icons-container">
                <img loading="lazy"
                  src="https://rollbit.com/static/media/nfts-small-row-3.16563e82f1d06c321a44.webp"
                  alt=""
                  className="nft-img"
                />
              </div>
              <div className="option-title">
                NFT<div className="option-subtitle">1000+ Collections</div>
              </div>
            </div>
            {option === "Withdraw" ? (
              <div
                className="option"
                onClick={() => handleOptionClick("Buy Crypto")}
              >
                <div className="icons-container">
                  <div className="paying-methods">
                    <VISA_IMG />
                    <PAY_IMG />
                    <DEBIT_IMG />
                    <GOOGLE_IMG />
                  </div>
                </div>
                <div className="option-title">Buy Crypto</div>
              </div>
            ) : null}
          </div>
        </>
      )} */}
      <div></div>
    </StyledModalContent>
  );
};
DepositWithdrawContent.propTypes = {
  option: PropTypes.string.isRequired,
};

export default DepositWithdrawContent;
