import React from "react";
import {useTranslation} from "react-i18next";
import "./BackupCodesDisplay.css";

const BackupCodesDisplay = ({
 backupCodes,
 onCopy,
 onDone,
 showStepIndicator = false,
 title,
 description,
 doneButtonText,
}) => {
 const {t} = useTranslation();

 return (
  <div className="backup-codes-display">
   {showStepIndicator && (
    <div className="two-fa-step-indicator">
     <div className="two-fa-step-dot active" />
     <div className="two-fa-step-dot active" />
     <div className="two-fa-step-dot active" />
    </div>
   )}

   <span className="two-fa-success-icon">🎉</span>
   <h3 className="two-fa-title center">
    {title || t("account.settings.2fa.setup.step3Title")}
   </h3>
   <p className="two-fa-description center">
    {description || t("account.settings.2fa.setup.step3Description")}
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

   <button className="two-fa-btn two-fa-btn-primary" onClick={onCopy}>
    📋 {t("account.settings.2fa.setup.copyBackupCodes")}
   </button>

   <button className="two-fa-btn two-fa-btn-secondary" onClick={onDone}>
    {doneButtonText || t("account.settings.2fa.setup.done")}
   </button>
  </div>
 );
};

export default BackupCodesDisplay;
