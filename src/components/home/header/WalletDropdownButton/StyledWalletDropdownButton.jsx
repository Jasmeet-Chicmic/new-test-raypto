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
    // border-radius: 12px;
    // background: linear-gradient(180deg, #12261a 0%, #0b130d 100%);
    // border: 1px solid rgba(85, 253, 121, 0.25);
    // box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.15);
    cursor: pointer;

    .token-icon {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      background: linear-gradient(145deg, #4cfec0, #37c88f);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 0.8rem;
      color: #052513;
    }

    .balance {
      color: #edfdf0;
      font-weight: 600;
      font-size: 0.92rem;
    }

    .caret {
      width: 0;
      height: 0;
      border-left: 6px solid transparent;
      border-right: 6px solid transparent;
      border-top: 6px solid #81ff7b;
      transition: transform 0.15s ease;
    }

    .caret.open {
      transform: rotate(180deg);
    }

    .wallet-icon {
      width: 38px;
      height: 38px;
      background: linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%);
      box-shadow: 0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #C9FFB1, inset 0px -2px 0px #48AE25;
      border-radius: 6px;
      display: inline-flex;
      align-items: center;
      justify-content: center;

      img {
        width: 18px;
        height: 18px;
        object-fit: contain;
      }
    }
  }
`;

export const StyledWalletPanel = styled.div`
  position: absolute;
  top: 50px;
  right: 0;
  width: 260px;
  background: linear-gradient(180deg, rgba(14, 36, 21, 0.96), rgba(6, 12, 9, 0.96));
  border: 1px solid rgba(116, 255, 138, 0.18);
  border-radius: 26px;
  box-shadow: 0 25px 70px rgba(0, 0, 0, 0.45);
  padding: 14px;
  z-index: 25;

  .search-bar {
    display: flex;
    align-items: center;
    background: rgba(36, 84, 46, 0.55);
    border: 1px solid rgba(103, 255, 152, 0.25);
    border-radius: 12px;
    margin-bottom: 12px;

    input {
      flex: 1;
      border: none;
      background: transparent;
      color: #d8fddd;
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
  }

  .wallet-settings {
    margin-top: 16px;
    width: 100%;
    border: none;
    border-radius: 14px;
    background: linear-gradient(90deg, #8bff46, #5fff51);
    color: #063314;
    font-weight: 700;
    padding: 0.65rem 1rem;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    justify-content: center;
    cursor: pointer;

    img {
      width: 18px;
      height: 18px;
    }
  }
`;

export const StyledCurrencyRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(7, 13, 10, 0.75);
  border-radius: 12px;
  padding: 0.55rem 0.75rem;
  border: 1px solid rgba(255, 255, 255, 0.06);

  .amount {
    color: #f6fff5;
    font-size: 0.82rem;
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
      border-radius: 50%;
      display: inline-block;
    }
  }
`;

