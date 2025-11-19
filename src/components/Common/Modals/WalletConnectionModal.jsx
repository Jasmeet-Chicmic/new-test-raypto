import React from "react";
import { StyledRegisterModal } from "./StyledRegisterModal";
import { useAppKitAccount } from "@reown/appkit/react";
import { openAppKitModal } from "../../../providers/AppKitProvider";

const WalletConnectionModal = ({ buttonText }) => {
  const { address, isConnected } = useAppKitAccount();

  React.useEffect(() => {
    if (isConnected && address) {
      // Replace console.log with your backend call
      console.log("Wallet connected:", address);
    }
  }, [isConnected, address]);

  const label =
    isConnected && address ? `${address.slice(0, 6)}...${address.slice(-4)}` : buttonText ?? "Connect Wallet";

  return (
    <StyledRegisterModal>
      <button type="button" className="register-button uppercase" onClick={() => openAppKitModal()}>
        {label}
      </button>
    </StyledRegisterModal>
  );
};

export default WalletConnectionModal;
