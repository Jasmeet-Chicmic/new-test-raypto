import React from "react";
import { StyledClosedSidebar } from "./StyledSidebar";
import { useAppDispatch } from "../../../store/hooks";
import { setSelectedOption } from "../../../store/slices/uiSlice";
import SideBarClosedExpanded from "./SideBarClosedExpanded";
import IMAGES from "../../../assets/images";
import { useNavigate } from "react-router-dom";

const SideBarClosed = ({ toggleSideBar }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate()

  const handleOptionClick = (sidebarUrl) => {
    dispatch(setSelectedOption(sidebarUrl));
  };

  return (
    <StyledClosedSidebar className="sidebar-closed">
      <button className="menu-btn mobile-menubtn" onClick={() => toggleSideBar(true)}>
        <img loading="lazy" src={IMAGES.hamburgerIcon} alt="open menu" />
      </button>
      <div className="site-logo w-full flex justify-center items-center p-4">
        <button className="logo" onClick={() => navigate("/")}>
          <img loading="lazy" src={IMAGES.smallLogo} alt="treasure" />
        </button>
      </div>
      <SideBarClosedExpanded onOptionSelect={handleOptionClick} />
    </StyledClosedSidebar>
  );
};

export default SideBarClosed;
