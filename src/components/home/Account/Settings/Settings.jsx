import {useFormik} from "formik";
import React, {useState, useEffect} from "react";
import {useTranslation} from "react-i18next";
import {toast} from "react-toastify";
import * as Yup from "yup";

// Importing SVG icons
import {ReactComponent as GEAR} from "../../../../assets/images/Frame (51).svg?react";
import AccountPageTitle from "../Common/AccountPageTitle";
import {StyleProfile} from "../Profile/styles";
import {
 useGetProfileQuery,
 useToggleTwoFactorMutation,
 useRegenerateBackupCodesMutation,
 useSendVerifyEmailMutation,
} from "../../../../store/api/userApi";
import TwoFactorSetup from "./TwoFactorSetup";
import BackupCodesDisplay from "./BackupCodesDisplay";
import LoginHistoryModal from "./LoginHistoryModal";

const Settings = () => {
 const {t} = useTranslation();
 const [is2FAModalOpen, setIs2FAModalOpen] = useState(false);
 const [isBackupCodesModalOpen, setIsBackupCodesModalOpen] = useState(false);
 const [isLoginHistoryModalOpen, setIsLoginHistoryModalOpen] = useState(false);
 const [backupCodes, setBackupCodes] = useState([]);
 const [isVerificationEmailSent, setIsVerificationEmailSent] = useState(false);

 // API Hooks
 const {data: profileData, refetch: refetchProfile} = useGetProfileQuery();
 const [toggleTwoFactor, {isLoading: isToggling}] =
  useToggleTwoFactorMutation();
 const [regenerateBackupCodes, {isLoading: isRegenerating}] =
  useRegenerateBackupCodesMutation();
 const [sendVerifyEmail, {isLoading: isSendingVerification}] =
  useSendVerifyEmailMutation();

 const isTwoFAEnabled = profileData?.data?.isTwoFAEnabled ?? false;
 const profileEmail = profileData?.data?.email ?? "";
 const isEmailVerified = profileData?.data?.isEmailVerified ?? false;

 // Handle sending verification email
 const handleSendVerificationEmail = async () => {
  if (!emailFormik.values.email) {
   toast.error(t("account.settings.validation.emailRequired"));
   return;
  }
  try {
   await sendVerifyEmail().unwrap();
   setIsVerificationEmailSent(true);
   toast.success(t("account.settings.toasts.verificationEmailSent"));
  } catch (error) {
   const errorMessage =
    error?.data?.message ||
    t("account.settings.toasts.verificationEmailFailed");
   toast.error(errorMessage);
  }
 };

 // Handle Disable 2FA
 const handleDisable2FA = async () => {
  try {
   await toggleTwoFactor({isTwoFAEnabled: false}).unwrap();
   toast.success(t("account.settings.2fa.disabledToast"));
   refetchProfile();
  } catch (error) {
   const errorMessage =
    error?.data?.message || t("account.settings.2fa.errors.disableFailed");
   toast.error(errorMessage);
  }
 };

 // Handle 2FA setup success
 const handle2FASuccess = () => {
  toast.success(t("account.settings.2fa.enabledToast"));
  refetchProfile();
 };

 // Handle Regenerate Backup Codes
 const handleRegenerateBackupCodes = async () => {
  try {
   const response = await regenerateBackupCodes().unwrap();
   const codes = response?.data?.backupCodes || [];
   setBackupCodes(codes);
   setIsBackupCodesModalOpen(true);
   toast.success(t("account.settings.2fa.backupCodes.regeneratedToast"));
  } catch (error) {
   const errorMessage =
    error?.data?.message ||
    t("account.settings.2fa.backupCodes.regenerateFailed");
   toast.error(errorMessage);
  }
 };

 // Copy all backup codes to clipboard
 const handleCopyAllCodes = () => {
  const codesText = backupCodes.join("\n");
  navigator.clipboard.writeText(codesText);
  toast.success(t("account.settings.2fa.backupCodes.copiedToast"));
 };

 const emailValidationSchema = Yup.object().shape({
  email: Yup.string()
   .email(t("account.settings.validation.emailInvalid"))
   .required(t("account.settings.validation.emailRequired")),
 });

 const emailFormik = useFormik({
  initialValues: {
   email: profileEmail,
  },
  enableReinitialize: true,
  validationSchema: emailValidationSchema,
  onSubmit: (values, {resetForm}) => {
   toast.success(t("account.settings.toasts.emailChanged"));
   resetForm();
  },
 });

 return (
  <StyleProfile className="profile-container">
   {/* SETTINGS TITLE */}
   <AccountPageTitle icon={GEAR} title={t("account.settings.title")} />

   <div class="section-container">
    <div class="title-status flex items-center justify-between">
     <h3 class="section-title" style={{margin: "0px"}}>
      {t("account.settings.emailAddress")}{" "}
     </h3>
     {/* <div
      class="btn-show"
      style={{marginRight: "auto"}}
      onClick={() => toast.info(t("account.settings.toasts.moreShown"))}
     >
      {t("account.settings.loginHistory.show")}
     </div> */}
     <div class="status">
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
        color: isEmailVerified ? "#7ac753" : "rgb(94, 98, 111)",
        marginRight: "8px",
       }}
      >
       <path d="M26,2C12.7,2,2,12.7,2,26s10.7,24,24,24s24-10.7,24-24S39.3,2,26,2z M39.4,20L24.1,35.5 c-0.6,0.6-1.6,0.6-2.2,0L13.5,27c-0.6-0.6-0.6-1.6,0-2.2l2.2-2.2c0.6-0.6,1.6-0.6,2.2,0l4.4,4.5c0.4,0.4,1.1,0.4,1.5,0L35,15.5 c0.6-0.6,1.6-0.6,2.2,0l2.2,2.2C40.1,18.3,40.1,19.3,39.4,20z"></path>
      </svg>
      <div style={{color: isEmailVerified ? "#7ac753" : undefined}}>
       {isEmailVerified
        ? t("account.settings.verified")
        : t("account.settings.unverified")}
      </div>
     </div>
    </div>
    <form onSubmit={emailFormik.handleSubmit}>
     <div>
      <div className="mt-2">
       <div className="input-container">
        <input
         type="text"
         name="email"
         //  placeholder={t("account.settings.enterNewEmail")}
         id="rollbit-field-11414"
         value={emailFormik.values.email}
         onChange={emailFormik.handleChange}
         disabled={true}
         readOnly={true}
         style={profileEmail ? {cursor: "not-allowed", opacity: 0.7} : {}}
        />
       </div>
      </div>
     </div>
     {emailFormik.errors.email && (
      <div className="required">{emailFormik.errors.email}</div>
     )}
     {!isEmailVerified && (
      <button
       type="button"
       class="submit-button"
       style={{marginTop: "24px"}}
       onClick={handleSendVerificationEmail}
       disabled={
        isSendingVerification ||
        !emailFormik.values.email ||
        isEmailVerified ||
        isVerificationEmailSent
       }
      >
       {isSendingVerification ? (
        <span className="btn-loader"></span>
       ) : isVerificationEmailSent ? (
        t("account.settings.emailSent")
       ) : (
        t("account.settings.sendVerification")
       )}
      </button>
     )}
    </form>
   </div>

   {/* 2FA */}
   <div className="section-container">
    <div className="title-status">
     <h3 className="section-title" style={{margin: "0px auto 0px 0px"}}>
      {t("account.settings.2fa.title")}
     </h3>
     <div className="status">
      <svg
       enableBackground="new 0 0 229.5 229.5"
       viewBox="0 0 229.5 229.5"
       xmlns="http://www.w3.org/2000/svg"
       size="15"
       style={{
        marginRight: "8px",
        fill: isTwoFAEnabled ? "#7ac753" : "#5E626F",
       }}
      >
       <path d="m214.419 32.12c-.412-2.959-2.541-5.393-5.419-6.193l-92.24-25.652c-1.315-.366-2.704-.366-4.02 0l-92.24 25.652c-2.878.8-5.007 3.233-5.419 6.193-.535 3.847-12.74 94.743 18.565 139.961 31.268 45.164 77.395 56.738 79.343 57.209.579.14 1.169.209 1.761.209s1.182-.07 1.761-.209c1.949-.471 48.076-12.045 79.343-57.209 31.305-45.217 19.1-136.113 18.565-139.961zm-40.186 53.066-62.917 62.917c-1.464 1.464-3.384 2.197-5.303 2.197s-3.839-.732-5.303-2.197l-38.901-38.901c-1.407-1.406-2.197-3.314-2.197-5.303s.791-3.897 2.197-5.303l7.724-7.724c2.929-2.928 7.678-2.929 10.606 0l25.874 25.874 49.89-49.891c1.406-1.407 3.314-2.197 5.303-2.197s3.897.79 5.303 2.197l7.724 7.724c2.929 2.929 2.929 7.678 0 10.607z"></path>
      </svg>
      <span style={{color: isTwoFAEnabled ? "#7ac753" : "#5E626F"}}>
       {isTwoFAEnabled
        ? t("account.settings.2fa.enabled")
        : t("account.settings.2fa.disabled")}
      </span>
     </div>
    </div>
    <p className="description-text">{t("account.settings.2fa.description1")}</p>
    {/* <p className="description-text" style={{marginBottom: "24px"}}>
     {t("account.settings.2fa.description2")}
    </p> */}
    {isTwoFAEnabled ? (
     <>
      <div className="flex items-center gap-2 justify-between mt-6">
       {/* Backup Codes Section when 2FA is enabled */}
       <div className="backup-codes-section" style={{marginBottom: "16px"}}>
        <button
         className="submit-button"
         onClick={handleRegenerateBackupCodes}
         disabled={isRegenerating}
         // style={{background: "#6c757d", marginBottom: "12px"}}
        >
         {isRegenerating ? (
          <span className="btn-loader"></span>
         ) : (
          t("account.settings.2fa.backupCodes.regenerate")
         )}
        </button>
       </div>
       <div className="button-disable2fa">
        <button
         className="submit-button"
         onClick={handleDisable2FA}
         disabled={isToggling||isRegenerating}
         //  style={{background: "#dc3545"}}
        >
         {isToggling ? (
          <span className="btn-loader"></span>
         ) : (
          t("account.settings.2fa.disable")
         )}
        </button>
       </div>
      </div>
      <div>
       <p
        className="description-text"
        style={{color: "#ffc107", marginBottom: "0px"}}
       >
        ⚠️ {t("account.settings.2fa.backupCodes.warning")}
       </p>
      </div>
     </>
    ) : (
     <button className="submit-button" onClick={() => setIs2FAModalOpen(true)}>
      {t("account.settings.2fa.enable")}
     </button>
    )}
   </div>

   {/* LOGIN HISTORY */}
   <div className="section-container">
    <div className="title-button">
     <h3 className="section-title" style={{margin: "0px auto 0px 0px"}}>
      {t("account.settings.loginHistory.title")}
     </h3>
     <button
      className="change-button"
      onClick={() => setIsLoginHistoryModalOpen(true)}
     >
      {t("account.settings.loginHistory.show")}
     </button>
    </div>
   </div>

   {/* TIPS */}
   {/* <div className="section-container">
    <div className="title-button">
     <h3 className="section-title" style={{margin: "0px auto 0px 0px"}}>
      {t("account.settings.tips.title")}
     </h3>
     <button
      className="change-button"
      onClick={() => toast.info(t("account.settings.tips.shownToast"))}
     >
      {t("account.settings.tips.show")}
     </button>
    </div>
   </div> */}

   {/* 2FA Setup Modal */}
   <TwoFactorSetup
    isOpen={is2FAModalOpen}
    onClose={() => setIs2FAModalOpen(false)}
    onSuccess={handle2FASuccess}
   />

   {/* Backup Codes Modal */}
   {isBackupCodesModalOpen && (
    <div className="two-fa-modal-overlay">
     <div className="two-fa-modal-content">
      <BackupCodesDisplay
       backupCodes={backupCodes}
       onCopy={handleCopyAllCodes}
       onDone={() => setIsBackupCodesModalOpen(false)}
       title={t("account.settings.2fa.backupCodes.title")}
       description={t("account.settings.2fa.backupCodes.description")}
       doneButtonText={t("account.settings.2fa.backupCodes.close")}
      />
     </div>
    </div>
   )}

   {/* Login History Modal */}
   <LoginHistoryModal
    isOpen={isLoginHistoryModalOpen}
    onClose={() => setIsLoginHistoryModalOpen(false)}
   />
  </StyleProfile>
 );
};

export default Settings;
