import {StyledRegisterModal} from "./StyledRegisterModal";
import {useAppKitAccount} from "@reown/appkit/react";
import {
 openAppKitModal,
 appKitClient,
 disconnectWallet,
} from "../../../providers/AppKitProvider";
import walletIcon from "../../../assets/images/wallet-icon.svg";
import {useEffect, useRef, useCallback, useState} from "react";
import {useLoginMutation} from "../../../store/api/authApi";
import {useAppDispatch, useAppSelector} from "../../../store/hooks";
import {setAuthToken, setTempToken} from "../../../store/slices/authSlice";
import {truncateAddress} from "../../../utils/formatters";
import {THIRD_PARTY_API_ENDPOINTS} from "../../../store/constants/apiEndpoints";
import {setLoader} from "../../../store/slices/loaderSlice";
import {
 isWalletProfileSkipped,
 markWalletProfileAsSkipped,
} from "../../../utils/walletProfileStorage";
import WalletProfileModal from "./WalletProfileModal";
import TwoFactorLogin from "./TwoFactorLogin";
import PropTypes from "prop-types";
const WalletConnectionModal = ({buttonText}) => {
 const {address, isConnected} = useAppKitAccount({});
 const dispatch = useAppDispatch();
 const [login] = useLoginMutation();
 const token = useAppSelector((state) => state.auth.token);
 const isLoggingIn = useRef(false);
 const tempToken = useAppSelector((state) => state.auth.tempToken);

 // Modal states
 const [isProfileModalOpen, setProfileModalOpen] = useState(false);
 const [is2FAModalOpen, set2FAModalOpen] = useState(false);

 // Check if profile modal should be shown
 const shouldShowProfileModal = useCallback((walletAddress) => {
  if (!walletAddress) return false;
  return !isWalletProfileSkipped(walletAddress);
 }, []);

 // Show profile modal if needed (called after login or 2FA success)
 const showProfileIfNeeded = useCallback(
  (walletAddress) => {
   if (shouldShowProfileModal(walletAddress)) {
    setProfileModalOpen(true);
   }
  },
  [shouldShowProfileModal]
 );

 // Login function
 const doLogin = useCallback(
  async (walletAddress) => {
   if (!walletAddress || isLoggingIn.current) return;

   isLoggingIn.current = true;
   dispatch(setLoader(true));

   try {
    // Fetch country code
    let countryCode = "IN";
    try {
     const geoResponse = await fetch(
      THIRD_PARTY_API_ENDPOINTS.IP_GEOLOCATION.url
     );
     if (geoResponse.ok) {
      const geoData = await geoResponse.json();
      countryCode = geoData.country_code || "IN";
     }
    } catch (e) {
     console.warn("Geo fetch failed:", e);
    }

    // Call login API
    const data = await login({
     wallet: walletAddress,
     country: countryCode,
    }).unwrap();

    console.log("Login response:", data);

    const loginToken = data?.data?.token;
    const is2FAEnabled = data?.data?.is2FAEnabled ?? false;

    if (loginToken) {
     if (is2FAEnabled) {
      // 2FA enabled: store tempToken for OTP API, show 2FA modal
      dispatch(setTempToken(loginToken));
      set2FAModalOpen(true);
     } else {
      // 2FA not enabled: store token, show profile if needed
      dispatch(setAuthToken(loginToken));
      showProfileIfNeeded(walletAddress);
     }
    }
   } catch (error) {
    console.error("Login failed:", error);
   } finally {
    isLoggingIn.current = false;
    dispatch(setLoader(false));
   }
  },
  [dispatch, login, showProfileIfNeeded]
 );

 // Subscribe to AppKit connect event
 useEffect(() => {
  const unsubscribe = appKitClient?.subscribeEvents?.((event) => {
   if (
    event?.data?.event === "CONNECT_SUCCESS" &&
    address &&
    !token &&
    !tempToken
   ) {
    doLogin(address);
   }
  });

  return () => {
   unsubscribe?.();
  };
 }, [address, token, doLogin, tempToken]);

 // Handle 2FA success - token is already set by TwoFactorLogin component
 const handle2FASuccess = useCallback(() => {
  set2FAModalOpen(false);
  // Show profile modal if not skipped
  showProfileIfNeeded(address);
 }, [address, showProfileIfNeeded]);

 // Handle 2FA cancel
 const handle2FAClose = useCallback((isCancel) => {
  set2FAModalOpen(false);
  if (isCancel) {
   disconnectWallet();
   dispatch(setTempToken(null));
  }
 }, []);

 // Handle profile skip
 const handleProfileSkip = useCallback(() => {
  if (address) {
   markWalletProfileAsSkipped(address);
  }
  setProfileModalOpen(false);
 }, [address]);

 // Handle profile submit
 const handleProfileSubmit = useCallback(async () => {
  if (address) {
   markWalletProfileAsSkipped(address);
  }
  setProfileModalOpen(false);
 }, [address]);

 const label =
  token && address ? truncateAddress(address) : buttonText ?? "Wallet Connect";

 return (
  <>
   {!token && (
    <StyledRegisterModal className="register-modal">
     {!isConnected && (
      <button
       type="button"
       className="register-button uppercase"
       onClick={() => openAppKitModal()}
      >
       <img
        loading="lazy"
        src={walletIcon}
        alt="Wallet icon"
        className="wallet-icon mr-2 drop-shadow-lg"
       />
       <span>{label}</span>
      </button>
     )}
    </StyledRegisterModal>
   )}

   {/* 2FA Login Modal */}
   <TwoFactorLogin
    isOpen={is2FAModalOpen}
    onClose={handle2FAClose}
    onSuccess={handle2FASuccess}
   />

   {/* Profile Details Modal */}
   <WalletProfileModal
    visible={isProfileModalOpen}
    onClose={handleProfileSkip}
    onSubmit={handleProfileSubmit}
   />
  </>
 );
};

WalletConnectionModal.propTypes = {
 buttonText: PropTypes.string,
};

export default WalletConnectionModal;
