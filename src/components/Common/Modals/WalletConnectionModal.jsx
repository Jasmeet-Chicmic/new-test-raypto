import {StyledRegisterModal} from "./StyledRegisterModal";
import {useAppKitAccount} from "@reown/appkit/react";
import {
 openAppKitModal,
 disconnectWallet,
} from "../../../providers/AppKitProvider";
import walletIcon from "../../../assets/images/wallet-icon.svg";
import {useEffect, useRef, useState, useCallback} from "react";
import {useLoginMutation} from "../../../store/api/authApi";
import WalletProfileModal from "./WalletProfileModal";
import TwoFactorLogin from "./TwoFactorLogin";
import {useAppDispatch, useAppSelector} from "../../../store/hooks";
import {
 clearWalletProfile,
 setWalletProfile,
} from "../../../store/slices/walletSlice";
import {setLoggedIn} from "../../../store/slices/uiSlice";
import {setAuthToken, setTempToken} from "../../../store/slices/authSlice";
import {
 isWalletProfileSkipped,
 markWalletProfileAsSkipped,
} from "../../../utils/walletProfileStorage";
import {truncateAddress} from "../../../utils/formatters";
import {THIRD_PARTY_API_ENDPOINTS} from "../../../store/constants/apiEndpoints";
import {setLoader} from "../../../store/slices/loaderSlice";

