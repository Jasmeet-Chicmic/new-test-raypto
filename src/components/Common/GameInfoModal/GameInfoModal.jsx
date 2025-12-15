import React, { useState } from "react";
import Modal from "../../Modals/Modal";
import { StyledGameInfoModal } from "./styles";
import IMAGES from "../../../assets/images";
import { CURRENCY_CONFIG, GAME_INFO, GAME_TYPES } from "../../../constants/constants";

// Tab identifiers
const TABS = {
    RULES: "rules",
    LIMITS: "limits",
};

/**
 * GameInfoModal - Reusable modal component for displaying game rules and max betting limits
 * @param {boolean} isOpen - Whether the modal is open
 * @param {function} onClose - Callback to close the modal
 * @param {number} gameType - Game type from GAME_TYPES (1=MINES, 2=KENO, 3=DICE, etc.)
 */
const GameInfoModal = ({ isOpen, onClose, gameType }) => {
    const [activeTab, setActiveTab] = useState(TABS.RULES);

    // Get game info from constants using numeric gameType
    const gameInfo = GAME_INFO[gameType] || GAME_INFO[GAME_TYPES.MINES];

    // Render Rules tab content
    const renderRulesContent = () => (
        <ol className="rules-list">
            {gameInfo.rules.map((rule, index) => (
                <li key={index}>
                    <span className="rule-number">{index + 1}.</span>
                    <span>{rule}</span>
                </li>
            ))}
        </ol>
    );

    // Render Max Betting Limits tab content
    const renderLimitsContent = () => (
        <>
            <div className="limits-header">
                <span>Max Bet</span>
                <span>Max Profit</span>
            </div>
            <div className="limits-list">
                {CURRENCY_CONFIG.map((currency) => {
                    const limits = gameInfo.bettingLimits[currency.code];
                    if (!limits) return null;

                    return (
                        <div className="limit-row" key={currency.code}>
                            <div className="limit-value">
                                <span>{limits.maxBet.toFixed(8).replace(/\.?0+$/, "")}</span>
                                <img loading="lazy"
                                    src={IMAGES[currency.iconKey]}
                                    alt={currency.code}
                                    className="currency-icon"
                                />
                            </div>
                            <div className="limit-value">
                                <span>{limits.maxProfit.toFixed(8).replace(/\.?0+$/, "")}</span>
                                <img loading="lazy"
                                    src={IMAGES[currency.iconKey]}
                                    alt={currency.code}
                                    className="currency-icon"
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </>
    );

    return (
        <Modal isOpen={isOpen} onClose={onClose} maxWidth={520}>
            <StyledGameInfoModal>
                {/* Header */}
                <div className="game-info-modal-header">
                    <div className="header-title">
                        <svg
                            className="title-icon"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <rect x="3" y="3" width="18" height="18" rx="2" />
                            <path d="M9 9h6M9 13h6M9 17h4" />
                        </svg>
                        <span>Game Info</span>
                    </div>
                    <div className="close-btn" onClick={onClose}>
                        <img loading="lazy" src={IMAGES.CloseIcon} width={16} height={16} alt="close" />
                    </div>
                </div>

                {/* Content */}
                <div className="game-info-modal-content">
                    {/* Tabs Header */}
                    <div className="tabs-header">
                        <button
                            className={`tab-button ${activeTab === TABS.RULES ? "active" : ""}`}
                            onClick={() => setActiveTab(TABS.RULES)}
                        >
                            Rules
                        </button>
                        <button
                            className={`tab-button ${activeTab === TABS.LIMITS ? "active" : ""}`}
                            onClick={() => setActiveTab(TABS.LIMITS)}
                        >
                            Max Betting Limits
                        </button>
                    </div>

                    {/* Tab Content */}
                    <div className="tab-content">
                        {activeTab === TABS.RULES
                            ? renderRulesContent()
                            : renderLimitsContent()}
                    </div>
                </div>
            </StyledGameInfoModal>
        </Modal>
    );
};

export default GameInfoModal;
