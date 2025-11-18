import React from "react";

const SecondaryButton = ({ children, onClick, disabled }) => (
  <button
    type="button"
    disabled={disabled}
    onClick={onClick}
    className={`w-full font-bold py-2 px-4 rounded-full ${
      disabled ? "bg-[#1b2a37] text-[#879097] cursor-not-allowed" : "bg-white/10 hover:bg-white/20"
    }`}
  >
    {children}
  </button>
);

export default SecondaryButton;

