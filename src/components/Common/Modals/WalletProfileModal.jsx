import React, { useEffect } from "react";
import { useFormik } from "formik";
import Modal from "../../Modals/Modal";
import CloseButtonModal from "../../Modals/CloseButtonModal";
import { StyledRegisterModal } from "./StyledRegisterModal";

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
      <StyledRegisterModal>
        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-white">Complete Your Profile</h2>
              <p className="text-sm text-[#B1B6C6] mt-1">
                Share your basic details to unlock bonus rewards. You can skip if you prefer.
              </p>
            </div>
            <CloseButtonModal onClick={onClose} />
          </div>

          <form onSubmit={formik.handleSubmit} className="space-y-4">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-[#B1B6C6] uppercase">Name</label>
              <input
                name="name"
                type="text"
                className="bg-[#0F141E] border border-[#2A3442] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#FFE81A]"
                placeholder="Enter your name"
                value={formik.values.name}
                onChange={formik.handleChange}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-[#B1B6C6] uppercase">Email</label>
              <input
                name="email"
                type="email"
                className="bg-[#0F141E] border border-[#2A3442] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#FFE81A]"
                placeholder="user@example.com"
                value={formik.values.email}
                onChange={formik.handleChange}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-[#B1B6C6] uppercase">Phone Number</label>
              <input
                name="phoneNumber"
                type="text"
                className="bg-[#0F141E] border border-[#2A3442] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#FFE81A]"
                placeholder="Enter phone number"
                value={formik.values.phoneNumber}
                onChange={formik.handleChange}
              />
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="register-button uppercase disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Saving..." : "Save & Continue"}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="text-sm text-[#B1B6C6] hover:text-white transition-colors"
              >
                Skip for now
              </button>
            </div>
          </form>
        </div>
      </StyledRegisterModal>
    </Modal>
  );
};

export default WalletProfileModal;

