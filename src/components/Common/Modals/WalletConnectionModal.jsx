import { StyledRegisterModal } from "./StyledRegisterModal";
import { useAppKitAccount } from "@reown/appkit/react";
import {
  openAppKitModal,
  disconnectWallet,
} from "../../../providers/AppKitProvider";
import walletIcon from "../../../assets/images/wallet-icon.svg";
import { useEffect, useRef, useState, useCallback } from "react";
import { useLoginMutation } from "../../../store/api/authApi";
import WalletProfileModal from "./WalletProfileModal";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import {
  clearWalletProfile,
  setWalletProfile,
} from "../../../store/slices/walletSlice";
import { setLoggedIn } from "../../../store/slices/uiSlice";
import { clearAuthToken } from "../../../store/slices/authSlice";
import {
  isWalletProfileSkipped,
  markWalletProfileAsSkipped,
} from "../../../utils/walletProfileStorage";
import { truncateAddress } from "../../../utils/formatters";
import { THIRD_PARTY_API_ENDPOINTS } from "../../../store/constants/apiEndpoints";
import { setLoader } from "../../../store/slices/loaderSlice";

const WalletConnectionModal = ({ buttonText }) => {
  const { address, isConnected } = useAppKitAccount({});
  const dispatch = useAppDispatch();
  const [login, { isLoading: isLoginLoading }] = useLoginMutation();
  const token = useAppSelector((state) => state.auth.token);
  const lastWalletRef = useRef(null);
  const connectionInitiatedRef = useRef(false);
  const [walletVerified, setWalletVerified] = useState(false);
  const [isProfileModalOpen, setProfileModalOpen] = useState(false);
  const [profileCompleted, setProfileCompleted] = useState(false);
  const walletProfile = useAppSelector((state) => {
    if (!address) return null;
    return state.wallet?.profiles?.[address.toLowerCase()] ?? null;
  });

  const [profileSkipped, setProfileSkipped] = useState(false);

  // Check if profile was skipped for current wallet address
  const checkProfileSkipped = (walletAddress) => {
    if (!walletAddress) return false;
    return isWalletProfileSkipped(walletAddress);
  };

  // Mark profile as skipped/completed for current wallet address
  const markProfileAsSkipped = (walletAddress) => {
    if (!walletAddress) return;
    markWalletProfileAsSkipped(walletAddress);
    setProfileSkipped(true);
  };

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
        setWalletVerified(true);
        dispatch(setLoggedIn(true));
      } catch (error) {
        console.error("Wallet login failed:", error);
        setWalletVerified(false);
        dispatch(setLoggedIn(false));
        lastWalletRef.current = null;
        connectionInitiatedRef.current = false;
        disconnectWallet();
      }
      dispatch(setLoader(false));
    },
    [dispatch, login]
  );

  useEffect(() => {
    if (isConnected && address) {
      const walletChanged = lastWalletRef.current !== address;
      if (!token && walletChanged && !isLoginLoading) {
        lastWalletRef.current = address;
        handleLogin(address);
        return;
      }

      if (token) {
        dispatch(setLoggedIn(true));
        setWalletVerified(true);
      }

      if (walletProfile) {
        setProfileCompleted(true);
      }

      const wasSkipped = checkProfileSkipped(address);
      setProfileSkipped(wasSkipped);

      if (
        connectionInitiatedRef.current &&
        !profileCompleted &&
        !wasSkipped &&
        !walletProfile
      ) {
        setProfileModalOpen(true);
        connectionInitiatedRef.current = false;
      }

      if (!lastWalletRef.current) {
        lastWalletRef.current = address;
      }
    } else {
      const previousAddress = lastWalletRef.current;
      dispatch(setLoggedIn(false));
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
  }, [
    isConnected,
    address,
    profileCompleted,
    walletProfile,
    dispatch,
    token,
    isLoginLoading,
    handleLogin,
  ]);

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
    if (address) {
      markProfileAsSkipped(address);
    }
  };

  const handleProfileSubmit = async (values) => {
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
              className={`${address ? "address-connected-button" : "register-button uppercase"
                }`}
              onClick={() => {
                if (isConnected) {
                  return;
                }
                connectionInitiatedRef.current = true;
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
