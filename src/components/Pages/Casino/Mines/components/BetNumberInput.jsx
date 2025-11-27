import React from "react";
import { InfinitySvg } from "../svgs";

const BetNumberInput = ({ disabled, value, onChange }) => (
  <div className="mt-0 flex flex-col">
    <div className="bet-bxout p-4">
      <div className="flex justify-between mb-3">
        <p className={`text-[15px] ${disabled ? "text-[#879097]" : "text-[#ffffff]"} font-bold`}>Number of Bets</p>
      </div>
      <div className="bet-custom-input">
        <div
          className={`flex w-full rounded-full items-center ${
            disabled ? "bg-transparent" : ""
          } p-0`}
        >
          <input
            disabled={disabled}
            type="number"
            value={value}
            min={0}
            onChange={(event) => onChange(Number(event.target.value))}
            className={`${disabled ? "bg-transparent" : ""} text-white w-[90%] text-sm focus:outline-none`}
          />
          {value === 0 && (
            <div className="w-5">
              <InfinitySvg />
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
);

export default BetNumberInput;

