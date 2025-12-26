import React from "react";
import { StyledClosedSidebar } from "./StyledSidebar";
import { useAppDispatch } from "../../../store/hooks";
import { setSelectedOption } from "../../../store/slices/uiSlice";
import SideBarClosedExpanded from "./SideBarClosedExpanded";
import IMAGES from "../../../assets/images";
import { useNavigate } from "react-router-dom";
import LanguageSwitcher from "../../Common/LanguageSwitcher/LanguageSwitcher";
import { ROUTE_CONSTANTS } from "../../../constants/routes.constants";

const SideBarClosed = ({ toggleSideBar }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate()

  const handleOptionClick = (sidebarUrl) => {
    dispatch(setSelectedOption(sidebarUrl));
  };

  return (
    <StyledClosedSidebar className="sidebar-closed">
      <button className="menu-btn mobile-menubtn" onClick={() => toggleSideBar(true)}>
        <img loading="lazy" src={IMAGES.hamburgerIcon} width={18} height={24} alt="open menu" />
      </button>
      <div className="site-logo w-full flex justify-center items-center p-4">
        <button className="logo" onClick={() => navigate(ROUTE_CONSTANTS.HOME)}>
          <img loading="lazy" src={IMAGES.smallLogo} width={40} height={30} alt="treasure" />
        </button>
      </div>
      <SideBarClosedExpanded onOptionSelect={handleOptionClick} />

      {/* Language Switcher with popover for closed sidebar */}
      <div className="mt-auto">
        <LanguageSwitcher variant="popover" />
      </div>
    </StyledClosedSidebar>
  );
};

export default SideBarClosed;

