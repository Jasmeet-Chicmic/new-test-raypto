import React, { useState, useRef, useEffect } from "react";
import styled from "styled-components";
import IMAGES from "../../../../../assets/images";
import TabbedModal from "../../../../Modals/TabbedModal";
import { Tooltip } from "react-tooltip";
import { useAppDispatch, useAppSelector } from "../../../../../store/hooks";
import { toggleMaxBet, toggleAnimations, selectGameSettings, setVolume } from "../../../../../store/slices/gameSettingsSlice";

const StyledGameHeaderBar = styled.div`
  // width: 100%;
  // background: linear-gradient(90deg, rgba(15, 17, 26, 0.95) 0%, rgba(20, 25, 35, 0.95) 100%);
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

  .fairness {
    cursor: pointer;
    transition: all 0.2s ease;
    border-radius: 6px;
    color: #7AC753;

    &:hover {
      background: rgba(122, 199, 83, 0.1);
    }

    img {
      width: 20px;
      height: 20px;
      filter: brightness(0) saturate(100%) invert(76%) sepia(27%) saturate(737%) hue-rotate(42deg) brightness(94%) contrast(89%);
    }
  }

  .actions-section {
    display: flex;
    align-items: center;
    gap: 12px;
    position: relative;

    .action-button {
      width: 36px;
      height: 36px;
      // background: rgba(122, 199, 83, 0.1);
      // border: 1px solid rgba(122, 199, 83, 0.3);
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

      &.active {
        background: rgba(122, 199, 83, 0.2);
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

const SettingsDropdown = styled.div`
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  border-radius: 8px;
  padding: 8px 0;
  min-width: 180px;
  z-index: 1000;
  animation: slideDown 0.2s ease;
  // background: #1a1d29;
  // border: 1px solid rgba(122, 199, 83, 0.2);
  // box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);

// background: linear-gradient(270.03deg, rgba(17, 95, 0, 0.15) -154.88%, rgba(129, 129, 129, 0.15) -10.36%, rgba(64, 150, 45, 0.15) 155.58%);
// border: 1px solid #355421;
// box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.25);
// backdrop-filter: blur(35px);
// border-radius: 10px;

background: linear-gradient(270.86deg, rgba(32, 19, 82, 0.65) -34.88%, rgba(47, 82, 43, 0.65) 11.84%, rgba(32, 36, 31, 0.65) 116.59%, rgba(75, 15, 117, 0.65) 158.08%);
border-radius: 8px;
border: 1px solid #355421;
border-top: none;


  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  &::before {
    content: '';
    position: absolute;
    bottom: 100%;
    right: 10px;
    width: 0;
    height: 0;
    border-left: 8px solid transparent;
    border-right: 8px solid transparent;
    border-bottom: 8px solid rgb(47 82 43);
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 100%;
    right: 11px;
    width: 0;
    height: 0;
    border-left: 7px solid transparent;
    border-right: 7px solid transparent;
    border-bottom: 7px solid rgb(47 82 43);
  }

  .settings-option {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    cursor: pointer;
    transition: all 0.2s ease;
    color: #e0e0e0;
    font-size: 14px;
    font-weight: 500;

    &:hover {
      background: rgba(122, 199, 83, 0.1);
      color: #7AC753;
    }

    .option-icon {
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #7AC753;
      font-size: 16px;

      svg {
        width: 18px;
        height: 18px;
      }
    }

    .option-label {
      flex: 1;
    }
  }
