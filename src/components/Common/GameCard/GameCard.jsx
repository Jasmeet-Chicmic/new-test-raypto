/**
 * GameCard Component
 * 
 * A reusable game card component that matches HoverableImgMainHome styling.
 * Displays:
 * - Game cover image
 * - Playing count (optional)
 * - Disabled/Maintenance state overlays
 */

import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Wrench, AlertTriangle } from "lucide-react";
import { StyledHoverableImgMainHome, StyledPlayingCount } from "../HoverableImage/styles";

const GameCard = ({
    coverImage,
    name,
    route = "",
    playingCount = 0,
    disabled = false,
    isMaintenance = false,
    showPlayingCount = true,
}) => {
    const { t } = useTranslation();

    const isClickable = route && route.trim() !== "" && !disabled && !isMaintenance;

    const content = (
        <>
            <div className="game-slider">
                <StyledHoverableImgMainHome>
                    <div className={`game ${disabled || isMaintenance ? "grey-out" : ""}`}>
                        <img
                            loading="lazy"
                            src={coverImage}
                            alt={name}
                            height={186}
                            width={140}
                            className="image-card"
                        />

                        {isMaintenance && (
                            <div className="maintenance-overlay">
                                <div style={{
                                    width: '48px',
                                    height: '48px',
                                    marginBottom: '8px',
                                    padding: '12px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    background: 'rgba(255, 193, 7, 0.15)',
                                    color: '#ffc107',
                                }}>
                                    <Wrench size={24} />
                                </div>
                                <span className="maintenance-text">{t("gameCard.underMaintenance")}</span>
                            </div>
                        )}

                        {disabled && !isMaintenance && (
                            <div className="maintenance-overlay">
                                <div style={{
                                    width: '48px',
                                    height: '48px',
                                    marginBottom: '8px',
                                    padding: '12px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    background: 'rgba(239, 68, 68, 0.15)',
                                    color: '#ef4444',
                                }}>
                                    <AlertTriangle size={24} />
                                </div>
                                <span className="maintenance-text">{t("gameCard.gameUnavailable")}</span>
                            </div>
                        )}

                        {(disabled || isMaintenance) && <div className="disabled-overlay"></div>}
                    </div>
                </StyledHoverableImgMainHome>

                {showPlayingCount && (
                    <StyledPlayingCount>
                        <span className="status-indicator"></span>
                        <span className="count-number">{playingCount}</span>
                        <span className="playing-text">{t("home.playing")}</span>
                    </StyledPlayingCount>
                )}
            </div>
        </>
    );

    if (isClickable) {
        return (
            <Link to={route} style={{ textDecoration: "none", display: "block" }}>
                {content}
            </Link>
        );
    }

    return <div style={{ cursor: "not-allowed" }}>{content}</div>;
};

export default React.memo(GameCard);
