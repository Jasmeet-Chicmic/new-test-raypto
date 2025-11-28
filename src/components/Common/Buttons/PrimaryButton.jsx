import React from "react";

const PrimaryButton = ({ children, className = "", disabled = false, onClick, type = "button" }) => (
  <div className="mine-buttons flex flex-col justify-center items-center">
  <div className="bet-button-bx w-full">
  <button
    type={type}
    disabled={disabled}
    onClick={onClick}
    className={`font-bold py-2 px-4 rounded-full w-full flex justify-center text-center transition-colors ${
      disabled ? "bg-[#178317] cursor-not-allowed text-black" : "bg-[#00e701] hover:bg-[#00d600] text-black"
    } ${className}`}
  >
    {children}
  </button>
  </div>
  </div>
);

export default PrimaryButton;