`;

const GameHeaderBar = ({
  onInfoClick,
  onFullscreenClick,
  onStatsClick,
  onSettingsClick,
  fairnessContent,
  // Settings dropdown callbacks
  onInstantBetClick,
  onAnimationsClick,
  onMaxBetClick,
  onGameInfoClick,
  onHotkeysClick,
  gameType, // Game type ID from GAME_TYPES constant
}) => {
  const dispatch = useAppDispatch();
  // Get settings for this specific game type
  const gameSettings = useAppSelector((state) => selectGameSettings(state, gameType));
  const { isMaxBetEnabled, isAnimationsEnabled } = gameSettings;
  // Get global volume setting
  const volume = useAppSelector((state) => state.gameSettings.volume);
  const [isFairnessModalOpen, setIsFairnessModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const settingsRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (settingsRef.current && !settingsRef.current.contains(event.target)) {
        setIsSettingsOpen(false);
      }
    };

    if (isSettingsOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSettingsOpen]);

  const handleSettingsClick = () => {
    setIsSettingsOpen(!isSettingsOpen);
    if (onSettingsClick) {
      onSettingsClick();
    }
  };

  const handleOptionClick = (callback, optionName) => {
    if (optionName === 'Max Bet') {
      // Toggle max bet in Redux for this game type
      dispatch(toggleMaxBet(gameType));
    } else if (optionName === 'Animations') {
      // Toggle animations in Redux for this game type
      dispatch(toggleAnimations(gameType));
    } else if (callback) {
      callback();
    }
    setIsSettingsOpen(false);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    dispatch(setVolume(newVolume));
  };

  return (
    <>
      <StyledGameHeaderBar className="game-headerbar mt-0">
        {/* <div className="logo-section">
                <img src={IMAGES.fullLogo} alt="logo"/>
            </div> */}
        <div
          className="fairness flex gap-2 py-2 px-3"
          onClick={() => setIsFairnessModalOpen(true)}
        >
          <img src={IMAGES.MyBets} alt="logo" />
          Fairness
        </div>

        {/* Fairness Modal */}
        <TabbedModal
          isOpen={isFairnessModalOpen}
          onClose={() => setIsFairnessModalOpen(false)}
          tabs={fairnessContent || []}
          className="fairness-modal"
        />

        <div className="actions-section" ref={settingsRef}>
          {/* <button
                    className="action-button"
                    onClick={onInfoClick}
                    title="Game Info"
                    aria-label="Game Info"
                >
                    <img src={IMAGES.exclamationIcon} alt="info" />
                </button> */}

          <button
            className="action-button"
            onClick={onFullscreenClick}
            aria-label="Toggle Fullscreen"
            data-tooltip-id="game-header-tooltip"
            data-tooltip-content="Fullscreen"
          >
            {/* Fullscreen Icon */}
            <img src={IMAGES.Fullscreen} alt="fullscreen" />
          </button>

          {/* <button
                    className="action-button"
                    onClick={onStatsClick}
                    title="Statistics"
                    aria-label="View Statistics"
                > */}
          {/* Stats/Chart Icon */}
          {/* <img src={IMAGES.Stat} alt="stats" /> */}
          {/* </button> */}

          <button
            className={`action-button ${isSettingsOpen ? 'active' : ''}`}
            onClick={handleSettingsClick}
            aria-label="Settings"
            data-tooltip-id="game-header-tooltip"
            data-tooltip-content="Settings"
          >
            {/* Settings Icon */}
            <img src={IMAGES.Settings} alt="settings" />
          </button>

          {/* Settings Dropdown */}
          {isSettingsOpen && (
            <SettingsDropdown>
              <div
                className="settings-option"
                onClick={() => handleOptionClick(onInstantBetClick, 'Instant Bet')}
              >
                <div className="option-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                </div>
                <span className="option-label">Instant Bet</span>
              </div>

              <div
                className={`settings-option ${isAnimationsEnabled ? 'active' : ''}`}
                onClick={() => handleOptionClick(onAnimationsClick, 'Animations')}
              >
                <div className="option-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83" />
                  </svg>
                </div>
                <span className="option-label">Animations</span>
                {isAnimationsEnabled && (
                  <div className="option-indicator">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                  </div>
                )}
              </div>

              <div
                className={`settings-option ${isMaxBetEnabled ? 'active' : ''}`}
                onClick={() => handleOptionClick(onMaxBetClick, 'Max Bet')}
              >
                <div className="option-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </div>
                <span className="option-label">Max Bet</span>
                {isMaxBetEnabled && (
                  <div className="option-indicator">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                  </div>
                )}
              </div>

              <div
                className="settings-option"
                onClick={() => handleOptionClick(onGameInfoClick, 'Game Info')}
              >
                <div className="option-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M9 9h6M9 13h6M9 17h4" />
                  </svg>
                </div>
                <span className="option-label">Game Info</span>
              </div>

              {/* Volume Slider */}
              <div className="volume-control" style={{ padding: '16px', borderTop: '1px solid rgba(122, 199, 83, 0.2)' }}>
                <div className="volume-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" style={{ color: '#7AC753' }}>
                      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                    </svg>
                    <span style={{ color: '#97B588', fontSize: '14px', fontWeight: 600 }}>Volume</span>
                  </div>
                  <span style={{ color: '#7AC753', fontSize: '14px', fontWeight: 700 }}>{Math.round(volume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={handleVolumeChange}
                  style={{
                    width: '100%',
                    height: '6px',
                    borderRadius: '3px',
                    background: `linear-gradient(to right, #7AC753 0%, #7AC753 ${volume * 100}%, rgba(122, 199, 83, 0.2) ${volume * 100}%, rgba(122, 199, 83, 0.2) 100%)`,
                    outline: 'none',
                    cursor: 'pointer',
                    WebkitAppearance: 'none',
                  }}
                  onMouseDown={(e) => e.stopPropagation()}
                />
              </div>

            </SettingsDropdown>
          )}
        </div>
      </StyledGameHeaderBar>
      <Tooltip id="game-header-tooltip" place="top" />
    </>
  );
};

export default GameHeaderBar;
