import styled from "styled-components";

export const StyledRegisterModal = styled.div`
  .register-button {
    display: inline-flex;
    -webkit-box-align: center;
    align-items: center;
    -webkit-box-pack: center;
    justify-content: center;
    white-space: nowrap;
    transition: all 0.1s ease 0s;
    appearance: none;
    border: none;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    cursor: pointer;
    user-select: none;
    height: 40px;
    padding: 0px 12px;
    border-radius: 8px;
    background: linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%);
    box-shadow: 0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #C9FFB1, inset 0px -4px 0px #48AE25;
    border-radius: 6px;
    width: 100%;
    // margin: 24px 0px;

    &:hover {
      filter: brightness(110%);
    }
    span{
      font-weight: 700;
      font-style: normal;
      font-size: 16px;
      color: #FFFFFF;
      text-transform: none;
      letter-spacing: 0px;
      text-shadow: 0px 2px 3px rgba(45, 114, 13, 0.6);
    }
  }

  .form-group {
    margin-bottom: 18px;
    display: flex;
    flex-direction: column;
  }

  .form-label {
    color: #b1b6c6;
    font-size: 12px;
    font-style: normal;
    font-weight: bold;
    line-height: 14.4px;
    text-transform: uppercase;
    font-weight: bold;
  }

  .form-input {
    color: #fff;
    background-color: rgba(15, 17, 26, 0.55);
    width: 100%;
    height: 40px;
    padding-left: 15px;
    border-radius: 10px;
    margin-top: 11px;
  }

  .required {
    color: #ff4949;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 14.4px;
    text-transform: uppercase;
    font-weight: bold;
  }

  .toggle-fa-code-input {
    cursor: pointer;
    display: flex;
  }

  .toggle-fa-code-text {
    color: #b1b6c6;
    font-size: 14px;
    margin-right: 5px;
    cursor: pointer;
    font-weight: bold;
  }

  .toggle-fa-code-image {
    width: 7.133px;
    height: 5.599px;
    cursor: pointer;
    margin-top: 8px;
  }

  .fa-code-input {
    margin-bottom: 4px;
    color: #fff;
    background-color: rgba(15, 17, 26, 0.55);
    width: 100%;
    height: 40px;
    padding-left: 15px;
    border-radius: 10px;
    margin-top: 11px;
  }

  .required-message {
    color: #b1b6c6;
    font-size: 14px;
  }

  .spacing-inputs {
    margin-bottom: 24px;
  }

  .error-message {
    margin-top: 8px;
    color: rgb(255, 73, 73);
    font-size: 12px;
    font-weight: 500;
    font-style: normal;
  }

  .social-media-container {
    display: flex;
    padding: 12px 16px;
    justify-content: center;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }

  .info-text-container {
    margin-top: 20px;
  }

  .info-text {
    color: #b1b6c6;
    font-size: 14px;
    margin-right: 5px;
    width: 100%;
  }
`;