const WalletConnectionModal = ({buttonText}) => {
 const {address, isConnected} = useAppKitAccount({});
 const dispatch = useAppDispatch();
 const [login, {isLoading: isLoginLoading}] = useLoginMutation();
 const token = useAppSelector((state) => state.auth.token);
 const lastWalletRef = useRef(null);
 const [walletVerified, setWalletVerified] = useState(false);
 const [isProfileModalOpen, setProfileModalOpen] = useState(false);
 const [is2FAModalOpen, set2FAModalOpen] = useState(false);
 const walletProfile = useAppSelector((state) => {
  const activeAddress = address || lastWalletRef.current;
  if (!activeAddress) return null;
  return state.wallet?.profiles?.[activeAddress.toLowerCase()] ?? null;
 });

 // Check if profile should be shown (not skipped and no existing profile)
 const shouldShowProfileModal = (walletAddress) => {
  console.log("walletAddress", walletAddress);
  if (!walletAddress) return false;
  console.log(
   "walletAddress was skipped",
   isWalletProfileSkipped(walletAddress)
  );
  const wasSkipped = isWalletProfileSkipped(walletAddress);
  return !wasSkipped;
 };

 // Mark profile as skipped
 const markProfileAsSkipped = (walletAddress) => {
  if (!walletAddress) return;
  console.log("mark profile as skipped", walletAddress);
  markWalletProfileAsSkipped(walletAddress);
 };

 // Complete login flow - show profile modal if needed
 const completeLoginFlow = useCallback(
  (walletAddress) => {
   setWalletVerified(true);
   dispatch(setLoggedIn(true));

   // Check if profile modal should open
   if (shouldShowProfileModal(walletAddress)) {
    setProfileModalOpen(true);
   }
  },
  [dispatch]
 );

 const handleLogin = useCallback(
  async (walletAddress) => {
   if (!walletAddress) {
    return;
   }
   dispatch(setLoader(true));
   try {
    // Fetch country code from IP geolocation API
    let countryCode = "IN";
    try {
     const geoResponse = await fetch(
      THIRD_PARTY_API_ENDPOINTS.IP_GEOLOCATION.url
     );
     if (geoResponse.ok) {
      const geoData = await geoResponse.json();
      countryCode = geoData.country_code || "IN";
     }
    } catch (geoError) {
     console.warn("Failed to detect country:", geoError);
    }

    const data = await login({
     wallet: walletAddress,
     country: countryCode,
    }).unwrap();

    console.log("login success", data);
    dispatch(setLoader(false));

    const loginToken = data?.data?.token;
    const is2FAEnabled = data?.data?.is2FAEnabled ?? false;

    if (loginToken) {
     if (is2FAEnabled) {
      // 2FA enabled: store token temporarily, show 2FA modal
      dispatch(setTempToken(loginToken));
      set2FAModalOpen(true);
     } else {
      // 2FA not enabled: store token, complete login flow
      dispatch(setAuthToken(loginToken));
      completeLoginFlow(walletAddress);
     }
    }
   } catch (error) {
    console.error("Wallet login failed:", error);
    setWalletVerified(false);
    dispatch(setLoggedIn(false));
    lastWalletRef.current = null;
    disconnectWallet();
   }
   dispatch(setLoader(false));
  },
  [dispatch, login, completeLoginFlow]
 );

 // Handle 2FA verification success
 const handle2FASuccess = () => {
  set2FAModalOpen(false);
  // Token is already set by TwoFactorLogin component
  // Complete the same flow as normal login
  const activeAddress = address || lastWalletRef.current;
  completeLoginFlow(activeAddress);
 };

 // Handle 2FA modal cancel
 const handle2FAClose = () => {
  set2FAModalOpen(false);
  lastWalletRef.current = null;
  disconnectWallet();
 };

 // Effect for handling wallet connection changes
 useEffect(() => {
  console.log(
   "useEffect triggered - isConnected:",
   isConnected,
   "address:",
   !!address,
   "token:",
   !!token,
   "is2FAModalOpen:",
   is2FAModalOpen
  );

  if (isConnected && address) {
   const walletChanged = lastWalletRef.current !== address;

   // Trigger login if no token and wallet changed
   if (!token && walletChanged && !isLoginLoading && !is2FAModalOpen) {
    lastWalletRef.current = address;
    handleLogin(address);
    return;
   }

   // If token exists, mark as verified
   if (token) {
    setWalletVerified(true);
    dispatch(setLoggedIn(true));
   }

   if (!lastWalletRef.current) {
    lastWalletRef.current = address;
   }
  } else if (!isConnected && !token) {
   // Wallet disconnected AND no token - reset state
   console.log("Wallet disconnected and no token - closing modals");
   const previousAddress = lastWalletRef.current;
   dispatch(setLoggedIn(false));
   setWalletVerified(false);
   lastWalletRef.current = null;
   setProfileModalOpen(false);
   set2FAModalOpen(false);
   if (previousAddress) {
    dispatch(clearWalletProfile({address: previousAddress}));
   }
  }
 }, [
  isConnected,
  address,
  dispatch,
  token,
  isLoginLoading,
  handleLogin,
  is2FAModalOpen,
 ]);

 const handleSkipProfile = () => {
  setProfileModalOpen(false);
  const activeAddress = address || lastWalletRef.current;
  console.log("skip profile", activeAddress);
  if (activeAddress) {
   markProfileAsSkipped(activeAddress);
  }
 };

 const handleProfileSubmit = async (values) => {
  const activeAddress = address || lastWalletRef.current;
  if (activeAddress) {
   const trimmedProfile = {
    ...values,
    name: values.name?.trim() ?? "",
   };
   dispatch(
    setWalletProfile({
     address: activeAddress,
     profile: trimmedProfile,
    })
   );
   markProfileAsSkipped(activeAddress);
  }
  setProfileModalOpen(false);
 };

 const label =
  walletVerified && address
   ? walletProfile?.name?.trim() || truncateAddress(address)
   : buttonText ?? "Wallet Connect";

 return (
  <>
   {!token && (
    <StyledRegisterModal className="register-modal">
     {!isConnected && (
      <button
       type="button"
       className={`${
        address ? "address-connected-button" : "register-button uppercase"
       }`}
       onClick={() => {
        if (isConnected) {
         return;
        }
        openAppKitModal();
       }}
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

   <WalletProfileModal
    className="register-modal"
    visible={isProfileModalOpen}
    onClose={handleSkipProfile}
    onSubmit={handleProfileSubmit}
    initialValues={walletProfile}
   />
  </>
 );
};

export default WalletConnectionModal;
