import React, {useState} from "react";
import {useTranslation} from "react-i18next";
import {toast} from "react-toastify";
import {useVerifyOtpMutation} from "../../../store/api/authApi";
import {OTP_TYPE} from "../../../store/constants/apiEndpoints";
import {useAppDispatch} from "../../../store/hooks";
import {setAuthToken} from "../../../store/slices/authSlice";
import "./TwoFactorLogin.css";
import IMAGES from "../../../assets/images";
import PropTypes from "prop-types";
// OTP Method constants
const OTP_METHOD = {
 AUTHENTICATOR: "authenticator",
 BACKUP_CODE: "backup",
};

const TwoFactorLogin = ({isOpen, onClose, onSuccess}) => {
 const {t} = useTranslation();
 const dispatch = useAppDispatch();

 const [method, setMethod] = useState(OTP_METHOD.AUTHENTICATOR);
 const [otpCode, setOtpCode] = useState("");

 const [verifyOtp, {isLoading}] = useVerifyOtpMutation();

 const handleVerify = async () => {
  if (!otpCode) {
   toast.error(t("auth.2fa.errors.enterCode"));
   return;
  }

  if (method === OTP_METHOD.AUTHENTICATOR && otpCode.length !== 6) {
   toast.error(t("auth.2fa.errors.invalidCode"));
   return;
  }

  try {
   const otpType =
    method === OTP_METHOD.AUTHENTICATOR
     ? OTP_TYPE.AUTHENTICATOR
     : OTP_TYPE.BACKUP_CODE;

   const response = await verifyOtp({otp: otpCode, otpType}).unwrap();

   // Get token from response and set it
   const token = response?.data?.token;
   if (token) {
    dispatch(setAuthToken(token));
   }

   toast.success(t("auth.2fa.success"));
   if (onSuccess) onSuccess();
   handleClose();
  } catch (err) {
   const errorMessage = err?.data?.message || t("auth.2fa.errors.verifyFailed");
   toast.error(errorMessage);
  }
 };

 const handleClose = (isCancel) => {
  setOtpCode("");
  setMethod(OTP_METHOD.AUTHENTICATOR);
  onClose(isCancel);
 };

 if (!isOpen) return null;

 return (
  <div className="two-fa-login-overlay">
   <div className="two-fa-login-content">
    <div className="two-fa-login-icon flex items-center justify-center">
     <img src={IMAGES.lockImg} alt="lock" className="w-16 h-16" />
    </div>
    <h3 className="two-fa-login-title">{t("auth.2fa.title")}</h3>
    <p className="two-fa-login-description">{t("auth.2fa.description")}</p>

    {/* Method Toggle */}
    <div className="two-fa-login-tabs">
     <button
      className={`two-fa-login-tab ${
       method === OTP_METHOD.AUTHENTICATOR ? "active" : ""
      }`}
      onClick={() => {
       setMethod(OTP_METHOD.AUTHENTICATOR);
       setOtpCode("");
      }}
     >
      {t("auth.2fa.authenticator")}
     </button>
     <button
      className={`two-fa-login-tab ${
       method === OTP_METHOD.BACKUP_CODE ? "active" : ""
      }`}
      onClick={() => {
       setMethod(OTP_METHOD.BACKUP_CODE);
       setOtpCode("");
      }}
     >
      {t("auth.2fa.backupCode")}
     </button>
    </div>

    {/* OTP Input */}
    {method === OTP_METHOD.AUTHENTICATOR ? (
     <>
      <p className="two-fa-login-hint">{t("auth.2fa.authenticatorHint")}</p>
      <input
       type="text"
       className="two-fa-login-input"
       value={otpCode}
       onChange={(e) =>
        setOtpCode(e.target.value.replaceAll(/\D/g, "").slice(0, 6))
       }
       placeholder="000000"
       maxLength={6}
       autoFocus
      />
     </>
    ) : (
     <>
      <p className="two-fa-login-hint">{t("auth.2fa.backupCodeHint")}</p>
      <input
       type="text"
       className="two-fa-login-input backup"
       value={otpCode}
       onChange={(e) => setOtpCode(e.target.value.toUpperCase())}
       placeholder="XXXX-XXXX"
       autoFocus
      />
     </>
    )}

    {/* Buttons */}
    <button
     className="two-fa-login-btn primary"
     onClick={handleVerify}
     disabled={isLoading || !otpCode}
    >
     {isLoading ? t("auth.2fa.verifying") : t("auth.2fa.verify")}
    </button>

    <button
     className="two-fa-login-btn secondary"
     onClick={() => {
      handleClose(true);
     }}
     disabled={isLoading}
    >
     {t("auth.2fa.cancel")}
    </button>
   </div>
  </div>
 );
};

TwoFactorLogin.propTypes = {
 isOpen: PropTypes.bool,
 onClose: PropTypes.func,
 onSuccess: PropTypes.func,
};
export default TwoFactorLogin;
