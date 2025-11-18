import React from "react";

const PrimaryButton = ({ children, className = "", disabled, onClick }) => (
  <button
    type="button"
    disabled={disabled}
    onClick={onClick}
    className={`font-bold py-2 px-4 rounded-full w-full flex justify-center text-center transition-colors ${
      disabled ? "bg-[#178317] cursor-not-allowed text-black" : "bg-[#00e701] hover:bg-[#00d600] text-black"
    } ${className}`}
  >
    {children}
  </button>
);

export default PrimaryButton;

