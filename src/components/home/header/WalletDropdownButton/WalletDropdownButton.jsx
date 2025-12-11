import React, { useEffect, useMemo, useState } from "react";
import Button from "../../../Common/Buttons/Button";
import { StyleWalletDropdownButton, StyledWalletPanel, StyledCurrencyRow } from "./StyledWalletDropdownButton";
import { useAppDispatch, useAppSelector } from "../../../../store/hooks";
import { setOpenDropdown } from "../../../../store/slices/uiSlice";
import { setWalletBalance } from "../../../../store/slices/walletSlice";
import IMAGES from "../../../../assets/images";
import { useGetProfileQuery } from "../../../../store/api/userApi";
import { formatCurrency } from "../../../../utils/formatters";
import useWalletBalance from "../../../../hooks/useWalletBalance";

// Currency configuration with icons and colors
const CURRENCY_CONFIG = [
  { code: "BTC", color: "#f7931a", icon: IMAGES.bitcoincurrency },
  { code: "SOL", color: "#00d3b4", icon: IMAGES.solcurrency },
  { code: "DOGE", color: "#c3a634", icon: IMAGES.dogecurrency },
  { code: "TRX", color: "#ff002d", icon: IMAGES.trxcurrency },
  { code: "BNB", color: "#f3ba2f", icon: IMAGES.bnbcurrency },
  { code: "ETH", color: "#6374ff", icon: IMAGES.ethcurrency },
];

const WalletDropdownButton = () => {
  const dispatch = useAppDispatch();
  const { openDropdown } = useAppSelector((state) => state.ui);

  // Fetch user profile to get initial wallet balance
  const { data: profileData, isLoading } = useGetProfileQuery();

  // Use socket-based real-time wallet balance from Redux
  const walletBalanceFromSocket = useWalletBalance();

  // Use socket balance if available (non-zero), otherwise fall back to profile data
  const walletAmount = walletBalanceFromSocket?.totalBalance > 0
    ? walletBalanceFromSocket.totalBalance
    : (profileData?.data?.walletAmount || 0);

  // Initialize Redux wallet balance from profile data on first load
  useEffect(() => {
    if (profileData?.data?.walletAmount && (!walletBalanceFromSocket?.totalBalance || walletBalanceFromSocket.totalBalance === 0)) {
      dispatch(setWalletBalance({
        totalBalance: profileData.data.walletAmount,
        withdrawableBalance: profileData.data.walletAmount,
        nonWithdrawableBalance: 0,
      }));
    }
  }, [profileData, dispatch, walletBalanceFromSocket?.totalBalance]);

  const [selectedCurrency, setSelectedCurrency] = useState(CURRENCY_CONFIG[0]);
  const [searchTerm, setSearchTerm] = useState("");

  // Create currencies array with wallet balance
  const currencies = useMemo(() => {
    return CURRENCY_CONFIG.map((currency) => ({
      ...currency,
      amount: formatCurrency(walletAmount, { smallDecimals: 12 }),
    }));
  }, [walletAmount]);

  const filteredCurrencies = useMemo(() => {
    if (!searchTerm.trim()) {
      return currencies;
    }
    const term = searchTerm.trim().toLowerCase();
    return currencies.filter(
      (currency) =>
        currency.code.toLowerCase().includes(term) ||
        currency.amount.toLowerCase().includes(term)
    );
  }, [searchTerm, currencies]);

  // Get selected currency with updated amount
  const selectedCurrencyWithAmount = useMemo(() => {
    const found = currencies.find((c) => c.code === selectedCurrency.code);
    return found || currencies[0];
  }, [currencies, selectedCurrency.code]);

  const toggleDropdown = () => {
    dispatch(setOpenDropdown(openDropdown === "wallet" ? "" : "wallet"));
  };

  const handleCurrencySelect = (currency) => {
    setSelectedCurrency(currency);
    dispatch(setOpenDropdown(""));
  };

  return (
    <StyleWalletDropdownButton>
      <button type="button" className="wallet-pill wallet-currency" onClick={toggleDropdown}>
        <span className="token-icon">
          <img src={selectedCurrencyWithAmount?.icon ?? IMAGES.CurrencySol} alt="Wallet" />
        </span>
        <span className="balance flex gap-4">
          <span className="currency hidden lg:inline-flex">{selectedCurrencyWithAmount?.code}</span>
          <span className="amount">
            {isLoading ? "..." : selectedCurrencyWithAmount?.amount}
          </span>
        </span>
        <span className={`caret ${openDropdown === "wallet" ? "open" : ""}`} />
        <span className="wallet-icon !hidden md:inline-flex">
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
                <input
                  placeholder="Search Currencies"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
                <button type="button">
                  <img src={IMAGES.SearchIcon} alt="search" />
                </button>
              </div>

              <div className="currency-list">
                {filteredCurrencies.map((currency) => (
                  <StyledCurrencyRow
                    key={currency.code}
                    className="currency-item"
                    onClick={() => handleCurrencySelect(currency)}
                  >
                    <span className="amount">
                      {isLoading ? "..." : currency.amount}
                    </span>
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
