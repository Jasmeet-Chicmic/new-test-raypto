import React, { useState } from "react";
import { StyledAccountDropdown } from "./styles";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import {
  setLoggedIn,
  setOpenDropdown,
  setChatBoxOpen,
} from "../../../store/slices/uiSlice";
import { ACCOUNT_DROPDOWN_OPTIONS } from "../../../assets/MockData/mockData";
import IMAGES from "../../../assets/images";
import { useAppKitAccount, useDisconnect } from "@reown/appkit/react";
import { useNavigate } from "react-router-dom";
import { clearAuthToken } from "../../../store/slices/authSlice";
import { useLogoutMutation } from "../../../store/api/authApi";
import { truncateAddress } from "../../../utils/formatters";
import { ROUTES } from "../../../constants/routes.constants";
import { useTranslation } from "react-i18next";
import { ReactComponent as LIVE_SUPPORT } from "../../../assets/icons/live-support.svg?react";
import ConfirmationModal from "../../Common/ConfirmationModal/ConfirmationModal";

// Map menu labels to translation keys
const LABEL_TO_TRANSLATION_KEY = {
  Profile: "common.profile",
  Balances: "common.balances",
  "My Bets": "common.myBets",
  Referrals: "common.referrals",
  Deposits: "common.deposits",
  Withdrawals: "common.withdrawals",
  Settings: "common.settings",
  "Log out": "common.logout",
  "Live Support": "sidebar.liveSupport",
};

const AccountDropdown = ({ placement = "top" }) => {
  const { disconnect } = useDisconnect();
  const { address, isConnected } = useAppKitAccount();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const token = useAppSelector((state) => state.auth.token);
  const [logout, { isLoading: isLogoutLoading }] = useLogoutMutation();
  const { t } = useTranslation();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleClose = () => {
    dispatch(setOpenDropdown(""));
  };

  const handleLogoutClick = () => {
    setShowLogoutConfirm(true);
  };

  const handleLogoutConfirm = async () => {
    try {
      await logout().unwrap();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      disconnect()
        .catch(() => null)
        .finally(() => {
          dispatch(setLoggedIn(false));
          dispatch(setChatBoxOpen(false));
          dispatch(clearAuthToken());
          setShowLogoutConfirm(false);
          navigate(ROUTES.HOME);
          handleClose();
        });
    }
  };

  const handleLogoutCancel = () => {
    setShowLogoutConfirm(false);
  };

  const handleOptionClick = (route) => {
    handleClose();
    if (route) {
      navigate(route);
    }
  };

  const handleLiveSupport = () => {
    handleClose();
    // Open Tidio chat widget
    if (window.tidioChatApi) {
      window.tidioChatApi.open();
    }
  };

  const getTranslatedLabel = (label) => {
    const translationKey = LABEL_TO_TRANSLATION_KEY[label];
    return translationKey ? t(translationKey) : label;
  };

  const renderOptionContent = (option) => {
    const Icon = option?.icon;
    const iconContent =
      typeof Icon === "string" ? (
        <img loading="lazy" width={22} height={22} src={Icon} alt={option.label} />
      ) : Icon ? (
        <Icon />
      ) : null;

    return (
      <div
        className={`menu-option ${option?.variant === "highlight" ? "menu-option--highlight" : ""
          }`}
      >
        <span className="menu-icon">{iconContent}</span>
        <span className="menu-label">{getTranslatedLabel(option.label)}</span>
      </div>
    );
  };

  return (
    <>
      <StyledAccountDropdown  className="account-dropdown"  $placement={placement}>
        {token ? (
          <div className="wallet-address-row">
            <span className="menu-icon">
              <img
                loading="lazy"
                src={IMAGES.WalletIcon}
                width={22}
                height={22}
                alt="Wallet icon"
              />
            </span>
            <span className="wallet-address !mb-0">{truncateAddress(address)}</span>
          </div>
        ) : null}

        <div className="menu-wrapper">
          {ACCOUNT_DROPDOWN_OPTIONS.map((option) => (
            <button
              type="button"
              key={option.label}
              className="menu-link"
              onClick={() => handleOptionClick(option.route)}
            >
              {renderOptionContent(option)}
            </button>
          ))}
          <button type="button" className="menu-link" onClick={handleLiveSupport}>
            {renderOptionContent({ label: "Live Support", icon: LIVE_SUPPORT })}
          </button>
          <button
            type="button"
            className="menu-link logout-button"
            onClick={handleLogoutClick}
            disabled={isLogoutLoading}
          >
            {renderOptionContent({ label: "Log out", icon: IMAGES.Logout })}
          </button>
        </div>
      </StyledAccountDropdown>

      <ConfirmationModal
        isOpen={showLogoutConfirm}
        onClose={handleLogoutCancel}
        onConfirm={handleLogoutConfirm}
        title={t("confirmationModal.logoutTitle")}
        message={t("confirmationModal.logoutMessage")}
        confirmText={t("confirmationModal.logoutConfirm")}
        cancelText={t("confirmationModal.cancel")}
        isLoading={isLogoutLoading}
        isDanger={true}
        showCloseButton={true}
      />
    </>
  );
};

export default AccountDropdown;
