import React from "react";
import CurrencyIcon from "./CurrencyIcon";
import Input from "./Input";

const AmountInput = ({ onChange, disabled, value, className, label, amount }) => (
  <div className="mt-0 flex flex-col">
      <div className="bet-bxout p-4">
        <div className="flex justify-between mb-3">
            <p className={`text-[15px] ${disabled ? "text-text_1" : "font-semibold leading-[18px] flex items-center text-white"}`}>
              {label || "Bet Amount"}
            </p>
            {/* <div className="text-ms font-bold text-[15px] leading-[18px] flex items-center text-white">${amount || 0}</div> */}
            <div className="bet-badge-bg">Max</div>
        </div>
    
        <div className={`flex bg-input_bg w-100 overflow-hidden text-[#161517]/50 shadow-input ${className || ""}`}>
          <div className="relative w-full">
            <div className="bet-custom-input">
              <Input
                onChange={(nextValue) => onChange(Number(nextValue))}
                value={value}
                disabled={disabled}
                type="number"
                icon={<CurrencyIcon />}
              />
            </div>
          <div className="flex relative multiple-bx">
            <button
              type="button"
              disabled={disabled}
              onClick={() => onChange(value / 2)}
              className={`px-2 text-text_1 focus:outline-none ${
                disabled ? "cursor-not-allowed" : "hover:bg-input_hover active:scale-90"
              }`}
            >
              1/2
            </button>
            {/* <div className="absolute w-[2px] bg-panel left-[46%] top-[20%] bottom-[25%] transform -translate-x-1/2" /> */}
            <button
              type="button"
              disabled={disabled}
              onClick={() => onChange(value * 2)}
              className={`px-2 text-text_1 focus:outline-none ${
                disabled ? "cursor-not-allowed" : "hover:bg-input_hover active:scale-90"
              }`}
            >
              2x
            </button>
          </div>
          </div>
        </div>
    </div>
  </div>
);

export default AmountInput;

