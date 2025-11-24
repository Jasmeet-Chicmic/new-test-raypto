import React from "react";
import { Link } from "react-router-dom";
import { StyledAccountDropdown } from "./styles";
import { useAppDispatch } from "../../../store/hooks";
import { setLoggedIn, setOpenDropdown } from "../../../store/slices/uiSlice";
import IMAGES from "../../../assets/images";
import { useDisconnect } from "@reown/appkit/react";

const PROFILE_MENU_OPTIONS = [
  { label: "Wallet", icon: IMAGES.Wallet, route: "/wallet" },
  { label: "VIP", icon: IMAGES.Vip, route: "/vip", variant: "highlight" },
  { label: "Affiliate", icon: IMAGES.Affilate, route: "/affiliate" },
  { label: "Transactions", icon: IMAGES.Transactions, route: "/transactions" },
  { label: "Casino Bets", icon: IMAGES.Table, route: "/casino-bets" },
  { label: "Statistics", icon: IMAGES.Statistics, route: "/statistics" },
  { label: "Settings", icon: IMAGES.Settings, route: "/settings" },
  { label: "Live Support", icon: IMAGES.LiveSupport, route: "/support" },
];

const AccountDropdown = () => {
  const { disconnect } = useDisconnect();
  const dispatch = useAppDispatch();

  const handleClose = () => {
    dispatch(setOpenDropdown(""));
  };

  const handleLogout = () => {
    disconnect().then(() => {
      dispatch(setLoggedIn(false));
      handleClose();
    });
  };

  const renderOptionContent = (label, icon, variant) => (
    <div className={`menu-option ${variant === "highlight" ? "menu-option--highlight" : ""}`}>
      <span className="menu-icon">
        <img src={icon} alt={label} />
      </span>
      <span className="menu-label">{label}</span>
    </div>
  );

  return (
    <StyledAccountDropdown>
      <div className="menu-wrapper">
        {PROFILE_MENU_OPTIONS.map((option) => (
          <button
            type="button"
            key={option.label}
            className="menu-link"
            onClick={handleClose}
          >
            {renderOptionContent(option.label, option.icon, option.variant)}
          </button>
        ))}
        <button type="button" className="menu-link logout-button" onClick={handleLogout}>
          {renderOptionContent("Log out", IMAGES.Logout)}
        </button>
      </div>
    </StyledAccountDropdown>
  );
};

export default AccountDropdown;
