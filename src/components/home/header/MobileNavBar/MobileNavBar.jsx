import React from "react";
import { ReactComponent as MESSAGE_ICON } from "../../../../assets/images/message.svg?react";
import Button from "../../../Common/Buttons/Button";
import CashierModal from "../../../Modals/CashierModals/CashierModal";
import SearchModal from "../../../Modals/SearchModal/SearchModal";

import { StyledMobileNavBar } from "./styles";
import { useAppDispatch, useAppSelector } from "../../../../store/hooks";
import { setChatBoxOpen, setSidebarOpen } from "../../../../store/slices/uiSlice";
import IMAGES from "../../../../assets/images";
import { useAppKitAccount } from "@reown/appkit/react";
import NotificationButton from "../NotificationButton/NotificationButton";

const MobileNavBar = () => {
  const dispatch = useAppDispatch();
  const { isChatBoxOpen, isLoggedIn, isSidebarOpen } = useAppSelector((state) => state.ui);
  const {isConnected} = useAppKitAccount();
  return (
    <StyledMobileNavBar className="mobile-bottom-navbar">
      {/* <div className="flex justify-center items-center">
        <div className="flex flex-1 items-center justify-center mobile-bottom-nav-btn">
          <img src={IMAGES.Nft} alt="icon" />
        </div>
        <div className="flex flex-1 items-center justify-center mobile-bottom-nav-btn">
          <img src={IMAGES.Slots} alt="icon" />
        </div>
        <div className="flex flex-1 items-center justify-center mobile-bottom-nav-btn">
          <img src={IMAGES.MyBets} alt="icon" />
        </div>
        <div className="flex flex-1 items-center justify-center mobile-bottom-nav-btn">
          <img src={IMAGES.Logout} alt="icon" />
        </div>
        <div className="flex flex-1 items-center justify-center mobile-bottom-nav-btn">
          <img src={IMAGES.SidebarEarphone} alt="icon"/>
        </div>
      </div> */}
      <div class="buttons-container">
        <button className="menu-btn mobile-menubtn" onClick={() => dispatch(setSidebarOpen(!isSidebarOpen))}>
          <img src={IMAGES.hamburgerIcon} alt="treasure" />
        </button> 
        {isLoggedIn && (
          <>
            {/* <AccountButton dropdownPlacement="bottom" /> */}
            {/* <CashierModal button={"Cashier"} /> */}
                              <NotificationButton dropdownPlacement="bottom" />
                          
                          
          </>
        )} 

        <SearchModal />

          <div className="chatbox-btn">
            <Button className="" onClick={() => dispatch(setChatBoxOpen(true))}>
              {/* <MESSAGE_ICON /> */}
              <img src={IMAGES.ChatIcon} alt="" />
            </Button>
          </div>


      </div>
    </StyledMobileNavBar>
  );
};

export default MobileNavBar;
