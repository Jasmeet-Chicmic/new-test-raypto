import React from "react";
import Modal from "../../Modals/Modal";
import { StyledRegisterModal } from "./StyledRegisterModal";
import IMAGES from "../../../assets/images";
import ProfileDetailsForm from "../../home/Account/Profile/ProfileDetailsForm";

const WalletProfileModal = ({
  visible,
  onClose,
  onSubmit,
  isSubmitting,
  initialValues,
}) => {

  if (!visible) {
    return null;
  }

  return (
    <Modal maxWidth={890} isOpen={visible} onClose={onClose} canDismiss={false}>
      <StyledRegisterModal className="wallet-profilie-modal">
        <div className="p-6 space-y-4 relative">
          {/* <CloseButtonModal className="close-button"/> */}
          <button className="close-button" onClick={onClose}>
            <img src={IMAGES.CloseIcon} alt="close"  />
          </button>
          <div className="flex items-center gap-2 justify-center text-center pop-logo">
            <img src={IMAGES.fullLogo} alt="logo" className="logo" />
          </div>

          <ProfileDetailsForm
            initialValues={initialValues}
            onSubmit={onSubmit}
            isSubmitting={isSubmitting}
            submitLabel="Continue"
            showSkip
            onSkip={onClose}
          />
        </div>
      </StyledRegisterModal>
    </Modal>
  );
};

export default WalletProfileModal;

