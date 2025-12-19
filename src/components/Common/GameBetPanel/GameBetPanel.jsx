import React from "react";
import styled from "styled-components";

const StyledGameBetPanel = styled.div`
  
  .tab-switcher {
    display: flex;
    // background: rgba(15, 17, 26, 0.6);
    border-radius: 8px;
    padding: 9px;
    gap: 4px;
    backdrop-filter:blur(8px);

    button {
      flex: 1;
      padding: 10px 16px;
      border: none;
      border-radius: var(--r-sm);
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
      background: transparent;
      color: #97B588;

      &.active {
        // background: #7AC753;
        // color: #0F111A;
      }

      &:hover:not(.active) {
        background: rgba(122, 199, 83, 0.1);
      }
    }
  }

  .panel-content {
    // display: flex;
    // flex-direction: column;
    // gap: 16px;
  }

  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

/**
 * Common GameBetPanel component with Manual/Auto tabs
 * @param {string} activeTab - Current active tab ("manual" or "auto")
 * @param {function} onTabChange - Callback when tab is changed
 * @param {ReactNode} manualContent - Content to render in Manual tab
 * @param {ReactNode} autoContent - Content to render in Auto tab
 * @param {boolean} disabled - Disable tab switching
 */
const GameBetPanel = ({
    activeTab = "manual",
    onTabChange,
    manualContent,
    autoContent,
    disabled = false,
    showManual = true,
    showAuto = true,
}) => {
    return (
        <StyledGameBetPanel className="game-settings-in flex flex-col gap-3">
            <div className="tab-switcher">
                {showManual && (
                <button
                    className={activeTab === "manual" ? "active" : ""}
                    onClick={() => !disabled && onTabChange("manual")}
                    disabled={disabled}
                >
                    Manual
                </button>
                )}
                {showAuto && (
                <button
                    className={activeTab === "auto" ? "active" : ""}
                    onClick={() => !disabled && onTabChange("auto")}
                    disabled={disabled}
                >
                    Auto
                </button>
                )}
            </div>

            <div className="panel-content mt-0">
                {activeTab === "manual" ? manualContent : autoContent}
            </div>
        </StyledGameBetPanel>
    );
};

export default GameBetPanel;
