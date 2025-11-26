import React from "react";
import { Link } from "react-router-dom";

//assets
import FULL_LOGO from "../../../../assets/LOGO/full-logo.png";
import SMALL_LOGO_NO_BG from "../../../../assets/LOGO/small-logo.png";
// import SMALL_LOGO_BLACK_BG from "../../../../assets/LOGO/LOGO.png";
import { ReactComponent as MESSAGE_ICON } from "../../../../assets/images/message.svg?react";
import hamburgerIcon from "../../../../assets/icons/hamburger.svg";

import Button from "../../../Common/Buttons/Button";
import WalletConnectionModal from "../../../Common/Modals/WalletConnectionModal";
import AccountButton from "../AccountButton/AccountButton";
import NotificationButton from "../NotificationButton/NotificationButton";
import WalletDropdownButton from "../WalletDropdownButton/WalletDropdownButton";
// import CashierModal from "./CashierModal/CashierModal";
import CashierModal from "../../../Modals/CashierModals/CashierModal";
import SearchModal from "../../../Modals/SearchModal/SearchModal";
import RewardsButton from "../RewardsButton/RewardsButton";
import TotalMoneyContainer from "../TotalMoneyContainer";
import { StyledNavBar } from "./styles";
import { useAppDispatch, useAppSelector } from "../../../../store/hooks";
import { setChatBoxOpen } from "../../../../store/slices/uiSlice";
import { useAppKitAccount } from "@reown/appkit/react";
import IMAGES from "../../../../assets/images";
import { useNavigate } from "react-router-dom";
import ChatBox from "../../ChatBox/ChatBox";
import { useGetChatRoomsQuery } from "../../../../store/api/chatApi";
const NavBar = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isChatBoxOpen, isLoggedIn, isMobileScreen, isTabletScreen,isSidebarOpen } = useAppSelector((state) => state.ui);
  const {data} = useGetChatRoomsQuery({limit:100},{refetchOnMountOrArgChange:true,skip:!isLoggedIn});
  return (
    <>
    <StyledNavBar className={`navbar flex justify-between items-center ${isChatBoxOpen ? "chat-box-open" : ""} ${isSidebarOpen ? "sidebar-open" : "sidebar-closed-small"}`}>
      <div
        // className="h-16 flex justify-between items-center p-0"
        className={`navbar ${isChatBoxOpen ? "h-16 flex justify-between items-center p-0 chat-box-open-full" : ""} ${isSidebarOpen ? "h-16 flex justify-between items-center p-0 sidebar-open-full" : "sidebar-closed-small-full"}`}
        style={{
          // boxShadow: "2px 2px 2px rgba(0,0,0,0.3)",
          // width: "100%",
          // marginleft: "0px",
          position: "fixed",
          top: "0",
          left: "auto",
          maxHeight: "64px",
          right: "auto",
          background: "linear-gradient(90deg, #273125 0%, #252D24 50.13%, #242923 100%)",
          zIndex: 11,
        }}
      >
        {/* <div className="space-page-left"></div> */}
        <div className="custom-container flex justify-between items-center w-full">
              {/* <div className={`logo-container ${ isTabletScreen ? "logo-container-mobile" : ""}`}> */}

              {/* <Link to="/ " className="flex h-10 flex-shrink-0 cursor-pointer">
                <img
                  src={isMobileScreen ? SMALL_LOGO_NO_BG : FULL_LOGO}
                  alt="logo"
                />
              </Link> */}
              {/* <button className="menu-btn">
                <img src={hamburgerIcon} alt="treasure" />
              </button> */}


              
              {/* Rewards Button */}
              {/* {isLoggedIn && (
                <div className="money-container">
                  {isTabletScreen && !isMobileScreen ? (
                    <TotalMoneyContainer money="$0.00" />
                  ) : null}
                  <RewardsButton />
                </div>
              )} */}
            {/* </div> */}
            

            {isLoggedIn && (
              <>
                {/* Coins / Cashier / Buy Crypto Section */}
                {/* <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "15px",
                  }}
                >
                  {!isTabletScreen && (
                    <>
                      <TotalMoneyContainer money="$0.00" />

                      <CashierModal button={"Cashier"} />

                      <CashierModal button={"Buy Crypto"} />
                    </>
                  )}
                </div> */}
              </>
            )}

            <div className="top-navbar flex justify-between items-center py-0 w-full" style={{ display: "flex", alignItems: "center" }}>
                {/* <button className="logo" onClick={() => navigate("/")}>
                  <img src={FULL_LOGO} alt="logo" />
                </button> */}

              <div className="logo-container lg:!hidden ">
                <button className="logo mobile-logo" onClick={() => navigate("/")}>
                  <img src={SMALL_LOGO_NO_BG} alt="logo" />
                </button>
              </div>
              

              <div className="centerbx mx-4 lg:mx-0">
                {isLoggedIn &&
                  <div className="wallet-currency">
                    <WalletDropdownButton />
                  </div>
                }
              </div>
              
              <div className="rightbx lg:flex lg:justify-between items-center justify-end">
                {/* {!isTabletScreen && ( */}
                  <>
                    { <div className="top-buttons flex justify-between items-center gap-4">
                          {!isTabletScreen && <div className="header-search">
                            <SearchModal className="search-btn" />
                          </div>}
                          {!isTabletScreen && isLoggedIn &&
                            <div className="notifications hidden lg:block">
                              <NotificationButton />
                            </div>
                          } 
                          {isLoggedIn &&
                            <div className="profile-details">
                              <AccountButton dropdownPlacement="top" />
                            </div>
                          }
                    </div>}
                  </>
                {/* )} */}
                <div className="flex lg:items-center lg:justify-center ms-4  lg:flex">
                    {isLoggedIn &&
                      <div className="chatbox-btn">
                        <Button className="mr-5" onClick={() => dispatch(setChatBoxOpen(true))}>
                            {/* <MESSAGE_ICON /> */}
                            <img src={IMAGES.ChatIcon} alt="" />
                        </Button> 
                      </div>
                    }

                  <div className="connect-wallet-bx">
                    { (
                      <WalletConnectionModal buttonText="Wallet Connect" />
                    )}
                </div>
              </div>

            </div>
 
        </div>
      </div>
      </div>
    </StyledNavBar>
    <ChatBox
        className="chat-box-modal"
        isChatBox={isChatBoxOpen}
        setIsChatBox={(value) => dispatch(setChatBoxOpen(value))}
        chatRooms={data?.data?.data || []}
      />
     
    </>
  );
};

export default NavBar;
