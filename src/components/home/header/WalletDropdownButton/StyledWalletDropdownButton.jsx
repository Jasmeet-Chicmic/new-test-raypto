import styled from "styled-components";

export const StyleWalletDropdownButton = styled.div`
  position: relative;

  .wallet-pill {
    border: none;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    // height: 42px;
    // padding: 0 10px 0 8px;
    // border-radius: var(--r-md);
    // background: linear-gradient(180deg, #12261a 0%, #0b130d 100%);
    // border: 1px solid rgba(85, 253, 121, 0.25);
    // box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.15);
    cursor: pointer;

    .token-icon {
      width: 26px;
      height: 26px;
      border-radius: var(--r-50);
      // background: linear-gradient(145deg, #4cfec0, #37c88f);
      background: #1c201a;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 0.8rem;
      color: #052513;
    }

    .balance {
      color: #97B588;
      font-weight: 600;
      font-size: 0.92rem;
    }

    .caret {
      width: 20px;
      height: 20px;
      transition: transform 0.15s ease;
      transform-origin: center;
      position: relative;
    }
    .caret::after{
      content: "";
      position: absolute;
      left: 0%;
      right: 0%;
      border-left: 2px solid #97B588;
      border-top: 2px solid #97B588;
      transform: rotate(225deg);
      top: 3px;
      width: 10px;
      height: 10px;
      transition: transform 0.15s ease;
    }

    .caret.open::after{
      transform: rotate(-315deg);      
      top:7px;
    }

    .wallet-icon {
      width: 38px;
      height: 38px;
      background: var(--grad-green);
      box-shadow: 0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #C9FFB1, inset 0px -2px 0px #48AE25;
      border-radius: var(--r-sm);
      display: inline-flex;
      align-items: center;
      justify-content: center;

      img {
        width: 18px;
        height: 18px;
        object-fit: contain;
        filter: drop-shadow(0px 6px 4px rgba(132, 23, 201, 0.25));
      }
    }
  }
`;

export const StyledWalletPanel = styled.div`
  position: absolute;
  top: 55px;
  left: -5px;
  width: 260px;
  padding: 0px;
  z-index: 25;
  // background: linear-gradient(270.03deg, rgba(17, 95, 0, 0.15) -154.88%, rgba(129, 129, 129, 0.15) -10.36%, rgba(64, 150, 45, 0.15) 155.58%);
  // border: 1px solid #355421;
  // box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.25);
  // backdrop-filter: blur(35px);
  // border-radius: var(--r-sm);
 
  .search-bar {
    display: flex;
    align-items: center;
    background: linear-gradient(270.86deg, rgba(32, 19, 82, 0.65) -34.88%, rgba(47, 82, 43, 0.65) 11.84%, rgba(32, 36, 31, 0.65) 116.59%, rgba(75, 15, 117, 0.65) 158.08%);
    border: 1px solid rgba(74, 175, 39, 0.5);
    border-radius: var(--r-sm);
    height:40px;
    margin:12px;

    input {
      flex: 1;
      border: none;
      background: transparent;
      color: #7AC753;
      padding: 0.45rem 0.75rem;
      font-size: 0.85rem;
      outline: none;
    }

    button {
      border: none;
      background: transparent;
      padding: 0.35rem 0.6rem;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
  }

  .currency-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-height: 260px;
    overflow-y: auto;
    padding-right: 4px;
    margin:12px 12px 0;
    @media screen and (orientation: landscape) and (max-width: 1024px) {
      max-height:unset;
    } 
  }

  .wallet-settings {
    margin-top: 16px;
    width: 100%;
    border: none;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    justify-content: center;
    cursor: pointer;
    padding: 13px;
    color: white;
    text-shadow:0px 0px 8px rgba(0,0,0,0.8);

    img {
      width: 18px;
      height: 18px;
      filter: drop-shadow(0px 20px 20px rgba(0, 0, 0, 0.5)) invert(1) sepia(1) saturate(0) brightness(200);
    }
  }
    .wallet-bg-blur{
      @media screen and (orientation: landscape) and (max-width: 1024px) {
        max-height: 250px;
        overflow-y: auto;
        overflow-x: hidden;
        scrollbar-width: none;
        transform: translateX(0%);
      }
    }
`;

export const StyledCurrencyRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #3C1D4466;
  border-radius: var(--r-sm);
  padding: 0.55rem 0.75rem;
  // border: 1px solid rgba(255, 255, 255, 0.06);

  .amount {
    color: #97B588;
    font-size: 14px;
  }

  .token {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: #e9ffe6;
    font-weight: 600;

    i {
      width: 10px;
      height: 10px;
      border-radius: var(--r-50);
      display: inline-block;
    }
  }
`;

