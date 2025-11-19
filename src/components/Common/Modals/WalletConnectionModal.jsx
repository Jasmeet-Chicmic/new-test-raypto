
import { StyledRegisterModal } from "./StyledRegisterModal";
import { useAppKitAccount } from "@reown/appkit/react";
import { openAppKitModal, disconnectWallet } from "../../../providers/AppKitProvider";
import { useEffect, useRef, useState } from "react";
import { useLoginMutation } from "../../../store/api/authApi";

const WalletConnectionModal = ({ buttonText }) => {
  const { address, isConnected } = useAppKitAccount();
  const [login] = useLoginMutation();
  const lastWalletRef = useRef(null);
  const [walletVerified, setWalletVerified] = useState(false);

  const handleLogin = async (address) => {
    try {
      await login({ wallet: address }).unwrap();
      setWalletVerified(true);
    } catch (error) {
      console.error("Wallet login failed:", error);
      setWalletVerified(false);
    }
  };
  useEffect(() => {
    if (isConnected && address && lastWalletRef.current !== address) {
      lastWalletRef.current = address;
      handleLogin(address);
    }
  }, [isConnected, address, login]);

  useEffect(() => {
    if (!isConnected) {
      setWalletVerified(false);
      lastWalletRef.current = null;
    }
  }, [isConnected]);

  const label =
    walletVerified && address
      ? `${address.slice(0, 6)}...${address.slice(-4)}`
      : buttonText ?? "Connect Wallet";

  return (
    <StyledRegisterModal>
      <button type="button" className="register-button uppercase" onClick={() => openAppKitModal()}>
        {label}
      </button>
    </StyledRegisterModal>
  );
};

export default WalletConnectionModal;
