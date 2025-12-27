import React, { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { InfinitySvg } from "../svgs";

const BetNumberInput = ({ disabled, value, onChange }) => {
  const { t } = useTranslation();

  const toStringValue = useCallback(
    (val) => {
      if (val === undefined || val === null || Number.isNaN(val)) {
        return "0";
      }
      const numeric = Number(val);
      return Number.isFinite(numeric) ? numeric.toString() : "0";
    },
    []
  );

  const [inputValue, setInputValue] = useState(toStringValue(value));

  useEffect(() => {
    setInputValue(toStringValue(value));
  }, [toStringValue, value]);

  const emitChange = useCallback(
    (val) => {
      const numericValue = Number(val);
      onChange(Number.isNaN(numericValue) ? 0 : numericValue);
    },
    [onChange]
  );

  const handleFocus = () => {
    if (disabled) return;
    if (inputValue === "0") {
      setInputValue("");
    }
  };

  const handleBlur = () => {
    if (disabled) return;
    if (inputValue === "") {
      setInputValue("0");
      emitChange(0);
    }
  };

  const handleChange = (event) => {
    if (disabled) return;
    const rawValue = event.target.value;
    if (rawValue === "") {
      setInputValue("");
      emitChange(0);
      return;
    }
    const normalized = rawValue.replace(/[^\d]/g, "").replace(/^0+(?=\d)/, "");
    setInputValue(normalized);
    emitChange(normalized === "" ? 0 : normalized);
  };

  return (
    <div className="mt-0 flex flex-col">
      <div className="bet-bxout p-4">
        <div className="flex justify-between mb-3">
          <p className={`text-[15px] text-[#7AC753] font-bold`}>{t("games.common.numberOfBets")}</p>
        </div>
        <div className="bet-custom-input">
          <div
            className={`flex w-full rounded-full items-center ${disabled ? "bg-transparent" : ""
              } p-0`}
          >
            <input
              disabled={disabled}
              type="number"
              value={inputValue}
              min={0}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onChange={handleChange}
              className={`${disabled ? "bg-transparent" : ""} text-white w-[90%] text-sm focus:outline-none`}
            />
            {Number(value) === 0 && (
              <div className="w-5">
                <InfinitySvg />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BetNumberInput;

