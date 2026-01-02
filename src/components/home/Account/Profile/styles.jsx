import styled from "styled-components";

export const StyleProfile = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 1170px;
  gap: 15px;
  // background: #1a1d29;
  color: #b1b6c6;
  background: linear-gradient(90deg, rgba(87, 142, 74, 0.15) 0%, rgba(123, 130, 122, 0.15) 100%);
  border: 1px solid #355421;
  box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.25);
  border-radius: 6px;
  padding: 24px;

  @media screen and (max-width: 768px) {
    padding: 12px;
  }

  .register-button{
    background: linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%);
    box-shadow: 0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #C9FFB1, inset 0px -4px 0px #48AE25;
    border-radius: 6px;
    color: #ffffff;
    padding: 12px;
    font-weight: 600;
    font-style: normal;
    font-size: 16px;
    text-shadow: 0px 2px 4px #2D720D99;
    border-radius: 6px;
  }

  .section-container {
    background: linear-gradient(270.03deg, rgba(17, 95, 0, 0.15) -154.88%, rgba(129, 129, 129, 0.15) -10.36%, rgba(64, 150, 45, 0.15) 155.58%);
    border: 1px solid #355421;
    // box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.25);
    backdrop-filter: blur(35px);
    border-radius: 10px;
    padding: 24px;
    
    @media screen and (max-width: 768px) {
      padding: 12px;
    }

    .section-title {
      display: flex;
      -webkit-box-align: center;
      align-items: center;
      margin-bottom: 24px;
      color:#7AC753;
      gap: 12px;
      font-weight: 600;
      font-style: normal;
      font-size: 16px;
    }

    .title-status {
      display: flex;
      align-items: center;
      margin-bottom: 24px;
      gap: 16px;

      .status {
        display: flex;
        font-size: 14px;
        font-weight: 500;
        font-style: normal;

        svg {
          fill: currentcolor;
          width: 16px;
          min-width: 16px;
          height: auto;
        }
      }
    }

    .btn-show {
      text-transform: none;
      font-size: 14px;
      font-weight: 700;
      font-style: normal;
      cursor: pointer;
      color: #7AC753;

      &:hover {
        color: #7AC753;
        text-decoration: underline;
      }
    }
  }

  .input-label {
    
    color: #97B588;
    margin-bottom: 20px;
    font-size: 14px;
    font-style: normal; 
  }

  .input-container {
    display: flex;
    -webkit-box-align: center;
    align-items: center;
    height: 50px;
    min-height: 50px;
    width: 100%;
    padding: 0px 5px 0px 15px;
    transition: background 0.1s ease 0s;
    background: rgba(22, 21, 23, 0.5);
    border-radius: 6px;

    &:focus-within {
      // border: 1px solid rgb(255, 255, 193);
      // box-shadow: rgb(255, 252, 57) 0px 0px 1px inset, rgb(255, 93, 0) 0px 0px 4px;
    }

    input {
      width: 100%;
      height: 100%;
      color: rgb(255, 255, 255);
      font-style: normal;
      font-size: 14px;

      outline: none;
      border: none;
      background: none;
      overflow: visible;
    }
  }

  .change-button {
    background: linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%);
    box-shadow: 0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #C9FFB1, inset 0px -4px 0px #48AE25;
    border-radius: 6px;
    color: #ffffff;
    padding: 8px 20px;
    font-weight: 600;
    font-style: normal;
    font-size: 14px;
    text-shadow: 0px 2px 4px #2D720D99;
    border-radius: 6px;

    &:hover {
      filter: brightness(110%);
    } 

    &:disabled {
      opacity: 0.5;
      cursor: default;
    } 
  }

  .checkbox-container {
    border-radius: 8px;
    background: rgba(203, 215, 255, 0.03);
    display: flex;
    -webkit-box-align: center;
    align-items: center;
    margin-top: 16px;
    min-height: 50px;
    padding: 0px 16px;

    .input-checkbox {
      box-sizing: border-box;
      padding: 0;
      display: none;
    }
  }

  .social-media {
    border-radius: 8px;
    background: rgba(203, 215, 255, 0.03);
    display: flex;
    -webkit-box-align: center;
    align-items: center;
    margin-top: 16px;
    min-height: 50px;
    padding: 0px 16px;
    font-size: 14px;
    font-weight: 500;
    font-style: normal;
    color: #b1b6c6;
  }

  .svg {
    fill: currentcolor;
    width: 18px;
    min-width: 18px;
    height: auto;
  }

  .subtitle-container {
    display: flex;
    -webkit-box-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    justify-content: space-between;
    color: #97B588;
    font-size: 14px;
    font-weight: 500;
    font-style: normal;

    .text-icon {
      display: flex;
      align-items: center;
    }

    .total {
      span {
        margin-left: 4px;
        color: #7AC753;
      }
    }
  }

  .title-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 24px;
  }

  .referral-button {
    background: linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%);
    box-shadow: 0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #C9FFB1, inset 0px -4px 0px #48AE25;
    border-radius: 6px;
    color: #ffffff;
    padding: 8px 20px;
    font-weight: 600;
    font-style: normal;
    font-size: 16px;
    text-shadow: 0px 2px 4px #2D720D99;
    border-radius: 6px;

    &:hover {
      filter: brightness(110%);
    }
  }

  .section-divider {
    margin-top: 30px;
    padding-top: 20px;
    border-top: 1px solid rgb(48, 53, 69);
    font-size: 14px;
    font-weight: 500;
    font-style: normal;
  }

  .submit-button {
    display: flex;
    align-items: center;
    justify-content: center;
    white-space: nowrap;
    transition: all 0.1s ease 0s;
    appearance: none;
    border: none;
    cursor: pointer;
    user-select: none;
    height: 40px;
    padding: 0px 20px;
    background: linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%);
    box-shadow: 0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #C9FFB1, inset 0px -4px 0px #48AE25;
    border-radius: 6px;
    font-style: normal;
    font-weight: 600;
    font-size: 16px;
    line-height: 19px;
    text-align: center;
    color: #FFFFFF;
    text-shadow: 0px 1.62069px 2.43103px rgba(45, 114, 13, 0.6);

    &:not(:disabled) {
      &:hover {
        filter: brightness(110%);
      }
    }

    &:disabled {
      opacity: 0.5;
      cursor: default;
    }
  }

  .required {
    color: rgb(255, 73, 73);
    vertical-align: middle;
    font-size: 12px;
  }

  .description-text {
    margin: 0px 0px 16px;
    line-height: 1.6;
    font-size: 16px;
    font-weight: 500;
    font-style: normal;
    color: #97B588;
  }

  .title-button {
    display: flex;
    align-items: center;
  }

  .toast {
    position: fixed;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    padding: 10px 20px;
    background-color: rgba(0, 0, 0, 0.8);
    color: white;
    border-radius: 4px;
  }
