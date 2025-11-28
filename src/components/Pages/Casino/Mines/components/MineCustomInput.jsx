import React, { useCallback, useEffect, useState } from "react";
import { PercentSvg } from "../svgs";

const MineCustomInput = ({ disabled, onChange, value, label }) => {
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

  const handleReset = () => {
    if (disabled) return;
    setInputValue("0");
    emitChange(0);
  };

  return (
    <div className="mt-0 flex flex-col">
      <div className="bet-bxout p-4">
        <div className="flex justify-between mb-3">
          {label && <p className={`text-[15px] ${disabled ? "text-[#879097]" : "text-[#7AC753] font-semibold"}`}>{label}</p>}
          <p className="px-0 text-white/50 text-[12px] whitespace-nowrap hover:text-[#ffffff]">Increase By</p>
        </div>
        <div className="bet-custom-input w-full gap-2 relative">
          <div className="flex  overflow-hidden p-[1px]">
            <div
              className={`flex ${disabled ? "bg-transparent" : ""} w-full`}
            >
              <input
                type="number"
                value={inputValue}
                min={0}
                disabled={disabled}
                onFocus={handleFocus}
                onBlur={handleBlur}
                onChange={handleChange}
                className="px-3 py-1 text-white bg-transparent w-[80%] focus:outline-none"
              />
              <div className="flex items-center justify-center pl-2 pr-1.5 w-[35px]">
                <PercentSvg />
              </div>
            </div>
          </div>
          <div className="flex gap-2">
              <button
                type="button"
                className={`px-0 text-[#ffffff] text-[10px] reset-button ${
                disabled ? "opacity-50 cursor-not-allowed" : "hover:text-[#ffffff]"
                }`}
              onClick={handleReset}
              disabled={disabled}
              >
                Reset
              </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default MineCustomInput;

