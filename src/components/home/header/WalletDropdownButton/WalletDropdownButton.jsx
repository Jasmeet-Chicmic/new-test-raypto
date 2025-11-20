import React, { useMemo } from "react";
import Button from "../../../Common/Buttons/Button";
import { StyleWalletDropdownButton, StyledWalletPanel, StyledCurrencyRow } from "./StyledWalletDropdownButton";
import { useAppDispatch, useAppSelector } from "../../../../store/hooks";
import { setOpenDropdown } from "../../../../store/slices/uiSlice";
import IMAGES from "../../../../assets/images";

const CURRENCIES = [
  { code: "BTC", amount: "0.000000000011", color: "#f7931a" },
  { code: "SOL", amount: "0.000000000011", color: "#00d3b4" },
  { code: "DOGE", amount: "0.000000000011", color: "#c3a634" },
  { code: "TRX", amount: "0.000000000011", color: "#ff002d" },
  { code: "BNB", amount: "0.000000000011", color: "#f3ba2f" },
  { code: "ETH", amount: "0.000000000011", color: "#6374ff" },
];

const WalletDropdownButton = () => {
  const dispatch = useAppDispatch();
  const { openDropdown } = useAppSelector((state) => state.ui);

  const previewValue = useMemo(() => "0000.000000000…", []);

  const toggleDropdown = () => {
    dispatch(setOpenDropdown(openDropdown === "wallet" ? "" : "wallet"));
  };

  return (
    <StyleWalletDropdownButton>
      <button type="button" className="wallet-pill wallet-currency" onClick={toggleDropdown}>
        <span className="token-icon">
          <img src={IMAGES.WalletIcon} alt="Wallet" />
        </span>
        <span className="balance">{previewValue}</span>
        <span className={`caret ${openDropdown === "wallet" ? "open" : ""}`} />
        <span className="wallet-icon">
          <img src={IMAGES.WalletIcon} alt="Wallet" />
        </span>
      </button>

      {openDropdown === "wallet" ? (
        <>
          <div
            onClick={() => dispatch(setOpenDropdown(""))}
            style={{ position: "fixed", inset: 0, background: "transparent", cursor: "pointer" }}
          />
          <StyledWalletPanel>
            <div className="search-bar">
              <input placeholder="Search Currencies" />
              <button type="button">
                <svg width="14" height="14" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M9 16a7 7 0 100-14 7 7 0 000 14z"
                    stroke="#8cf78b"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path d="M19 19l-4-4" stroke="#8cf78b" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="currency-list">
              {CURRENCIES.map((currency) => (
                <StyledCurrencyRow key={currency.code}>
                  <span className="amount">{currency.amount}</span>
                  <span className="token">
                    <i style={{ background: currency.color }} />
                    {currency.code}
                  </span>
                </StyledCurrencyRow>
              ))}
            </div>

            <button type="button" className="wallet-settings">
              <img src={IMAGES.Settings} alt="settings" />
              Wallet Settings
            </button>
          </StyledWalletPanel>
        </>
      ) : null}
    </StyleWalletDropdownButton>
  );
};

export default WalletDropdownButton;

