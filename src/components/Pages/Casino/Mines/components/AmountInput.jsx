import React from "react";
import CurrencyIcon from "./CurrencyIcon";
import Input from "./Input";

const AmountInput = ({ onChange, disabled, value, className, label, amount }) => (
  <div className="mt-2 flex flex-col">
    <div className="flex justify-between">
      <p className={`text-sm ${disabled ? "text-text_1" : "text-[#cccbcb]"} font-bold`}>
        {label || "Amount"}
      </p>
      <div className="text-ms text-[#c7c7c7]">${amount || 0}</div>
    </div>
    <div className={`flex bg-input_bg rounded-full overflow-hidden text-white shadow-input ${className || ""}`}>
      <Input
        onChange={(nextValue) => onChange(Number(nextValue))}
        value={value}
        disabled={disabled}
        type="number"
        icon={<CurrencyIcon />}
      />
      <div className="flex relative">
        <button
          type="button"
          disabled={disabled}
          onClick={() => onChange(value / 2)}
          className={`px-2 text-text_1 focus:outline-none ${
            disabled ? "cursor-not-allowed" : "hover:bg-input_hover active:scale-90"
          }`}
        >
          ½
        </button>
        <div className="absolute w-[2px] bg-panel left-[46%] top-[20%] bottom-[25%] transform -translate-x-1/2" />
        <button
          type="button"
          disabled={disabled}
          onClick={() => onChange(value * 2)}
          className={`px-2 text-text_1 focus:outline-none ${
            disabled ? "cursor-not-allowed" : "hover:bg-input_hover active:scale-90"
          }`}
        >
          2×
        </button>
      </div>
    </div>
  </div>
);

export default AmountInput;

