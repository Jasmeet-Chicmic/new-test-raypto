import styled from "styled-components";
import BANNER from "../../../../assets/images/referrals-banner.jpg";

export const StyleReferralBanner = styled.div`
  position: relative;
  // margin-bottom: 24px;
  border-radius: 8px;
  // background-position: 100% 100%;
  // background-size: cover;
  // background-repeat: no-repeat;
  // background-image: url(${BANNER});
  padding: 32px;
  color: #b1b6c6;
  background: linear-gradient(90deg, rgba(87, 142, 74, 0.15) 0%, rgba(123, 130, 122, 0.15) 100%);
  border: 1px solid #355421;
  // box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.25);
  border-radius: 6px;
  margin-bottom: 12px;

  .banner-title {
    max-width: 400px;
    padding-bottom: 4px;
    text-transform: uppercase;
    color: rgb(255, 255, 255);
    font-size: 28px;
    font-weight: 800;
    font-style: normal;
  }

  .content-section {
    display: flex;
    -webkit-box-align: center;
    align-items: center;
    gap: 16px 64px;
    padding: 24px 0px 32px;
  }

  .text {
    padding-bottom: 8px;
    font-size: 14px;
    font-weight: 500;
    font-style: normal;
  }

  .value {
    color: rgb(255, 255, 255);
    font-size: 18px;
    font-weight: 700;
    font-style: normal;
  }

  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    white-space: nowrap;
    transition: all 0.1s ease 0s;
    appearance: none;
    border: none; 
    letter-spacing: 0.5px;
    cursor: pointer;
    user-select: none;
    height: 48px;
    padding: 0px 24px;
    border-radius: 8px;
    font-weight: 700;
    font-style: normal;
    font-size: 14px;
    color: #ffffff;
    background: linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%);
    box-shadow: 0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #C9FFB1, inset 0px -4px 0px #48AE25;
    border-radius: 6px;
  }
`;
