import React, { useMemo } from "react";
import Button from "../../../Common/Buttons/Button";
import { StyleWalletDropdownButton, StyledWalletPanel, StyledCurrencyRow } from "./StyledWalletDropdownButton";
import { useAppDispatch, useAppSelector } from "../../../../store/hooks";
import { setOpenDropdown } from "../../../../store/slices/uiSlice";
import IMAGES from "../../../../assets/images";

const CURRENCIES = [
  { code: "BTC", amount: "0.000000000011", color: "#f7931a" ,icon:IMAGES.bitcoincurrency},
  { code: "SOL", amount: "0.000000000011", color: "#00d3b4" ,icon:IMAGES.solcurrency},
  { code: "DOGE", amount: "0.000000000011", color: "#c3a634" ,icon:IMAGES.dogecurrency},
  { code: "TRX", amount: "0.000000000011", color: "#ff002d" ,icon:IMAGES.trxcurrency},
  { code: "BNB", amount: "0.000000000011", color: "#f3ba2f" ,icon:IMAGES.bnbcurrency},
  { code: "ETH", amount: "0.000000000011", color: "#6374ff" ,icon:IMAGES.ethcurrency},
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
          <img src={IMAGES.CurrencySol} alt="Wallet" />
        </span>
        <span className="balance">{previewValue}</span>
        <span className={`caret ${openDropdown === "wallet" ? "open" : ""}`} />
        <span className="wallet-icon">
          <img src={IMAGES.WalletIcon2} alt="Wallet" />
        </span>
      </button>

      {openDropdown === "wallet" ? (
        <>
          <div
            className="ggsdgdfg"
            onClick={() => dispatch(setOpenDropdown(""))}
            style={{ position: "fixed", inset: 0, background: "transparent", cursor: "pointer" }}
          />
          <StyledWalletPanel className="wallet-bg">
            <div className="wallet-bg-blur">
                <div className="search-bar">
                <input placeholder="Search Currencies" />
                <button type="button">
                  <img src={IMAGES.SearchIcon} alt="search" />
                </button>
              </div>

              <div className="currency-list">
                {CURRENCIES.map((currency) => (
                  <StyledCurrencyRow key={currency.code} className="currency-item">
                    <span className="amount">{currency.amount}</span>
                    <span className="token">
                      {/* <i style={{ background: currency.color }} /> */}
                      <img src={currency.icon} alt="Wallet" />
                      {currency.code}
                    </span>
                  </StyledCurrencyRow>
                ))}
              </div>

              <button type="button" className="wallet-settings">
                <img src={IMAGES.Settings} alt="settings" />
                Wallet Settings
              </button>
            </div>
          </StyledWalletPanel>
        </>
      ) : null}
    </StyleWalletDropdownButton>
  );
};

export default WalletDropdownButton;

