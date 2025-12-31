import {useState, useEffect} from "react";
import {createPortal} from "react-dom";
import {useTranslation} from "react-i18next";
import {X} from "lucide-react";
import {toast} from "react-toastify";
import {usePauseAccountMutation} from "../../../../../store/api/userApi";
import SelectDropdown from "../../../../Common/Dropdowns/SelectDropdown";
import "./AccountPauseModal.css";

// Constants for account pause types
export const ACCOUNT_PAUSE_TYPE = {
 BREAK_IN_PLAY: 1,
 SELF_EXCLUSION: 2,
 UNPAUSE_ACCOUNT: 3,
};

// Break In Play duration options
export const BREAK_IN_PLAY_DURATION = {
 TWENTY_FOUR_HOURS: 1,
 FORTY_EIGHT_HOURS: 2,
 SEVEN_DAYS: 3,
 THIRTY_DAYS: 4,
 TWO_MONTHS: 5,
 THREE_MONTHS: 6,
};

// Self Exclusion duration options
export const SELF_EXCLUSION_DURATION = {
 SIX_MONTHS: 1,
 ONE_YEAR: 2,
 TWO_YEARS: 3,
 THREE_YEARS: 4,
 FOUR_YEARS: 5,
 FIVE_YEARS: 6,
 TEN_YEARS: 7,
 INDEFINITELY: 8,
};

/**
 * AccountPauseModal - A reusable modal for Break In Play and Self Exclusion
 *
 * @param {Object} props
 * @param {boolean} props.isOpen - Whether the modal is open
 * @param {Function} props.onClose - Callback when modal is closed
 * @param {'breakInPlay' | 'selfExclusion'} props.type - Type of pause request
 */
