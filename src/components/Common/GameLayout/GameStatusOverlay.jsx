import React from "react";
import { AlertTriangle, Wrench, Loader2 } from "lucide-react";
import { GAME_STRINGS } from "../../../constants/constants";
import "./GameStatusOverlay.css";

const { GAME_STATUS } = GAME_STRINGS;

/**
 * GameStatusOverlay - Displays overlay for loading, maintenance, or disabled game states
 *
 * @param {boolean} isLoading - Whether the game config is being loaded
 * @param {boolean} isMaintenance - Whether the game is under maintenance
 * @param {boolean} isDisabled - Whether the game is disabled
 */
const GameStatusOverlay = ({ isLoading, isMaintenance, isDisabled }) => {
    // Determine what to show
    if (isLoading) {
        return (
            <div className="game-status-overlay">
                <div className="game-status-overlay__icon game-status-overlay__icon--loading">
                    <Loader2 className="game-status-overlay__spinner" />
                </div>
                <h2 className="game-status-overlay__title">{GAME_STATUS.LOADING_TITLE}</h2>
                <p className="game-status-overlay__message">{GAME_STATUS.LOADING_MESSAGE}</p>
            </div>
        );
    }

    if (isMaintenance) {
        return (
            <div className="game-status-overlay">
                <div className="game-status-overlay__icon game-status-overlay__icon--maintenance">
                    <Wrench />
                </div>
                <h2 className="game-status-overlay__title">{GAME_STATUS.MAINTENANCE_TITLE}</h2>
                <p className="game-status-overlay__message">{GAME_STATUS.MAINTENANCE_MESSAGE}</p>
            </div>
        );
    }

    if (isDisabled) {
        return (
            <div className="game-status-overlay">
                <div className="game-status-overlay__icon game-status-overlay__icon--disabled">
                    <AlertTriangle />
                </div>
                <h2 className="game-status-overlay__title">{GAME_STATUS.UNAVAILABLE_TITLE}</h2>
                <p className="game-status-overlay__message">{GAME_STATUS.UNAVAILABLE_MESSAGE}</p>
            </div>
        );
    }

    return null;
};

export default GameStatusOverlay;
