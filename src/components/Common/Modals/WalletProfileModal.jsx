import React, { useEffect } from "react";
import { useFormik } from "formik";
import Modal from "../../Modals/Modal";
import CloseButtonModal from "../../Modals/CloseButtonModal";
import { StyledRegisterModal } from "./StyledRegisterModal";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import IMAGES from "../../../assets/images";
const WalletProfileModal = ({ visible, onClose, onSubmit, isSubmitting }) => {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phoneNumber: "",
    },
    onSubmit: (values) => {
      onSubmit(values);
    },
  });

  useEffect(() => {
    if (!visible) {
      formik.resetForm();
    }
  }, [visible]);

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

          <form onSubmit={formik.handleSubmit} className="space-y-4">
            <div className="flex flex-col gap-1">
              <label className="text-[14px] text-[#97B588]">Full Name</label>
              <input
                name="name"
                type="text"
                className="bg-black/20 border border-white/20 rounded-md focus:outline-none focus:border-white/70  p-3"
                placeholder="Enter your name"
                value={formik.values.name}
                onChange={formik.handleChange}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[14px] text-[#97B588]">E-mail ID</label>
              <input
                name="email"
                type="email"
                className="bg-black/20 border border-white/20 rounded-md focus:outline-none focus:border-white/70  p-3"
                placeholder="user@example.com"
                value={formik.values.email}
                onChange={formik.handleChange}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[14px] text-[#97B588]">Phone (Optional)</label>
              <div className="bg-black/20 border border-white/20 rounded-md focus-within:border-white/70 px-2 py-1">
                <PhoneInput
                  international
                  defaultCountry="ID"
                  name="phoneNumber"
                  value={formik.values.phoneNumber}
                  onChange={(value) => formik.setFieldValue("phoneNumber", value || "")}
                  className="phone-input-field text-white/90"
                  numberInputProps={{
                    className:
                      "bg-transparent border-none text-white/90 focus:outline-none text-sm w-full py-2",
                  }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-2 items-end justify-center">
              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-[1rem] text-[#C4C4C4] hover:text-white transition-colors whitespace-nowrap px-5"
                >
                  Skip
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="text-[1rem] register-button disabled:opacity-60 disabled:cursor-not-allowed !px-6"
                >
                  {isSubmitting ? "Saving..." : "Continue"}
                </button>

              </div>
            </div>
          </form>
        </div>
      </StyledRegisterModal>
    </Modal>
  );
};

export default WalletProfileModal;

