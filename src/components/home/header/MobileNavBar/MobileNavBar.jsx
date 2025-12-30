import React from "react";
import { ReactComponent as MESSAGE_ICON } from "../../../../assets/images/message.svg?react";
import Button from "../../../Common/Buttons/Button";
import CashierModal from "../../../Modals/CashierModals/CashierModal";
import SearchModal from "../../../Modals/SearchModal/SearchModal";

import { StyledMobileNavBar } from "./styles";
import { useAppDispatch, useAppSelector } from "../../../../store/hooks";
import { setChatBoxOpen, setSidebarOpen, openModalExclusively } from "../../../../store/slices/uiSlice";
import IMAGES from "../../../../assets/images";
import NotificationButton from "../NotificationButton/NotificationButton";
import { ROUTES } from "../../../../constants/routes.constants";
import { useLocation, useNavigate } from "react-router-dom";

const MobileNavBar = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate()
  const location = useLocation();
  const { isChatBoxOpen, openDropdown, isSidebarOpen } = useAppSelector((state) => state.ui);

  const token = useAppSelector((state) => state.auth.token);
  const handleSidebarToggle = () => {
    if (isSidebarOpen) {
      // If already open, just close it
      dispatch(setSidebarOpen(false));
    } else {
      // Close all others and open sidebar atomically
      dispatch(openModalExclusively("sidebar"));
    }
  };

  const handleChatBoxOpen = () => {
    if (isChatBoxOpen) {
      // If already open, just close it
      dispatch(setChatBoxOpen(false));
    } else {
      // Close all others and open chatbox atomically
      dispatch(openModalExclusively("chatbox"));
    }
  };
  const handleGamepadOpen = () => {
    navigate(ROUTES.HOME)
  };
  return (
    <StyledMobileNavBar className="mobile-bottom-navbar">
      <div className="buttons-container">
        <button className={`menu-btn mobile-menubtn ${isSidebarOpen ? "active" : ""}`} onClick={handleSidebarToggle}>
          <img loading="lazy" src={IMAGES.hamburgerIcon} alt="treasure" />
        </button>
        <SearchModal />
        {!token && <div className={`gamepad-btn`}>
          <Button className="" onClick={handleGamepadOpen}>
            {/* <MESSAGE_ICON /> */}
            <img loading="lazy" src={IMAGES.gamepadIcon} alt="" />
          </Button>
        </div>}
        {token && <div className={`chatbox-btn ${isChatBoxOpen ? "active" : ""}`}>
          <Button className="" onClick={handleChatBoxOpen}>
            {/* <MESSAGE_ICON /> */}
            <img loading="lazy" src={IMAGES.ChatIcon} alt="" />
          </Button>
        </div>}
        {token && (
          <>
            {/* <AccountButton dropdownPlacement="bottom" /> */}
            {/* <CashierModal button={"Cashier"} /> */}
            <div className={`notify-btn ${openDropdown === "notifications" ? "active" : ""}`} >
              <NotificationButton dropdownPlacement="bottom" outsideClick={false} />
            </div>
          </>
        )}
      </div>
    </StyledMobileNavBar>
  );
};

export default MobileNavBar;
