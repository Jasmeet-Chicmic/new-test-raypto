import React, { useState, useEffect } from "react";
import Modal from "../../Modals/Modal";
import { StyledGameInfoModal } from "./styles";
import IMAGES from "../../../assets/images";
import { CURRENCY_CONFIG, GAME_INFO, GAME_TYPES, CURRENCY_INFO, CURRENCY, GAMES_NAMES } from "../../../constants/constants";
import { useGetGameConfigForUserQuery } from "../../../store/api/gamesApi";
import { useTranslation } from "react-i18next";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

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
    const { t } = useTranslation();
    const [activeTab, setActiveTab] = useState(TABS.RULES);

    // Fetch game config from API
    const { data: gameConfigResponse, isLoading, isError } = useGetGameConfigForUserQuery(
        { gameType },
        { skip: !isOpen } // Only fetch when modal is open
    );

    // Get game info from constants using numeric gameType
    const gameInfo = GAME_INFO[gameType] || GAME_INFO[GAME_TYPES.MINES];

    // Get game name for translation path
    const getGameKey = (type) => {
        switch (type) {
            case GAME_TYPES.MINES: return "mines";
            case GAME_TYPES.KENO: return "keno";
            case GAME_TYPES.DICE: return "dice";
            case GAME_TYPES.LIMBO: return "limbo";
            case GAME_TYPES.DRAGON_TOWER: return "tower";
            case GAME_TYPES.FLIP: return "coinflip";
            default: return "mines";
        }
    };

    const gameKey = getGameKey(gameType);
    const rules = t(`games.${gameKey}.rules`, { returnObjects: true }) || gameInfo.rules;

    // Parse betting limits from API response
    const getBettingLimits = () => {
        if (!gameConfigResponse?.data?.amountLimit) {
            return null;
        }

        const limits = {};
        gameConfigResponse.data.amountLimit.forEach((limit) => {
            const currencyInfo = CURRENCY_INFO[limit.currency];
            if (currencyInfo) {
                limits[currencyInfo.code] = {
                    maxBet: limit.maxBetAmount,
                    maxProfit: limit.maxProfit,
                };
            }
        });
        return limits;
    };

    const bettingLimits = getBettingLimits();

    // Render Rules tab content
    const renderRulesContent = () => (
        <ol className="rules-list">
            {Array.isArray(rules) && rules.map((rule, index) => (
                <li key={index}>
                    <span className="rule-number">{index + 1}.</span>
                    <span>{rule}</span>
                </li>
            ))}
        </ol>
    );

    // Render loading skeleton for limits
    const renderLimitsSkeleton = () => (
        <>
            <div className="limits-header">
                <span>{t("games.info.maxBet")}</span>
                <span>{t("games.info.maxProfit")}</span>
            </div>
            <div className="limits-list">
                {CURRENCY_CONFIG.map((currency) => (
                    <div className="limit-row" key={currency.code}>
                        <div className="limit-value">
                            <Skeleton width={100} height={20} />
                            <img loading="lazy"
                                src={IMAGES[currency.iconKey]}
                                alt={currency.code}
                                className="currency-icon"
                            />
                        </div>
                        <div className="limit-value">
                            <Skeleton width={100} height={20} />
                            <img loading="lazy"
                                src={IMAGES[currency.iconKey]}
                                alt={currency.code}
                                className="currency-icon"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </>
    );

    // Render Max Betting Limits tab content
    const renderLimitsContent = () => {
        if (isLoading) {
            return renderLimitsSkeleton();
        }

        if (isError || !bettingLimits) {
            return (
                <div className="limits-error">
                    <p>{t("games.info.failedToLoad")}</p>
                </div>
            );
        }

        return (
            <>
                <div className="limits-header">
                    <span>{t("games.info.maxBet")}</span>
                    <span>{t("games.info.maxProfit")}</span>
                </div>
                <div className="limits-list">
                    {CURRENCY_CONFIG.map((currency) => {
                        const limits = bettingLimits[currency.code];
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
    };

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
                        <span>{t("games.info.title")}</span>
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
                            {t("games.info.tabs.rules")}
                        </button>
                        <button
                            className={`tab-button ${activeTab === TABS.LIMITS ? "active" : ""}`}
                            onClick={() => setActiveTab(TABS.LIMITS)}
                        >
                            {t("games.info.tabs.limits")}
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

