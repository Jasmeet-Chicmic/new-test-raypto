
import { StyledRegisterModal } from "./StyledRegisterModal";
import { useAppKitAccount } from "@reown/appkit/react";
import { openAppKitModal, disconnectWallet } from "../../../providers/AppKitProvider";
import walletIcon from '../../../assets/images/wallet-icon.svg';
import { useEffect, useRef, useState } from "react";
import { useLoginMutation } from "../../../store/api/authApi";
import { useAppSelector } from "../../../store/hooks";

const WalletConnectionModal = ({ buttonText }) => {
  const { address, isConnected } = useAppKitAccount();
  const [login, { isLoading }] = useLoginMutation();
  const token = useAppSelector((state) => state.auth.token);
  const lastWalletRef = useRef(null);
  const [walletVerified, setWalletVerified] = useState(false);

  const handleLogin = async (walletAddress) => {
    try {
      const response = await login({ wallet: walletAddress }).unwrap();
      if (response?.status && response?.data?.token) {
        setWalletVerified(true);
      } else {
        throw new Error("Invalid login response");
      }
    } catch (error) {
      console.error("Wallet login failed:", error);
      setWalletVerified(false);
      lastWalletRef.current = null;
      disconnectWallet();
    }
  };

  useEffect(() => {
    if (isConnected && address && lastWalletRef.current !== address) {
      lastWalletRef.current = address;
      handleLogin(address);
    }
  }, [isConnected, address]);

  useEffect(() => {
    if (!isConnected || !token) {
      setWalletVerified(false);
      lastWalletRef.current = null;
    }
  }, [isConnected, token]);

  const label =
    walletVerified && address
      ? `${address.slice(0, 6)}...${address.slice(-4)}`
      : buttonText ?? "Connect Wallet";

  return (
    <StyledRegisterModal>
      <button type="button" className="register-button uppercase" onClick={() => openAppKitModal()}>
        <img src={walletIcon} alt="Wallet icon" className="wallet-icon mr-2 drop-shadow-lg" />
        <span>{isLoading ? "Connecting..." : label}</span>
      </button>
    </StyledRegisterModal>
  );
};

export default WalletConnectionModal;
