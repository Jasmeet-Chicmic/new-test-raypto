import React, { useEffect, useState } from "react";
import { PercentSvg } from "../svgs";

const MineCustomInput = ({ disabled, onChange, value, label }) => {
  const [visible, setVisible] = useState(false);
  const [inputValue, setInputValue] = useState(value);

  useEffect(() => {
    if (!visible) {
      onChange(0);
    } else {
      onChange(inputValue);
    }
  }, [visible, inputValue, onChange]);

  useEffect(() => {
    if (!visible) {
      setInputValue(value);
    }
  }, [value, visible]);

  return (
    <div className="mt-0 flex flex-col">
      <div className="bet-bxout p-4">
        <div className="flex justify-between mb-3">
          {label && <p className={`text-[15px] ${disabled ? "text-[#879097]" : "text-white font-semibold"}`}>{label}</p>}
          <p className="px-0 text-white/50 text-[12px] whitespace-nowrap hover:text-[#ffffff]">Increase By</p>
        </div>
        <div className="bet-custom-input w-full gap-2 relative">
          <div className="flex  overflow-hidden p-[1px]">
            <div
              className={`flex ${!visible || disabled ? "bg-transparent" : ""} w-full`}
            >
              <input
                type="number"
                value={visible ? inputValue : value}
                min={0}
                disabled={disabled || !visible}
                onChange={(event) => setInputValue(Number(event.target.value))}
                className="px-3 py-1 text-white bg-transparent w-[80%] focus:outline-none"
              />
              <div className="flex items-center justify-center pl-2 pr-1.5 w-[35px]">
                <PercentSvg />
              </div>
            </div>
          </div>
          <div className="flex gap-2">  
              {/* <button
                type="button"
                onClick={() => !disabled && setVisible(true)}
                className={`px-0 text-[#879097] text-[10px] whitespace-nowrap ${
                  visible ? "bg-transparent" : "hover:text-[#ffffff]"
                }`}
              >
                Increase By:
              </button> */}
              <button
                type="button"
                className={`px-0 text-[#ffffff] text-[10px] reset-button ${
                  visible === false ? "" : "hover:text-[#ffffff]"
                }`}
                onClick={() => !disabled && setVisible(false)}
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

