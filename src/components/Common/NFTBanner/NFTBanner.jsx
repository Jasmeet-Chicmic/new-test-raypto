import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ReactComponent as NFT_LOANS } from "../../../assets/images/NFT_Loans.svg?react";
import { ReactComponent as ARROW_RIGHT } from "../../../assets/images/arrow-line-right.svg?react";
import LOANS_BANNER from "../../../assets/images/nft-loans-banner.webp";
import { StyledButtonsBanner, StyledNFTBanner } from "./styles";
import PropTypes from "prop-types";
const NFTBanner = ({ bannerOptions, isLoansBanner = false }) => {
  const [activeOption, setActiveOption] = useState(0);

  const handleOptionChange = (index) => {
    setActiveOption(index);
  };

  const { title, subTitle, color, buttonText, image, url, infoGraphics } =
    bannerOptions[activeOption];

  return (
    <>
      <StyledNFTBanner
        image={!isLoansBanner ? image : false}
        isLoansBanner={isLoansBanner}
      >
        {isLoansBanner ? (
          <div>
            <div className="title-banner">
              {title}{" "}
              {activeOption === 0 && <span style={{ color }}>0% FEES</span>}
            </div>
            {buttonText && (
              <Link to={url}>
                <button
                  className={`button-banner ${activeOption === 0 ? "button-first" : "button-second"
                    }`}
                >
                  {buttonText}
                </button>
              </Link>
            )}
            {subTitle && <div className="subtitle-banner">{subTitle}</div>}
            {infoGraphics && (
              <div className="container-info-graphics">
                <div className="info-graphic">
                  <div className="info-value">{infoGraphics.loans}</div>
                  <div className="info-title">Loans</div>
                </div>
                <div className="info-graphic">
                  <div className="info-value">{infoGraphics.totalLoanValue}</div>
                  <div className="info-title">Total Loan Value</div>
                </div>
                <div className="info-graphic">
                  <div className="info-value">{infoGraphics.activeLoans}</div>
                  <div className="info-title">Active Loans</div>
                </div>
                <Link to={"/nft/my-loans"}>
                  <div className="info-graphic hover">
                    <div className="info-value">
                      <NFT_LOANS />
                      <ARROW_RIGHT />
                    </div>
                    <div className="info-title">View My Loans</div>
                  </div>
                </Link>
              </div>
            )}
          </div>
        ) : (
          <>
            <div className="title-banner">
              {title}{" "}
              {activeOption === 0 && <span style={{ color }}>0% FEES</span>}
            </div>
            {buttonText && (
              <Link to={url}>
                <button
                  className={`button-banner ${activeOption === 0 ? "button-first" : "button-second"
                    }`}
                >
                  {buttonText}
                </button>
              </Link>
            )}
          </>
        )}
        {isLoansBanner && <img loading="lazy" src={LOANS_BANNER} alt=""></img>}
      </StyledNFTBanner>

      {!isLoansBanner ? (
        <StyledButtonsBanner>
          {bannerOptions.map((_, index) => (
            <div
              key={index}
              className="btn-switch"
              onClick={() => handleOptionChange(index)}
              style={{ cursor: activeOption === index ? "default" : "pointer" }}
              role="button"
              tabIndex={0}
              onKeyDown={()=>{}}
            >
              <div
                className={`btn-${activeOption === index ? "active" : "default"
                  }`}
              ></div>
            </div>
          ))}
        </StyledButtonsBanner>
      ) : null}
    </>
  );
};

NFTBanner.propTypes = {
  bannerOptions: PropTypes.array.isRequired,
  isLoansBanner: PropTypes.bool,
};

export default NFTBanner;
