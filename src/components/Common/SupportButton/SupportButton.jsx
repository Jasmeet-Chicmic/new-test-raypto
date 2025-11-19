import React, { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { AppContext } from "../../../AppContext";
import { ReactComponent as SUPPORT } from "../../../assets/images/Frame (65).svg?react";
import { StyledSupportButton } from "./styles";

const SupportButton = () => {
  const { pathname } = useLocation();
  const { isChatBoxOpen, isChatBoxCollapsed } = useContext(AppContext);

  const isOnSportsPage = pathname.includes("/sports");

  return (
  <button onClick={()=>{
    console.log("clicked");
  }}>
      <StyledSupportButton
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