`;

export const StyledUserContainer = styled.div`
  border-radius: 8px;
  background: rgba(203, 215, 255, 0.03);
  padding: 24px;
  margin-bottom: 24px;
  display: flex;
  flex-direction: column;
  -webkit-box-align: center;
  align-items: center;
  background: linear-gradient(90deg, #222B20 0%, #2C4928 50%, #2B4333 100%);
  border-radius: 12px;
  border: 1px solid #336722;
  // box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.25);

  .rank-logo {
    display: inline-flex;
    -webkit-box-align: center;
    align-items: center;
    -webkit-box-pack: center;
    justify-content: center;
    min-width: 70px;
    width: 70px;
    min-height: 70px;
    height: 70px;

    img {
      width: 96%;
    }
  }

  .user-info-container {
    flex: 1 1 0%;
    min-width: 0px;
    padding-left: 24px;
    width: 100%;
  }

  .user-name {
    font-style: normal;
    font-weight: 600;
    font-size: 15px;
    line-height: 18px;
    display: flex;
    align-items: center;
    color: #97B588;
    margin-bottom: 8px;
  }

  .progress-bar {
    width: 100%;
    height: 14px;
    background: linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%);
    box-shadow: 0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #C9FFB1, inset 0px -2px 0px #48AE25;
    border-radius: 30px;
  }
  .rank-title {
    color: #7AC753;
    font-weight: 600;
    font-style: normal;
    font-size: 16px;
  }

  .rank-small-logo {
    display: inline-flex;
    -webkit-box-align: center;
    align-items: center;
    -webkit-box-pack: center;
    justify-content: center;
    min-width: 24px;
    width: 24px;
    min-height: 24px;
    height: 24px;

    img {
      width: 72%;
    }
  }

  .level-container {
    display: flex;
    -webkit-box-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    justify-content: space-between;
    flex-wrap: wrap;
    // padding-top: 8px;

    .level-section {
      display: flex;
      -webkit-box-align: center;
      align-items: center;
      padding-top: 5px;
      column-gap: 6px;

      .rank-info {
        color: #97B588;
        font-weight: 600;
        font-style: normal;
        font-size: 13px;
      }
      .rank-title {
        color: #7AC753;
        font-weight: 600;
        font-style: normal;
        font-size: 13px;
      }

      .rank-small-logo {
        display: inline-flex;
        -webkit-box-align: center;
        align-items: center;
        -webkit-box-pack: center;
        justify-content: center;
        min-width: 24px;
        width: 24px;
        min-height: 24px;
        height: 24px;

        img {
          width: 72%;
        }
      }
    }
  }

  @media (min-width: 800px) {
    flex-direction: row;
  } 
`;
