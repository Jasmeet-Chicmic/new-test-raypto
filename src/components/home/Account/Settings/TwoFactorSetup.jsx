import React, {useState, useEffect} from "react";
import {useTranslation} from "react-i18next";
import {toast} from "react-toastify";
import {
 useToggleTwoFactorMutation,
 useVerifyTwoFactorMutation,
} from "../../../../store/api/userApi";
import "./TwoFactorSetup.css";

// Step constants
const STEPS = {
 QR: "qr",
 VERIFY: "verify",
 BACKUP: "backup",
};

const TwoFactorSetup = ({isOpen, onClose, onSuccess}) => {
 const {t} = useTranslation();

 const [step, setStep] = useState(STEPS.QR);
 const [qrCode, setQrCode] = useState("");
 const [twoFASecret, setTwoFASecret] = useState("");
 const [otpCode, setOtpCode] = useState("");
 const [backupCodes, setBackupCodes] = useState([]);

 // API Hooks
 const [toggleTwoFactor, {isLoading: isToggling}] =
  useToggleTwoFactorMutation();
 const [verifyTwoFactor, {isLoading: isVerifying}] =
  useVerifyTwoFactorMutation();

 // Initialize 2FA - Get QR Code
 const initializeTwoFA = async () => {
  try {
   const response = await toggleTwoFactor({isTwoFAEnabled: true}).unwrap();
   if (response?.data?.qr && response?.data?.twoFASecret) {
    setQrCode(response.data.qr);
    setTwoFASecret(response.data.twoFASecret);
   } else {
    toast.error(t("account.settings.2fa.errors.qrFailed"));
   }
  } catch (err) {
   const errorMessage =
    err?.data?.message || t("account.settings.2fa.errors.enableFailed");
   toast.error(errorMessage);
  }
 };

 // Start the setup when modal opens
 useEffect(() => {
  if (isOpen && !qrCode) {
   initializeTwoFA();
  }
 }, [isOpen]);

 // Handle OTP verification
 const handleVerifyOTP = async () => {
  if (!otpCode || otpCode.length !== 6) {
   toast.error(t("account.settings.2fa.errors.invalidCode"));
   return;
  }

  try {
   const response = await verifyTwoFactor({code: otpCode}).unwrap();
   if (response?.data?.backupCodes) {
    setBackupCodes(response.data.backupCodes);
    setStep(STEPS.BACKUP);
   } else {
    handleComplete();
   }
  } catch (err) {
   const errorMessage =
    err?.data?.message || t("account.settings.2fa.errors.verifyFailed");
   toast.error(errorMessage);
  }
 };

 // Copy backup codes to clipboard
 const handleCopyBackupCodes = () => {
  const codesText = backupCodes.join("\n");
  navigator.clipboard.writeText(codesText);
  toast.success(t("account.settings.2fa.setup.codeCopied"));
 };

 // Complete and close
 const handleComplete = () => {
  if (onSuccess) onSuccess();
  handleClose();
 };

 // Close and reset
 const handleClose = () => {
  setStep(STEPS.QR);
  setQrCode("");
  setTwoFASecret("");
  setOtpCode("");
  setBackupCodes([]);
  onClose();
 };

 if (!isOpen) return null;

 // Step 1: QR Code
 const renderQRStep = () => (
  <>
   <div className="two-fa-step-indicator">
    <div className="two-fa-step-dot active" />
    <div className="two-fa-step-dot" />
    <div className="two-fa-step-dot" />
   </div>

   <h3 className="two-fa-title">
    {t("account.settings.2fa.setup.step1Title")}
   </h3>
   <p className="two-fa-description">
    {t("account.settings.2fa.setup.step1Description")}
   </p>

   {isToggling ? (
    <p className="two-fa-description center">
     {t("account.settings.2fa.setup.loadingQR")}
    </p>
   ) : qrCode ? (
    <>
     <div className="two-fa-qr-container">
      <img src={qrCode} alt="2FA QR Code" />
     </div>

     <p className="two-fa-small-text">
      {t("account.settings.2fa.setup.manualEntry")}
     </p>
     <div className="two-fa-secret-code">{twoFASecret}</div>

     <button
      className="two-fa-btn two-fa-btn-primary"
      onClick={() => setStep(STEPS.VERIFY)}
     >
      {t("account.settings.2fa.setup.continue")}
     </button>
    </>
   ) : (
    <button className="two-fa-btn two-fa-btn-primary" onClick={initializeTwoFA}>
     {t("account.settings.2fa.setup.retry")}
    </button>
   )}

   <button className="two-fa-btn two-fa-btn-secondary" onClick={handleClose}>
    {t("account.settings.2fa.setup.cancel")}
   </button>
  </>
 );

 // Step 2: Verify OTP
 const renderVerifyStep = () => (
  <>
   <div className="two-fa-step-indicator">
    <div className="two-fa-step-dot active" />
    <div className="two-fa-step-dot active" />
    <div className="two-fa-step-dot" />
   </div>

   <h3 className="two-fa-title">
    {t("account.settings.2fa.setup.step2Title")}
   </h3>
   <p className="two-fa-description">
    {t("account.settings.2fa.setup.step2Description")}
   </p>

   <input
    type="text"
    className="two-fa-otp-input"
    value={otpCode}
    onChange={(e) => {
     setOtpCode(e.target.value.replace(/\D/g, "").slice(0, 6));
    }}
    placeholder="000000"
    maxLength={6}
    autoFocus
   />

   <button
    className="two-fa-btn two-fa-btn-primary"
    onClick={handleVerifyOTP}
    disabled={isVerifying || otpCode.length !== 6}
   >
    {isVerifying
     ? t("account.settings.2fa.setup.verifying")
     : t("account.settings.2fa.setup.verifyEnable")}
   </button>

   <button
    className="two-fa-btn two-fa-btn-secondary"
    onClick={() => {
     setOtpCode("");
     setStep(STEPS.QR);
    }}
   >
    {t("account.settings.2fa.setup.back")}
   </button>
  </>
 );

 // Step 3: Backup Codes
 const renderBackupStep = () => (
  <>
   <div className="two-fa-step-indicator">
    <div className="two-fa-step-dot active" />
    <div className="two-fa-step-dot active" />
    <div className="two-fa-step-dot active" />
   </div>

   <span className="two-fa-success-icon">🎉</span>
   <h3 className="two-fa-title center">
    {t("account.settings.2fa.setup.step3Title")}
   </h3>
   <p className="two-fa-description">
    {t("account.settings.2fa.setup.step3Description")}
   </p>

   <div className="two-fa-backup-codes-container">
    <div className="two-fa-backup-codes-grid">
     {backupCodes.map((code, index) => (
      <div key={index} className="two-fa-backup-code">
       {code}
      </div>
     ))}
    </div>
   </div>

   <button
    className="two-fa-btn two-fa-btn-primary"
    onClick={handleCopyBackupCodes}
   >
    📋 {t("account.settings.2fa.setup.copyBackupCodes")}
   </button>

   <button className="two-fa-btn two-fa-btn-secondary" onClick={handleComplete}>
    {t("account.settings.2fa.setup.done")}
   </button>
  </>
 );

 return (
  <div
   className="two-fa-modal-overlay"
   onClick={(e) => e.target === e.currentTarget && handleClose()}
  >
   <div className="two-fa-modal-content">
    {step === STEPS.QR && renderQRStep()}
    {step === STEPS.VERIFY && renderVerifyStep()}
    {step === STEPS.BACKUP && renderBackupStep()}
   </div>
  </div>
 );
};

export default TwoFactorSetup;
