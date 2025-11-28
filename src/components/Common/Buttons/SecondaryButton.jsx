import React from "react";

const SecondaryButton = ({ children, onClick, disabled = false, className = "", type = "button" }) => (
  <div className="mine-button-bx w-full">
  <button
    type={type}
    disabled={disabled}
    onClick={onClick}
    className={`w-full font-bold py-2 px-4 rounded-full ${
      disabled ? "bg-[#1b2a37] text-[#879097] cursor-not-allowed" : "bg-white/10 hover:bg-white/20"
    } ${className}`}
  >
    {children}
  </button>
  </div>
);

export default SecondaryButton;