const AccountPauseModal = ({isOpen = false, onClose, type = "breakInPlay"}) => {
 const {t} = useTranslation();
 const [selectedDuration, setSelectedDuration] = useState("");
 const [pauseAccount, {isLoading}] = usePauseAccountMutation();

 // Reset selection when modal opens/closes or type changes
 useEffect(() => {
  if (!isOpen) {
   setSelectedDuration("");
  }
 }, [isOpen, type]);

 // Get configuration based on type
 const getConfig = () => {
  if (type === "selfExclusion") {
   return {
    accountPauseType: ACCOUNT_PAUSE_TYPE.SELF_EXCLUSION,
    title: t("responsibleGambling.rayptoSmart.selfExclusion.modal.title"),
    description: t(
     "responsibleGambling.rayptoSmart.selfExclusion.modal.description"
    ),
    durationLabel: t(
     "responsibleGambling.rayptoSmart.selfExclusion.modal.durationLabel"
    ),
    placeholder: t(
     "responsibleGambling.rayptoSmart.selfExclusion.modal.selectDuration"
    ),
    successMessage: t(
     "responsibleGambling.rayptoSmart.selfExclusion.modal.success"
    ),
    errorMessage: t(
     "responsibleGambling.rayptoSmart.selfExclusion.modal.error"
    ),
    options: [
     {
      value: SELF_EXCLUSION_DURATION.SIX_MONTHS,
      label: t(
       "responsibleGambling.rayptoSmart.selfExclusion.modal.durations.6months"
      ),
     },
     {
      value: SELF_EXCLUSION_DURATION.ONE_YEAR,
      label: t(
       "responsibleGambling.rayptoSmart.selfExclusion.modal.durations.1year"
      ),
     },
     {
      value: SELF_EXCLUSION_DURATION.TWO_YEARS,
      label: t(
       "responsibleGambling.rayptoSmart.selfExclusion.modal.durations.2years"
      ),
     },
     {
      value: SELF_EXCLUSION_DURATION.THREE_YEARS,
      label: t(
       "responsibleGambling.rayptoSmart.selfExclusion.modal.durations.3years"
      ),
     },
     {
      value: SELF_EXCLUSION_DURATION.FOUR_YEARS,
      label: t(
       "responsibleGambling.rayptoSmart.selfExclusion.modal.durations.4years"
      ),
     },
     {
      value: SELF_EXCLUSION_DURATION.FIVE_YEARS,
      label: t(
       "responsibleGambling.rayptoSmart.selfExclusion.modal.durations.5years"
      ),
     },
     {
      value: SELF_EXCLUSION_DURATION.TEN_YEARS,
      label: t(
       "responsibleGambling.rayptoSmart.selfExclusion.modal.durations.10years"
      ),
     },
     {
      value: SELF_EXCLUSION_DURATION.INDEFINITELY,
      label: t(
       "responsibleGambling.rayptoSmart.selfExclusion.modal.durations.indefinitely"
      ),
     },
    ],
   };
  }

  // Default: Break In Play
  return {
   accountPauseType: ACCOUNT_PAUSE_TYPE.BREAK_IN_PLAY,
   title: t("responsibleGambling.rayptoSmart.breakInPlay.modal.title"),
   description: t(
    "responsibleGambling.rayptoSmart.breakInPlay.modal.description"
   ),
   durationLabel: t(
    "responsibleGambling.rayptoSmart.breakInPlay.modal.durationLabel"
   ),
   placeholder: t(
    "responsibleGambling.rayptoSmart.breakInPlay.modal.selectDuration"
   ),
   successMessage: t(
    "responsibleGambling.rayptoSmart.breakInPlay.modal.success"
   ),
   errorMessage: t("responsibleGambling.rayptoSmart.breakInPlay.modal.error"),
   options: [
    {
     value: BREAK_IN_PLAY_DURATION.TWENTY_FOUR_HOURS,
     label: t(
      "responsibleGambling.rayptoSmart.breakInPlay.modal.durations.24hours"
     ),
    },
    {
     value: BREAK_IN_PLAY_DURATION.FORTY_EIGHT_HOURS,
     label: t(
      "responsibleGambling.rayptoSmart.breakInPlay.modal.durations.48hours"
     ),
    },
    {
     value: BREAK_IN_PLAY_DURATION.SEVEN_DAYS,
     label: t(
      "responsibleGambling.rayptoSmart.breakInPlay.modal.durations.7days"
     ),
    },
    {
     value: BREAK_IN_PLAY_DURATION.THIRTY_DAYS,
     label: t(
      "responsibleGambling.rayptoSmart.breakInPlay.modal.durations.30days"
     ),
    },
    {
     value: BREAK_IN_PLAY_DURATION.TWO_MONTHS,
     label: t(
      "responsibleGambling.rayptoSmart.breakInPlay.modal.durations.2months"
     ),
    },
    {
     value: BREAK_IN_PLAY_DURATION.THREE_MONTHS,
     label: t(
      "responsibleGambling.rayptoSmart.breakInPlay.modal.durations.3months"
     ),
    },
   ],
  };
 };

 const config = getConfig();

 if (!isOpen) {
  return null;
 }

 const handleSubmit = async () => {
  if (!selectedDuration) {
   toast.error(config.placeholder);
   return;
  }

  try {
   const response = await pauseAccount({
    accountPauseType: config.accountPauseType,
    duration: selectedDuration,
   }).unwrap();

   if (response?.status) {
    toast.success(config.successMessage);
    onClose?.();
   }
  } catch (error) {
   toast.error(error?.data?.message || config.errorMessage);
  }
 };

 const handleCancel = () => {
  if (!isLoading) {
   setSelectedDuration("");
   onClose?.();
  }
 };

 return createPortal(
  <div className="account-pause-modal-overlay">
   <div className="account-pause-modal-content">
    <div className="account-pause-modal-header">
     <h2 className="account-pause-modal-title">{config.title}</h2>
     <button
      type="button"
      className="account-pause-modal-close-btn"
      onClick={handleCancel}
      disabled={isLoading}
      aria-label={t("common.close")}
     >
      <X size={18} />
     </button>
    </div>

    <p className="account-pause-modal-description">{config.description}</p>

    {/* Duration Dropdown */}
    <div className="account-pause-dropdown-wrapper">
     <SelectDropdown
      options={config.options}
      value={selectedDuration}
      onChange={setSelectedDuration}
      placeholder={config.placeholder}
      label={config.durationLabel}
      disabled={isLoading}
     />
    </div>

    <div className="account-pause-modal-buttons">
     <button
      type="button"
      className="account-pause-modal-cancel-btn"
      onClick={handleCancel}
      disabled={isLoading}
     >
      {t("common.cancel")}
     </button>
     <button
      type="button"
      className="account-pause-modal-confirm-btn"
      onClick={handleSubmit}
      disabled={isLoading || !selectedDuration}
     >
      {isLoading && <div className="account-pause-modal-spinner" />}
      {t("common.submit")}
     </button>
    </div>
   </div>
  </div>,
  document.body
 );
};

export default AccountPauseModal;
