import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ReactComponent as SUPPORT } from "../../../assets/images/Frame (65).svg?react";
import { StyledSupportButton } from "./styles";
import { useAppSelector } from "../../../store/hooks";

const SupportButton = () => {
  const { pathname } = useLocation();
  const { isChatBoxOpen, isChatBoxCollapsed } = useAppSelector((state) => state.ui);

  const isOnSportsPage = pathname.includes("/sports");

  return (
  <button onClick={()=>{
    console.log("clicked");
  }}>
      <StyledSupportButton
        className="support-button"
        style={{
          right: isOnSportsPage
            ? "348px"
            : isChatBoxOpen
            ? isChatBoxCollapsed
              ? "256px"
              : "348px"
            : "8px",
        }}
      >
        <SUPPORT />
      </StyledSupportButton>
      </button>
  );
};

export default SupportButton;
