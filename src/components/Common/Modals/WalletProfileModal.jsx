import React, { useEffect } from "react";
import { useFormik } from "formik";
import Modal from "../../Modals/Modal";
import CloseButtonModal from "../../Modals/CloseButtonModal";
import { StyledRegisterModal } from "./StyledRegisterModal";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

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
    <Modal maxWidth={500} isOpen={visible} onClose={onClose}>
      <StyledRegisterModal className="wallet-profilie-modal">
        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-white">Complete Your Profile</h2>
              <p className="text-sm text-[#ffffff] mt-1">
                Share your basic details to unlock bonus rewards. You can skip if you prefer.
              </p>
            </div>
            <CloseButtonModal onClick={onClose} />
          </div>

          <form onSubmit={formik.handleSubmit} className="space-y-4">
            <div className="flex flex-col gap-1">
              <label className="text-[14px] text-[#97B588]">Name</label>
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
              <label className="text-[14px] text-[#97B588]">Email</label>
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
                  type="submit"
                  disabled={isSubmitting}
                  className="register-button uppercase disabled:opacity-60 disabled:cursor-not-allowed button-save"
                >
                  {isSubmitting ? "Saving..." : "Save & Continue"}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-sm text-[#ffffff] hover:text-white transition-colors whitespace-nowrap px-5"
                >
                  Skip for now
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

