import {useState} from "react";
import {Link} from "react-router-dom";
import {useTranslation} from "react-i18next";
import {toast} from "react-toastify";
import {
 useGetProfileQuery,
 usePauseAccountMutation,
} from "../../../../../store/api/userApi";
import AccountPauseModal, {ACCOUNT_PAUSE_TYPE} from "./AccountPauseModal";
import "./SelfExclusion.css";
import { useAppSelector } from "../../../../../store/hooks";

const SelfExclusion = () => {
 const {t} = useTranslation();
 const [isBreakInPlayModalOpen, setIsBreakInPlayModalOpen] = useState(false);
 const [isSelfExclusionModalOpen, setIsSelfExclusionModalOpen] =
  useState(false);
  const token = useAppSelector((state) => state.auth.token);

 // Get profile data to check pause status
 const {data: profileData} = useGetProfileQuery();
 const [pauseAccount, {isLoading: isUnpausing}] = usePauseAccountMutation();

 const profile = profileData?.data || {};
 const isAccountPaused = profile.isAccountPaused;
 const accountPauseType = profile.accountPauseType;

 // Handle disable pause (unpause account)
 const handleDisablePause = async () => {
  try {
   const response = await pauseAccount({
    accountPauseType: ACCOUNT_PAUSE_TYPE.UNPAUSE_ACCOUNT,
   }).unwrap();

   if (response?.status) {
    toast.success(t("responsibleGambling.sections.disablePauseSuccess"));
   }
  } catch (error) {
   toast.error(
    error?.data?.message || t("responsibleGambling.sections.disablePauseError")
   );
  }
 };

 return (
  <div className="self-exclusion-page">
   {/* Hero Banner */}
   <div className="self-exclusion-hero">
    <div className="hero-icon">
     <svg viewBox="0 0 24 24" fill="currentColor" width="48" height="48">
      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
     </svg>
    </div>
   </div>

   {/* Break In Play Card */}
   <div className="exclusion-card">
    <div className="card-content">
     <h2 className="card-title">
      {t("responsibleGambling.sections.breakInPlay")}
     </h2>
     <p className="card-description">
      {t("responsibleGambling.selfExclusion.breakInPlayDescription")}
     </p>
    </div>
    <div className="card-footer flex-wrap gap-3">
     <span className="learn-more">
      {t("responsibleGambling.sections.learnMoreAbout")}{" "}
      <Link to="/responsible-gambling/raypto-smart" className="text-link-bold">
       {t("responsibleGambling.sections.breakInPlay")}
      </Link>
     </span>
     {isAccountPaused &&
      accountPauseType === ACCOUNT_PAUSE_TYPE.BREAK_IN_PLAY && (
       <button
        className="btn-request btn-disable-pause"
        onClick={handleDisablePause}
        disabled={isUnpausing}
       >
        {t("responsibleGambling.sections.disablePause")}
       </button>
      )}{" "}
     <button
      className="btn-request"
      onClick={() => setIsBreakInPlayModalOpen(true)}
      disabled={!token}
     >
      {t("responsibleGambling.sections.requestBreakInPlay")}
     </button>
    </div>
   </div>

   {/* Self Exclusion Card */}
   <div className="exclusion-card">
    <div className="card-content">
     <h2 className="card-title">
      {t("responsibleGambling.sections.selfExclusion")}
     </h2>
     <p className="card-description">
      {t("responsibleGambling.selfExclusion.selfExclusionDescription")}
     </p>
    </div>
    <div className="card-footer flex-wrap gap-3">
     <span className="learn-more">
      {t("responsibleGambling.sections.learnMoreAbout")}{" "}
      <Link to="/responsible-gambling/raypto-smart" className="text-link-bold">
       {t("responsibleGambling.sections.selfExclusion")}
      </Link>
     </span>
     {isAccountPaused &&
      accountPauseType === ACCOUNT_PAUSE_TYPE.SELF_EXCLUSION && (
       <button
        className="btn-request btn-disable-pause"
        onClick={handleDisablePause}
        disabled={isUnpausing}
       >
        {t("responsibleGambling.sections.disablePause")}
       </button>
      )}
     <button
      className="btn-request btn-self-exclusion"
      onClick={() => setIsSelfExclusionModalOpen(true)}
      disabled={!token}
     >
      {t("responsibleGambling.sections.requestSelfExclusion")}
     </button>
    </div>
   </div>

   {/* Break In Play Modal */}
   <AccountPauseModal
    isOpen={isBreakInPlayModalOpen}
    onClose={() => setIsBreakInPlayModalOpen(false)}
    type="breakInPlay"
   />

   {/* Self Exclusion Modal */}
   <AccountPauseModal
    isOpen={isSelfExclusionModalOpen}
    onClose={() => setIsSelfExclusionModalOpen(false)}
    type="selfExclusion"
   />
  </div>
 );
};

export default SelfExclusion;
