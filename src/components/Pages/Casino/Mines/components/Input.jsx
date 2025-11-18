import React from "react";

const Input = ({ icon, type = "number", value, onChange, disabled, className }) => (
  <div
    className={`flex ${
      disabled ? "bg-inputborader" : "bg-panel"
    } rounded-full border border-white/10 hover:border-input_hover w-full ${className || ""}`}
  >
    <input
      disabled={disabled}
      type={type}
      min={0}
      step={0.01}
      onChange={(event) => onChange && onChange(event.target.value)}
      value={value}
      className="outline-none h-full w-full py-[7px] px-2 bg-transparent text-white"
    />
    {icon ? <div className="flex items-center justify-center p-1 w-[30px]">{icon}</div> : null}
  </div>
);

export default Input;

