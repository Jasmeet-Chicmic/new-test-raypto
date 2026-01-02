import React, { useEffect, useMemo, useState } from "react";
import Button from "../../../Common/Buttons/Button";
import {
  StyleWalletDropdownButton,
  StyledWalletPanel,
  StyledCurrencyRow,
} from "./StyledWalletDropdownButton";
import { useAppDispatch, useAppSelector } from "../../../../store/hooks";
import { setOpenDropdown } from "../../../../store/slices/uiSlice";
import { setWalletDetails } from "../../../../store/slices/walletSlice";
import IMAGES from "../../../../assets/images";
import { useGetProfileQuery } from "../../../../store/api/userApi";
import { formatCurrency, formatFullBalance } from "../../../../utils/formatters";
import useWalletBalance from "../../../../hooks/useWalletBalance";
import { CURRENCY, CURRENCY_INFO } from "../../../../constants/constants";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ROUTE_CONSTANTS } from "../../../../constants/routes.constants";
import { Tooltip } from "react-tooltip";

const WalletDropdownButton = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { openDropdown } = useAppSelector((state) => state.ui);

  // Fetch user profile to get wallet details
  const { data: profileData, isLoading } = useGetProfileQuery();

  // Use socket-based real-time wallet details from Redux
  const walletDetailsFromRedux = useWalletBalance();

  // Get walletDetails from profile data
  const walletDetailsFromProfile = profileData?.data?.walletDetails || [];

  // Initialize Redux walletDetails from profile data on first load
  useEffect(() => {
    if (walletDetailsFromProfile.length > 0) {
      dispatch(setWalletDetails(walletDetailsFromProfile));
    }
  }, [walletDetailsFromProfile, dispatch]);

  // Merge profile data with Redux data (Redux takes precedence for real-time updates)
  const mergedWalletDetails = useMemo(() => {
    const merged = {};

    // First, add all from profile
    walletDetailsFromProfile.forEach((detail) => {
      if (detail.currency) {
        merged[detail.currency] = {
          totalBalance: detail.totalBalance || 0,
          withdrawableBalance:
            detail.withdrawableBalance || detail.totalBalance || 0,
          nonWithdrawableBalance: detail.nonWithdrawableBalance || 0,
        };
      }
    });

    // Then override with Redux values (real-time socket updates)
    if (walletDetailsFromRedux) {
      Object.keys(walletDetailsFromRedux).forEach((currency) => {
        merged[currency] = walletDetailsFromRedux[currency];
      });
    }

    return merged;
  }, [walletDetailsFromProfile, walletDetailsFromRedux]);

  // Build currencies array from walletDetails using CURRENCY_INFO
  const currencies = useMemo(() => {
    // Get all available currencies from CURRENCY constant
    return Object.entries(CURRENCY)
      .map(([code, value]) => {
        const info = CURRENCY_INFO[value];
        if (!info) return null;

        // Find wallet detail for this currency
        const walletDetail = mergedWalletDetails[value];
        const balance = walletDetail?.totalBalance || 0;

        return {
          code: info.code,
          currencyValue: value,
          icon: IMAGES[info.iconKey],
          amount: formatCurrency(balance, { smallDecimals: 12 }),
          fullAmount: formatFullBalance(balance),
          rawAmount: balance,
        };
      })
      .filter(Boolean); // Remove null entries
  }, [mergedWalletDetails]);

  const [selectedCurrency, setSelectedCurrency] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Set default selected currency to the first one with balance, or BTC
  useEffect(() => {
    if (!selectedCurrency && currencies.length > 0) {
      const firstWithBalance = currencies.find((c) => c.rawAmount > 0);
      setSelectedCurrency(
        firstWithBalance ||
        currencies.find((c) => c.currencyValue === CURRENCY.BTC) ||
        currencies[0]
      );
    }
  }, [currencies, selectedCurrency]);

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
    if (!selectedCurrency) return currencies[0];
    const found = currencies.find(
      (c) => c.currencyValue === selectedCurrency.currencyValue
    );
    return found || currencies[0];
  }, [currencies, selectedCurrency]);

  const toggleDropdown = () => {
    dispatch(setOpenDropdown(openDropdown === "wallet" ? "" : "wallet"));
  };

  const handleCurrencySelect = (currency) => {
    setSelectedCurrency(currency);
    dispatch(setOpenDropdown(""));
  };

  if (!selectedCurrencyWithAmount) {
    return null;
  }

  return (
    <StyleWalletDropdownButton>
      <button
        type="button"
        className="wallet-pill wallet-currency"
        onClick={toggleDropdown}
      >
        <span className="token-icon">
          <img
            loading="lazy"
            height={18}
            width={18}
            src={selectedCurrencyWithAmount?.icon ?? IMAGES.CurrencySol}
            alt="Wallet"
          />
        </span>
        <span className="balance flex gap-4">
          <span className="currency hidden lg:inline-flex">
            {selectedCurrencyWithAmount?.code}
          </span>
          <span
            className="amount"
            data-tooltip-id="wallet-balance-tooltip"
            data-tooltip-content={selectedCurrencyWithAmount?.fullAmount}
          >
            {isLoading ? "..." : selectedCurrencyWithAmount?.amount}
          </span>
        </span>
        <Tooltip id="wallet-balance-tooltip" place="bottom" />
        <span className={`caret ${openDropdown === "wallet" ? "open" : ""}`} />
        <span className="wallet-icon !hidden md:inline-flex">
          <img loading="lazy" src={IMAGES.WalletIcon2} alt="Wallet" />
        </span>
      </button>

      {openDropdown === "wallet" ? (
        <>
          <div
            className="ggsdgdfg"
            onClick={() => dispatch(setOpenDropdown(""))}
            style={{
              position: "fixed",
              inset: 0,
              background: "transparent",
              cursor: "pointer",
            }}
          />
          <StyledWalletPanel className="wallet-bg">
            <div className="wallet-bg-blur">
              <div className="search-bar">
                <input
                  placeholder={t("wallet.searchCurrencies")}
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
                <button type="button">
                  <img
                    loading="lazy"
                    src={IMAGES.SearchIcon}
                    width={16}
                    height={16}
                    alt="search"
                  />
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
                      {isLoading ? "..." : currency.fullAmount}
                    </span>
                    <span className="token">
                      <img loading="lazy" src={currency.icon} alt="Wallet" />
                      {currency.code}
                    </span>
                  </StyledCurrencyRow>
                ))}
              </div>

              <button
                type="button"
                className="wallet-settings"
                onClick={() => {
                  dispatch(setOpenDropdown(""));
                  navigate(ROUTE_CONSTANTS.ACCOUNT_BALANCES);
                }}
              >
                <img loading="lazy" src={IMAGES.Settings} alt="settings" />
                {t("common.walletSettings")}
              </button>
            </div>
          </StyledWalletPanel>
        </>
      ) : null}
    </StyleWalletDropdownButton>
  );
};

export default WalletDropdownButton;
