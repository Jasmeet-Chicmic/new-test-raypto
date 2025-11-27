import React from "react";
import styled from "styled-components";

const StyledGameBetPanel = styled.div`
  background: linear-gradient(135deg, rgba(32, 46, 52, 0.95) 0%, rgba(25, 36, 41, 0.95) 100%);
  border: 1px solid rgba(122, 199, 83, 0.2);
  border-radius: 12px;
  padding: 20px;
  width: 100%;
  max-width: 280px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  .tab-switcher {
    display: flex;
    background: rgba(15, 17, 26, 0.6);
    border-radius: 8px;
    padding: 4px;
    gap: 4px;

    button {
      flex: 1;
      padding: 10px 16px;
      border: none;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
      background: transparent;
      color: #97B588;

      &.active {
        background: #7AC753;
        color: #0F111A;
      }

      &:hover:not(.active) {
        background: rgba(122, 199, 83, 0.1);
      }
    }
  }

  .panel-content {
    display: flex;
    flex-direction: column;
    gap: 16px;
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
}) => {
    return (
        <StyledGameBetPanel>
            <div className="tab-switcher">
                <button
                    className={activeTab === "manual" ? "active" : ""}
                    onClick={() => !disabled && onTabChange("manual")}
                    disabled={disabled}
                >
                    Manual
                </button>
                <button
                    className={activeTab === "auto" ? "active" : ""}
                    onClick={() => !disabled && onTabChange("auto")}
                    disabled={disabled}
                >
                    Auto
                </button>
            </div>

            <div className="panel-content">
                {activeTab === "manual" ? manualContent : autoContent}
            </div>
        </StyledGameBetPanel>
    );
};

export default GameBetPanel;
