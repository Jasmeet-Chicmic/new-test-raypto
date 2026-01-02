import React, {useMemo} from "react";
import {useTranslation} from "react-i18next";
import {useFormik} from "formik";
import PhoneInput from "react-phone-number-input/min";
import "react-phone-number-input/style.css";
import {toast} from "react-toastify";
import {
 useGetProfileQuery,
 useUpdateProfileMutation,
} from "../../../../store/api/userApi";
import {useAppSelector} from "../../../../store/hooks";

const DEFAULT_VALUES = {
 name: "",
 email: "",
 phoneNumber: "",
 referralCode: "",
};

const ProfileDetailsForm = ({
 initialValues = DEFAULT_VALUES,
 onSubmit,
 submitLabel,
 isSubmitting = false,
 showSkip = false,
 onSkip,
 className = "",
 skipLabel,
}) => {
 const {t} = useTranslation();
 const finalSubmitLabel = submitLabel || t("account.profile.save");
 const finalSkipLabel = skipLabel || t("account.profile.skip");

 // Fetch profile data
 const token = useAppSelector((state) => state.auth.token);

 const {
  data: profileResponse,
  isLoading: isProfileLoading,
  refetch,
 } = useGetProfileQuery(undefined, {
  skip: !token,
  refetchOnMountOrArgChange: true,
 });
 const profileData = profileResponse?.data;

 // Check if referral code entry is allowed (from API response)
 // If isReferralAllowed is false, the field will be non-editable (referral already applied)
 const isReferralAllowed = profileData?.isReferralAllowed ?? true;

 // Get the referral time limit from backend (defaults to 24 hours if not provided)
 const referralTimeLimitInHours = profileData?.referralTimeLimitInHours ?? 24;

 // Merge fetched profile data with initialValues (initialValues takes precedence if provided)
 const formInitialValues = useMemo(
  () => ({
   ...DEFAULT_VALUES,
   name: profileData?.name || initialValues?.name || "",
   email: profileData?.email || initialValues?.email || "",
   phoneNumber: profileData?.phoneNumber || initialValues?.phoneNumber || "",
   referralCode: initialValues?.referralCode || "",
  }),
  [profileData, initialValues]
 );

 const [updateProfile, {isLoading: isUpdating}] = useUpdateProfileMutation();

 const formik = useFormik({
  initialValues: formInitialValues,
  enableReinitialize: true,
  onSubmit: async (values, formikHelpers) => {
   try {
    const response = await updateProfile(values).unwrap();
    refetch();
    await onSubmit?.(values, response, formikHelpers);
   } catch (error) {
    const message =
     error?.data?.message ||
     error?.error ||
     t("account.profile.validation.updateError");
    toast.error(message);
    throw error;
   }
  },
 });

 return (
  <form onSubmit={formik.handleSubmit} className={`space-y-4 ${className}`}>
   {isProfileLoading ? (
    <div className="space-y-4 animate-pulse">
     <div className="flex flex-col gap-1">
      <div className="h-4 w-20 bg-white/10 rounded" />
      <div className="h-12 bg-white/10 rounded-md" />
     </div>
     <div className="flex flex-col gap-1">
      <div className="h-4 w-16 bg-white/10 rounded" />
      <div className="h-12 bg-white/10 rounded-md" />
     </div>
     <div className="flex flex-col gap-1">
      <div className="h-4 w-16 bg-white/10 rounded" />
      <div className="h-12 bg-white/10 rounded-md" />
     </div>
    </div>
   ) : (
    <>
     <div className="flex flex-col gap-1">
      <label className="text-[14px] text-[#97B588]">
       {t("account.profile.fullName")}
      </label>
      <input
       name="name"
       type="text"
       className="bg-black/20 border border-white/20 rounded-md focus:outline-none focus:border-white/70 p-3"
       placeholder={t("account.profile.enterName")}
       value={formik.values.name}
       onChange={formik.handleChange}
      />
     </div>

     <div className="flex flex-col gap-1">
      <label className="text-[14px] text-[#97B588] profile-details-label flex justify-between mb-2">
       {t("account.profile.email")}
       <div className="status">
        <svg
         xmlns="http://www.w3.org/2000/svg"
         x="0px"
         y="0px"
         width="52px"
         height="52px"
         viewBox="0 0 52 52"
         enableBackground="new 0 0 52 52"
         color="currentColor"
         size="16"
         style={{
          color: profileData?.isEmailVerified ? "#7ac753" : "rgb(94, 98, 111)",
          marginRight: "8px",
         }}
        >
         <path d="M26,2C12.7,2,2,12.7,2,26s10.7,24,24,24s24-10.7,24-24S39.3,2,26,2z M39.4,20L24.1,35.5 c-0.6,0.6-1.6,0.6-2.2,0L13.5,27c-0.6-0.6-0.6-1.6,0-2.2l2.2-2.2c0.6-0.6,1.6-0.6,2.2,0l4.4,4.5c0.4,0.4,1.1,0.4,1.5,0L35,15.5 c0.6-0.6,1.6-0.6,2.2,0l2.2,2.2C40.1,18.3,40.1,19.3,39.4,20z"></path>
        </svg>
        <div
         style={{color: profileData?.isEmailVerified ? "#7ac753" : undefined}}
        >
         {profileData?.isEmailVerified
          ? t("account.settings.verified")
          : t("account.settings.unverified")}
        </div>
       </div>
      </label>
      <input
       name="email"
       type="email"
       disabled={profileData?.isEmailVerified}
       className={`bg-black/20 border border-white/20 rounded-md focus:outline-none focus:border-white/70 p-3 ${
        profileData?.isEmailVerified ? "opacity-60 cursor-not-allowed" : ""
       }`}
       placeholder={t("account.profile.enterEmail")}
       value={formik.values.email}
       onChange={formik.handleChange}
      />
      {/* {profileData?.isEmailVerified && (
       <p className="text-xs text-green-400/80">
        {t("account.profile.emailVerified")}
       </p>
      )} */}
     </div>

     <div className="flex flex-col gap-1">
      <label className="text-[14px] text-[#97B588]">
       {t("account.profile.phone")}
      </label>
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

     <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2">
       <label className="text-[14px] text-[#97B588]">
        {t("account.profile.referralCode")}
       </label>
      </div>
      <input
       name="referralCode"
       type="text"
       disabled={!isReferralAllowed}
       className={`bg-black/20 border border-white/20 rounded-md focus:outline-none focus:border-white/70 p-3 ${
        !isReferralAllowed ? "opacity-60 cursor-not-allowed" : ""
       }`}
       placeholder={t("account.profile.enterReferralCode")}
       value={formik.values.referralCode}
       onChange={formik.handleChange}
      />
      {!isReferralAllowed && (
       <p className="text-xs text-white/50">
        {t("account.profile.referralCodeApplied", {
         hours: referralTimeLimitInHours,
        })}
       </p>
      )}
      {isReferralAllowed && (
       <p className="text-xs text-yellow-400/80">
        {t("account.profile.referralCodeExpiry", {
         hours: referralTimeLimitInHours,
        })}
       </p>
      )}
     </div>

     <div className="flex flex-col gap-3 flex-wrap pt-2 items-end justify-center">
      <div className="flex items-center justify-end gap-3 flex-nowrap">
       {showSkip && (
        <button
         type="button"
         onClick={onSkip}
         className="text-[1rem] text-[#C4C4C4] hover:text-white transition-colors whitespace-nowrap px-5"
        >
         {finalSkipLabel}
        </button>
       )}
       <button
        type="submit"
        disabled={
         isSubmitting || isUpdating || formik.isSubmitting || !formik.dirty
        }
        className="text-[1rem] register-button disabled:opacity-60 disabled:cursor-not-allowed !px-6 !py-2 whitespace-nowrap"
       >
        {isSubmitting || isUpdating || formik.isSubmitting
         ? t("account.profile.saving")
         : finalSubmitLabel}
       </button>
      </div>
     </div>
    </>
   )}
  </form>
 );
};

export default ProfileDetailsForm;
