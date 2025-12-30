import React from "react";
import {useTranslation} from "react-i18next";
import {AlertTriangle, Wrench, Loader2} from "lucide-react";
import "./GameStatusOverlay.css";

/**
 * GameStatusOverlay - Displays overlay for loading, maintenance, or disabled game states
 *
 * @param {boolean} isLoading - Whether the game config is being loaded
 * @param {boolean} isMaintenance - Whether the game is under maintenance
 * @param {boolean} isDisabled - Whether the game is disabled
 * @param {boolean} isAccountPaused - Whether the user's account is paused
 * @param {string} accountPausedUntil - ISO date string until when the account is paused
 */
const GameStatusOverlay = ({
 isLoading,
 isMaintenance,
 isDisabled,
 isAccountPaused,
 accountPausedUntil,
}) => {
 const {t} = useTranslation();

 // Format date helper
 const formatDate = (dateString) => {
  if (!dateString) return "-";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
   year: "numeric",
   month: "short",
   day: "numeric",
   hour: "2-digit",
   minute: "2-digit",
  });
 };

 // Determine what to show
 if (isAccountPaused) {
  return (
   <div className="game-status-overlay">
    <div className="game-status-overlay__icon game-status-overlay__icon--disabled">
     <AlertTriangle />
    </div>
    <h2 className="game-status-overlay__title">
     {t("gameStatus.accountPausedTitle")}
    </h2>
    <p className="game-status-overlay__message">
     {t("gameStatus.accountPausedMessage", {
      date: formatDate(accountPausedUntil),
     })}
    </p>
   </div>
  );
 }

 if (isLoading) {
  return (
   <div className="game-status-overlay">
    <div className="game-status-overlay__icon game-status-overlay__icon--loading">
     <Loader2 className="game-status-overlay__spinner" />
    </div>
    <h2 className="game-status-overlay__title">
     {t("gameStatus.loadingTitle")}
    </h2>
    <p className="game-status-overlay__message">
     {t("gameStatus.loadingMessage")}
    </p>
   </div>
  );
 }

 if (isMaintenance) {
  return (
   <div className="game-status-overlay">
    <div className="game-status-overlay__icon game-status-overlay__icon--maintenance">
     <Wrench />
    </div>
    <h2 className="game-status-overlay__title">
     {t("gameStatus.maintenanceTitle")}
    </h2>
    <p className="game-status-overlay__message">
     {t("gameStatus.maintenanceMessage")}
    </p>
   </div>
  );
 }

 if (isDisabled) {
  return (
   <div className="game-status-overlay">
    <div className="game-status-overlay__icon game-status-overlay__icon--disabled">
     <AlertTriangle />
    </div>
    <h2 className="game-status-overlay__title">
     {t("gameStatus.unavailableTitle")}
    </h2>
    <p className="game-status-overlay__message">
     {t("gameStatus.unavailableMessage")}
    </p>
   </div>
  );
 }

 return null;
};

export default GameStatusOverlay;
