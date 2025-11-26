import React, { useMemo } from "react";
import { useFormik } from "formik";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

const DEFAULT_VALUES = {
  name: "",
  email: "",
  phoneNumber: "",
};

const ProfileDetailsForm = ({
  initialValues = DEFAULT_VALUES,
  onSubmit,
  submitLabel = "Save",
  isSubmitting = false,
  showSkip = false,
  onSkip,
  className = "",
  skipLabel = "Skip",
}) => {
  const formInitialValues = useMemo(
    () => ({
      ...DEFAULT_VALUES,
      ...initialValues,
    }),
    [initialValues]
  );

  const formik = useFormik({
    initialValues: formInitialValues,
    enableReinitialize: true,
    onSubmit: async (values, formikHelpers) => {
      await onSubmit?.(values, formikHelpers);
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} className={`space-y-4 ${className}`}>
      <div className="flex flex-col gap-1">
        <label className="text-[14px] text-[#97B588]">Full Name</label>
        <input
          name="name"
          type="text"
          className="bg-black/20 border border-white/20 rounded-md focus:outline-none focus:border-white/70 p-3"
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
          className="bg-black/20 border border-white/20 rounded-md focus:outline-none focus:border-white/70 p-3"
          placeholder="user@example.com"
          value={formik.values.email}
          onChange={formik.handleChange}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-[14px] text-[#97B588]">Phone</label>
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
        <div className="flex items-center justify-end gap-3 flex-wrap">
          {showSkip && (
            <button
              type="button"
              onClick={onSkip}
              className="text-[1rem] text-[#C4C4C4] hover:text-white transition-colors whitespace-nowrap px-5"
            >
              {skipLabel}
            </button>
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            className="text-[1rem] register-button disabled:opacity-60 disabled:cursor-not-allowed !px-6 whitespace-nowrap"
          >
            {isSubmitting ? "Saving..." : submitLabel}
          </button>
        </div>
      </div>
    </form>
  );
};

export default ProfileDetailsForm;


