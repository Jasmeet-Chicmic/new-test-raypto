import React, { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import CurrencyDropdown from "./CurrencyDropdown";
import Input from "./Input";
import { formatInputValue, MIN_INPUT_VALUE } from "../../../utils/formatters";
import { useAppSelector } from "../../../store/hooks";
import { selectGameSettings } from "../../../store/slices/gameSettingsSlice";
import { useGetGameConfigForUserQuery } from "../../../store/api/gamesApi";
import PropTypes from "prop-types";
const AmountInput = ({
  onChange,
  disabled,
  value,
  className,
  label,
  amount,
  currency: controlledCurrency,
  onCurrencyChange,
  maxValue = 0,
  gameType, // Game type ID from GAME_TYPES constant
}) => {
  // Read max bet enabled state from Redux for this specific game
  const gameSettings = useAppSelector((state) => selectGameSettings(state, gameType));
  const { isMaxBetEnabled } = gameSettings;
  const { t } = useTranslation();

  // Read wallet details from Redux to get balance for current currency
  const walletDetails = useAppSelector((state) => state.wallet.walletDetails);

  // Fetch game config for max bet limits
  const { data: gameConfigResponse } = useGetGameConfigForUserQuery(
    { gameType },
    { skip: !gameType }
  );

  const isCurrencyControlled = typeof controlledCurrency === "string" && controlledCurrency.length > 0;
  const [internalCurrency, setInternalCurrency] = useState(controlledCurrency || "BTC");
  const [inputValue, setInputValue] = useState(value.toString());

  useEffect(() => {
    if (isCurrencyControlled) {
      setInternalCurrency(controlledCurrency);
    }
  }, [controlledCurrency, isCurrencyControlled]);

  useEffect(() => {
    if (Number(inputValue) !== value) {
      setInputValue(formatInputValue(value));
    }
  }, [value]);

  const currentCurrency = useMemo(
    () => (isCurrencyControlled ? controlledCurrency : internalCurrency),
    [controlledCurrency, internalCurrency, isCurrencyControlled]
  );

  // Get max bet limit from game config for the selected currency
  const maxBetLimit = useMemo(() => {
    if (gameConfigResponse?.data?.amountLimit && currentCurrency) {
      const currencyLimit = gameConfigResponse.data.amountLimit.find(
        (limit) => limit.currency === currentCurrency
      );
      if (currencyLimit) {
        return currencyLimit.maxBetAmount;
      }
    }
    return maxValue > 0 ? maxValue : Infinity;
  }, [gameConfigResponse, currentCurrency, maxValue]);

  const handleInputChange = (val) => {
    const newValue = formatInputValue(val);
    const numValue = Number(newValue);

    // Clamp to max bet limit if exceeded
    if (maxBetLimit > 0 && numValue > maxBetLimit) {
      setInputValue(formatInputValue(maxBetLimit));
      onChange(maxBetLimit);
      return;
    }

    setInputValue(newValue);
    onChange(numValue);
  };

  const handleCurrencyChange = (nextCurrency) => {
    if (!isCurrencyControlled) {
      setInternalCurrency(nextCurrency);
    }
    if (onCurrencyChange) {
      onCurrencyChange(nextCurrency);
    }
  };

  const handleMaxClick = () => {
    if (disabled) return;

    // Get balance for this currency from wallet details
    const currencyBalance = walletDetails[currentCurrency]?.totalBalance || 0;

    // If balance is 0, return 0
    if (currencyBalance <= 0) {
      onChange(0);
      return;
    }

    // Use the memoized maxBetLimit (already computed above)
    // If max bet limit > balance, return balance; otherwise return max bet limit
    const valueToSet = Math.min(maxBetLimit, currencyBalance);

    onChange(valueToSet);
  };

  return (
    <div className="mt-0 flex flex-col">
      <div className="bet-bxout p-4">
        <div className="flex justify-between gap-3 mb-3">
          <p className={`whitespace-nowrap font-semibold leading-[18px] flex items-center text-[#7AC753] ${disabled ? "text-text_1" : ""}`}>
            {label || t("games.common.betAmount")}
          </p>
          {/* <div className="text-ms font-bold text-[15px] leading-[18px] flex items-center text-white">${amount || 0}</div> */}
          {isMaxBetEnabled && (
            <button
              type="button"
              onClick={handleMaxClick}

              className="bet-badge-bg cursor-pointer hover:opacity-80 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t("games.common.max")}
            </button>
          )}
        </div>

        <div className={`flex bg-input_bg w-100 text-[#161517]/50 shadow-input ${className || ""}`}>
          <div className="relative w-full flex flex-col justify-between">
            <div className="bet-custom-input">
              <Input
                onChange={handleInputChange}
                value={inputValue}
                disabled={disabled}
                type="number"
                icon={<CurrencyDropdown selectedValue={currentCurrency} onChange={handleCurrencyChange} isDisabled={disabled} />}
              />
              <div className="flex relative multiple-bx flex-row gap-2">
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    const halfValue = value / 2;
                    // If half value is below minimum threshold, set to 0
                    onChange(halfValue < MIN_INPUT_VALUE ? 0 : halfValue);
                  }}
                  className={`px-2 text-text_1 focus:outline-none ${disabled ? "cursor-not-allowed" : "hover:bg-input_hover active:scale-90"
                    }`}
                >
                  1/2
                </button>
                {/* <div className="absolute w-[2px] bg-panel left-[46%] top-[20%] bottom-[25%] transform -translate-x-1/2" /> */}
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    const doubledValue = value * 2;
                    // Clamp to max bet limit
                    onChange(maxBetLimit > 0 && doubledValue > maxBetLimit ? maxBetLimit : doubledValue);
                  }}
                  className={`px-2 text-text_1 focus:outline-none ${disabled ? "cursor-not-allowed" : "hover:bg-input_hover active:scale-90"
                    }`}
                >
                  2x
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

AmountInput.propTypes = {
  onChange: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
  value: PropTypes.number.isRequired,
  label: PropTypes.string,
  className: PropTypes.string,
  onCurrencyChange: PropTypes.func,
  controlledCurrency: PropTypes.string,
  amount: PropTypes.number,
  currency: PropTypes.string,
  maxValue: PropTypes.number,
  gameType: PropTypes.string,
  
};

export default AmountInput;

