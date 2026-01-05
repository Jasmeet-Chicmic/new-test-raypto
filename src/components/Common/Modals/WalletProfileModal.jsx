import React from "react";
import Modal from "../../Modals/Modal";
import { StyledRegisterModal } from "./StyledRegisterModal";
import IMAGES from "../../../assets/images";
import ProfileDetailsForm from "../../home/Account/Profile/ProfileDetailsForm";
import PropTypes from "prop-types";
const WalletProfileModal = ({
  visible,
  onClose,
  onSubmit,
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
            <img loading="lazy" src={IMAGES.CloseIcon} width={16} height={16} alt="close" />
          </button>
          <div className="flex items-center gap-2 justify-center text-center pop-logo">
            <img loading="lazy" src={IMAGES.fullLogo} width={140} height={35} alt="logo" className="logo" />
          </div>

          <ProfileDetailsForm
            initialValues={initialValues}
            onSubmit={onSubmit}
            submitLabel="Continue"
            showSkip
            onSkip={onClose}
          />
        </div>
      </StyledRegisterModal>
    </Modal>
  );
};

WalletProfileModal.propTypes = {
  visible: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  initialValues: PropTypes.object,
};

export default WalletProfileModal;

