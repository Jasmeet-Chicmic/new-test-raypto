import React from "react";
import PropTypes from "prop-types";

const SecondaryButton = ({
 children,
 onClick,
 disabled = false,
 className = "",
 type = "button",
}) => (
 <div className="mine-button-bx w-full">
  <button
   type={type}
   disabled={disabled}
   onClick={onClick}
   className={`w-full font-bold py-2 px-4 rounded-full ${
    disabled
     ? "bg-[#1b2a37] text-[#879097] cursor-not-allowed"
     : "bg-white/10 hover:bg-white/20"
   } ${className}`}
  >
   {children}
  </button>
 </div>
);
SecondaryButton.propTypes = {
 children: PropTypes.node,
 onClick: PropTypes.func,
 disabled: PropTypes.bool,
 className: PropTypes.string,
 type: PropTypes.string,
};
export default SecondaryButton;
