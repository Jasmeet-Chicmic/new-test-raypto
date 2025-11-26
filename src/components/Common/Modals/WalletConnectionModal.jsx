
import { StyledRegisterModal } from "./StyledRegisterModal";
import { useAppKitAccount } from "@reown/appkit/react";
import { openAppKitModal, disconnectWallet } from "../../../providers/AppKitProvider";
import walletIcon from '../../../assets/images/wallet-icon.svg';
import { useEffect, useRef, useState } from "react";
// import { useLoginMutation } from "../../../store/api/authApi";
// import { useAppSelector } from "../../../store/hooks";
import WalletProfileModal from "./WalletProfileModal";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { clearWalletProfile, setWalletProfile } from "../../../store/slices/walletSlice";
import { setLoggedIn } from "../../../store/slices/uiSlice";
const PROFILE_SKIPPED_KEY = "wallet_profile_skipped";

const WalletConnectionModal = ({ buttonText }) => {
  const { address, isConnected } = useAppKitAccount({});
  const dispatch = useAppDispatch();
  // const [login, { isLoading }] = useLoginMutation();
  // const token = useAppSelector((state) => state.auth.token);
  const lastWalletRef = useRef(null);
  const connectionInitiatedRef = useRef(false);
  const [walletVerified, setWalletVerified] = useState(false);
  const [isProfileModalOpen, setProfileModalOpen] = useState(false);
  const [profileCompleted, setProfileCompleted] = useState(false);
  const walletProfile = useAppSelector((state) => {
    if (!address) return null;
    return state.wallet?.profiles?.[address.toLowerCase()] ?? null;
  });
  const {  isLoggedIn } = useAppSelector((state) => state.ui);
  const [isProfileSubmitting, setProfileSubmitting] = useState(false);
  const [profileSkipped, setProfileSkipped] = useState(false);

  // Check if profile was skipped for current wallet address
  const checkProfileSkipped = (walletAddress) => {
    if (!walletAddress) return false;
    try {
      const skippedWallets = JSON.parse(localStorage.getItem(PROFILE_SKIPPED_KEY) || "[]");
      return skippedWallets.includes(walletAddress.toLowerCase());
    } catch (error) {
      console.error("Error reading profile skipped state:", error);
      return false;
    }
  };

  // Mark profile as skipped for current wallet address
  const markProfileAsSkipped = (walletAddress) => {
    if (!walletAddress) return;
    try {
      const skippedWallets = JSON.parse(localStorage.getItem(PROFILE_SKIPPED_KEY) || "[]");
      const addressLower = walletAddress.toLowerCase();
      if (!skippedWallets.includes(addressLower)) {
        skippedWallets.push(addressLower);
        localStorage.setItem(PROFILE_SKIPPED_KEY, JSON.stringify(skippedWallets));
      }
      setProfileSkipped(true);
    } catch (error) {
      console.error("Error saving profile skipped state:", error);
    }
  };

  // TODO: Add login API logic in future
  // const handleLogin = async (walletAddress) => {
  //   try {
  //     const response = await login({ wallet: walletAddress }).unwrap();
  //     if (response?.status && response?.data?.token) {
  //       setWalletVerified(true);
  //       if (!profileCompleted) {
  //         setProfileModalOpen(true);
  //       }
  //     } else {
  //       throw new Error("Invalid login response");
  //     }
  //   } catch (error) {
  //     console.error("Wallet login failed:", error);
  //     setWalletVerified(false);
  //     lastWalletRef.current = null;
  //     disconnectWallet();
  //   }
  // };

  useEffect(() => {
    if (isConnected && address) {
      dispatch(setLoggedIn(true))
      // Set wallet as verified when connected
      setWalletVerified(true);
      if (walletProfile) {
        setProfileCompleted(true);
      }
      
      // Check if profile was previously skipped for this wallet
      const wasSkipped = checkProfileSkipped(address);
      setProfileSkipped(wasSkipped);
      
      // Show profile modal only if:
      // 1. Wallet address changed
      // 2. Profile not completed
      // 3. Profile was not previously skipped
      if (
        connectionInitiatedRef.current &&
        !profileCompleted &&
        !wasSkipped &&
        !walletProfile
      ) {
        setProfileModalOpen(true);
        connectionInitiatedRef.current = false;
      }

      lastWalletRef.current = address;
    } else {
      const previousAddress = lastWalletRef.current;
      // Reset when wallet is disconnected
      dispatch(setLoggedIn(false))
      setWalletVerified(false);
      lastWalletRef.current = null;
      setProfileModalOpen(false);
      setProfileCompleted(false);
      setProfileSkipped(false);
      connectionInitiatedRef.current = false;
      if (previousAddress) {
        dispatch(clearWalletProfile({ address: previousAddress }));
      }
    }
  }, [isConnected, address, profileCompleted, walletProfile, dispatch]);

  // TODO: Add login API logic in future
  // useEffect(() => {
  //   if (isConnected && address) {
  //     // If token already exists, skip login API call
  //     if (token) {
  //       setWalletVerified(true);
  //       lastWalletRef.current = address;
  //       return;
  //     }
  //     
  //     // Only call login if wallet address has changed and no token exists
  //     if (lastWalletRef.current !== address) {
  //       lastWalletRef.current = address;
  //       handleLogin(address);
  //     }
  //   }
  // }, [isConnected, address, token]);

  // useEffect(() => {
  //   if (!isConnected || !token) {
  //     setWalletVerified(false);
  //     lastWalletRef.current = null;
  //     setProfileModalOpen(false);
  //     setProfileCompleted(false);
  //   }
  // }, [isConnected, token]);

  const handleSkipProfile = () => {
    setProfileModalOpen(false);
    setProfileCompleted(true);
  };

  const handleProfileSubmit = async (values) => {
    try {
      setProfileSubmitting(true);
      // Placeholder for API integration
      console.log("Profile info submitted:", values);
      setProfileCompleted(true);
      if (address) {
        const trimmedProfile = {
          ...values,
          name: values.name?.trim() ?? "",
        };
        dispatch(
          setWalletProfile({
            address,
            profile: trimmedProfile,
          })
        );
      }
      markProfileAsSkipped(address);
      setProfileModalOpen(false);
    } finally {
      setProfileSubmitting(false);
    }
  };

  const label =
    walletVerified && address
      ? walletProfile?.name?.trim() || `${address.slice(0, 6)}...${address.slice(-4)}`
      : buttonText ?? "Wallet Connect";

  return (
    <>
     { !isLoggedIn && <StyledRegisterModal className="register-modal">
      {!isConnected&&  <button
          type="button"
          className={`${address ? "address-connected-button" : "register-button uppercase"}`}
          onClick={() => {
            if (isConnected) {
              return;
            }
            connectionInitiatedRef.current = true;
            openAppKitModal();
          }}
        >
        <img src={walletIcon} alt="Wallet icon" className="wallet-icon mr-2 drop-shadow-lg" />
        <span>{label}</span>
        </button>}
      </StyledRegisterModal>}

      <WalletProfileModal
        className="register-modal"
        visible={isProfileModalOpen}
        onClose={handleSkipProfile}
        onSubmit={handleProfileSubmit}
        isSubmitting={isProfileSubmitting}
      />
    </>
  );
};

export default WalletConnectionModal;
