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
    <div className="mt-2 flex flex-col">
      {label && <p className={`text-sm ${disabled ? "text-[#879097]" : "text-white"}`}>{label}</p>}
      <div className="flex bg-[#2f4553] overflow-hidden p-[1px] rounded-full">
        <button
          type="button"
          className={`px-2 text-[#879097] rounded-l-full text-[.75rem] ${
            visible === false ? "bg-[#0f212e]" : "hover:bg-[#557086]"
          }`}
          onClick={() => !disabled && setVisible(false)}
        >
          Reset
        </button>
        <button
          type="button"
          onClick={() => !disabled && setVisible(true)}
          className={`px-2 text-[#879097] text-[.75rem] text-nowrap ${
            visible ? "bg-[#0f212e]" : "hover:bg-[#557086]"
          }`}
        >
          Increase By:
        </button>
        <div
          className={`flex ${!visible || disabled ? "bg-[#172c38]" : "bg-[#0f212e]"} rounded-r-full border-[#2f4553] hover:border-[#557086] w-full`}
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
    </div>
  );
};

export default MineCustomInput;

