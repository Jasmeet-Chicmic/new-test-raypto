import React from "react";

const ProfitAmount = ({ disabled, multiplier, profit, icon }) => (
  <div className="mt-2">
    <p className={`text-sm ${disabled ? "text-[#879097]" : "text-[#c5c5c5]"} font-bold`}>
      Total profit ({multiplier})x
    </p>
    <div
      className={`rounded-full flex w-full items-center border-[2px] border-[#2f4553] hover:border-[#557086] ${
        disabled ? "bg-[#172c38]" : "bg-[#0f212e]"
      } p-1.5`}
    >
      <input
        disabled={disabled}
        type="number"
        value={profit}
        className={`${disabled ? "bg-[#172c38]" : "bg-[#0f212e]"} text-white w-[90%] text-sm focus:outline-none`}
      />
      <div className="w-5">{icon}</div>
    </div>
  </div>
);

export default ProfitAmount;

