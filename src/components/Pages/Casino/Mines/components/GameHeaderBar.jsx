import React from "react";
import styled from "styled-components";
import IMAGES from "../../../../../assets/images";

const StyledGameHeaderBar = styled.div`
  width: 100%;
  background: linear-gradient(90deg, rgba(15, 17, 26, 0.95) 0%, rgba(20, 25, 35, 0.95) 100%);
  border-bottom: 1px solid rgba(122, 199, 83, 0.2);
  padding: 12px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  backdrop-filter: blur(10px);

  .logo-section {
    display: flex;
    align-items: center;
    gap: 8px;

    .logo-icon {
      width: 32px;
      height: 32px;
      color: #7AC753;
    }

    .logo-text {
      font-size: 18px;
      font-weight: 700;
      color: #7AC753;
      letter-spacing: 1px;
      text-transform: uppercase;
    }
  }

  .actions-section {
    display: flex;
    align-items: center;
    gap: 12px;

    .action-button {
      width: 36px;
      height: 36px;
      background: rgba(122, 199, 83, 0.1);
      border: 1px solid rgba(122, 199, 83, 0.3);
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s ease;
      color: #7AC753;

      &:hover {
        background: rgba(122, 199, 83, 0.2);
        border-color: rgba(122, 199, 83, 0.5);
        transform: translateY(-1px);
      }

      &:active {
        transform: translateY(0);
      }

      img, svg {
        width: 20px;
        height: 20px;
        filter: brightness(0) saturate(100%) invert(76%) sepia(27%) saturate(737%) hue-rotate(42deg) brightness(94%) contrast(89%);
      }
    }
  }

  @media (max-width: 768px) {
    padding: 10px 16px;

    .logo-text {
      font-size: 16px;
    }

    .action-button {
      width: 32px;
      height: 32px;

      img, svg {
        width: 18px;
        height: 18px;
      }
    }
  }
`;

const GameHeaderBar = ({ onInfoClick, onFullscreenClick, onStatsClick, onSettingsClick }) => {
    return (
        <StyledGameHeaderBar>
            <div className="logo-section">
                <div className="logo-icon">
                    {/* Using game icon as placeholder - replace with actual Raypto logo */}
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2L2 7L12 12L22 7L12 2Z" />
                        <path d="M2 17L12 22L22 17V12L12 17L2 12V17Z" opacity="0.7" />
                    </svg>
                </div>
                <span className="logo-text">RAYPTO</span>
            </div>

            <div className="actions-section">
                <button
                    className="action-button"
                    onClick={onInfoClick}
                    title="Game Info"
                    aria-label="Game Info"
                >
                    {/* Info Icon */}
                    <img src={IMAGES.exclamationIcon} alt="info" />
                </button>

                <button
                    className="action-button"
                    onClick={onFullscreenClick}
                    title="Fullscreen"
                    aria-label="Toggle Fullscreen"
                >
                    {/* Fullscreen Icon */}
                   <img src={IMAGES.Fullscreen} alt="fullscreen" />
                </button>

                <button
                    className="action-button"
                    onClick={onStatsClick}
                    title="Statistics"
                    aria-label="View Statistics"
                >
                    {/* Stats/Chart Icon */}
                    <img src={IMAGES.Stat} alt="stats" />
                </button>

                <button
                    className="action-button"
                    onClick={onSettingsClick}
                    title="Settings"
                    aria-label="Settings"
                >
                    {/* Settings Icon */}
                    <img src={IMAGES.Settings} alt="settings" />
                </button>
            </div>
        </StyledGameHeaderBar>
    );
};

export default GameHeaderBar;
