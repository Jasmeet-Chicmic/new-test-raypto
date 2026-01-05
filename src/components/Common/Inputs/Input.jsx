import React from "react";
import PropTypes from "prop-types";
const Input = ({ icon, type = "number", value, onChange, disabled, className }) => (
  <div
    className={`flex ${disabled ? "bg-inputborader" : "bg-panel"
      }  w-full ${className || ""}`}
  >
    {icon ? <div className="flex items-center justify-center p-1">{icon}</div> : null}
    <input
      disabled={disabled}
      type={type}
      min={0}
      step={0.01}
      onChange={(event) => onChange && onChange(event.target.value)}
      value={value}
      className="outline-none h-full w-full py-[7px] px-2 bg-transparent text-[#97B588]"
    />
  </div>
);

Input.propTypes = {
 icon: PropTypes.node,
 type: PropTypes.string,
 value: PropTypes.string,
 onChange: PropTypes.func,
 disabled: PropTypes.bool,
 className: PropTypes.string,
};

export default Input;

