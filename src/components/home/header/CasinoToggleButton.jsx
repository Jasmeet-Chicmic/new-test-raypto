import React from "react";
import IMAGES from "../../../assets/images";
import Divider from "../../Common/Divider/Divider";

const CasinoToggleButton = ({ isOpen, onClick }) => {
  return (
    <div className="mt-4">
      <button
        type="button"
        className={`casino-btn w-full flex justify-between items-center gap-x-4 gap-y-2 text-[#7AC753] ${isOpen ? "active" : ""
          }`}
        onClick={onClick}
        aria-expanded={isOpen}
        aria-controls="casino-dropdown-options"
      >
        <span className="font-semibold text-[16px]">Casino</span>
        <img loading="lazy" src={IMAGES.gamepadIcon} width={17} height={17} alt="Casino" />
      </button>
      <Divider></Divider>
    </div>
  );
};

export default CasinoToggleButton;

