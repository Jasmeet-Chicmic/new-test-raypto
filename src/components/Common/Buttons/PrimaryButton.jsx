import React from "react";
import useDebounceClick from "../../../hooks/useDebounceClick";
import PropTypes from "prop-types";
const PrimaryButton = ({
 children,
 className = "",
 disabled = false,
 onClick,
 type = "button",
}) => {
 const handleClick = useDebounceClick(onClick);

 return (
  <div className="mine-buttons flex flex-col justify-center items-center">
   <div className="bet-button-bx w-full">
    <button
     type={type}
     disabled={disabled}
     onClick={handleClick}
     className={`font-bold py-2 px-4 rounded-full w-full flex justify-center text-center transition-colors ${
      disabled
       ? "bg-[#178317] cursor-not-allowed text-black"
       : "bg-[#00e701] hover:bg-[#00d600] text-black"
     } ${className}`}
    >
     {children}
    </button>
   </div>
  </div>
 );
};

PrimaryButton.propTypes = {
 children: PropTypes.node,
 className: PropTypes.string,
 disabled: PropTypes.bool,
 onClick: PropTypes.func,
 type: PropTypes.string,
};

export default PrimaryButton;
