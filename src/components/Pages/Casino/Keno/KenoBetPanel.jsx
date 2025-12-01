import React from "react";
import styled from "styled-components";
import GameBetPanel from "../../../Common/GameBetPanel/GameBetPanel";
import AmountInput from "../../../Common/Inputs/AmountInput";
import PrimaryButton from "../../../Common/Buttons/PrimaryButton";
import SecondaryButton from "../../../Common/Buttons/SecondaryButton";

const StyledBetContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  .bet-section {
    display: flex;
    flex-direction: column;
    gap: 8px;

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 13px;
      color: #97B588;

      .amount {
        color: #7AC753;
        font-weight: 600;
      }
    }

    .bet-input-group {
      display: flex;
      align-items: center;
      gap: 8px;
      background: rgba(15, 17, 26, 0.8);
      border: 1px solid rgba(122, 199, 83, 0.3);
      border-radius: 8px;
      padding: 10px 12px;

      .coin-icon {
        width: 20px;
        height: 20px;
        color: #F7931A;
        flex-shrink: 0;
      }

      input {
        flex: 1;
        background: transparent;
        border: none;
        outline: none;
        color: #ffffff;
        font-size: 14px;
        font-weight: 600;
        min-width: 0;

        &::placeholder {
          color: #556270;
        }
      }
    }

    .quick-buttons {
      display: flex;
      gap: 8px;

      button {
        flex: 1;
        padding: 8px;
        background: rgba(15, 17, 26, 0.8);
        border: 1px solid rgba(122, 199, 83, 0.3);
        border-radius: 6px;
        color: #97B588;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;

        &:hover {
          background: rgba(122, 199, 83, 0.15);
          border-color: rgba(122, 199, 83, 0.5);
        }

        &:active {
          transform: scale(0.95);
        }
      }
    }
  }

  .difficulty-section {
    display: flex;
    flex-direction: column;
    gap: 8px;

    .section-label {
      font-size: 13px;
      color: #97B588;
    }

    select {
      // background: rgba(15, 17, 26, 0.8);
      // border: 1px solid rgba(122, 199, 83, 0.3);
      // border-radius: 8px;
      // padding: 10px 12px;
      // color: #ffffff;
      // font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      outline: none;

      &:hover {
        border-color: rgba(122, 199, 83, 0.5);
      }
    }
  }

  .action-button {
    width: 100%;
    padding: 12px;
    background: rgba(15, 17, 26, 0.8);
    border: 1px solid rgba(122, 199, 83, 0.3);
    border-radius: 8px;
    color: #97B588;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    text-transform: uppercase;

    &:hover:not(:disabled) {
      background: rgba(122, 199, 83, 0.15);
      border-color: rgba(122, 199, 83, 0.5);
    }

    &:active:not(:disabled) {
      transform: scale(0.98);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  .bet-button {
    width: 100%;
    padding: 14px;
    background: linear-gradient(180deg, #3b9b00 3.17%, #9ef837 100%);
    border: none;
    border-radius: 8px;
    color: #0F111A;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;
    text-transform: uppercase;
    box-shadow: 0px 4px 12px rgba(122, 199, 83, 0.3);

    &:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0px 6px 16px rgba(122, 199, 83, 0.4);
    }

    &:active:not(:disabled) {
      transform: translateY(0);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  .max-win {
    text-align: center;
    font-size: 12px;
    color: #97B588;

    .amount {
      color: #7AC753;
      font-weight: 600;
    }
  }
`;

const CoinIcon = () => (
  <svg className="coin-icon" viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="10" opacity="0.3" />
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
  </svg>
);

const KenoBetPanel = ({
  activeTab = "manual",
  onTabChange,
  betAmount = 0,
  onBetAmountChange,
  difficulty = "medium",
  onDifficultyChange,
  onRandomPick,
  onClearTable,
  onBet,
  disabled = false,
  maxWin = 1000000,
}) => {
  const manualContent = (
    <StyledBetContent>
      <div className="bet-section">
        <AmountInput
          value={betAmount}
          onChange={onBetAmountChange}
          disabled={disabled}
          label="Bet Amount"
        />
      </div>

      <div className="mt-0 flex flex-col difficulty-section">
        <div className="bet-bxout p-4">
          <div className="flex justify-between gap-3 mb-3">
            <span className="whitespace-nowrap font-semibold leading-[18px] flex items-center text-[#7AC753]">Difficulty</span>
          </div>

          <div className="game-custom-select">
            <select className="w-full" value={difficulty} onChange={(e) => onDifficultyChange(e.target.value)} disabled={disabled}>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
        
        </div>
      </div>


      <SecondaryButton
        onClick={onRandomPick}
        disabled={disabled}
        className="button-secondary-green w-full"
      >
        Random Pick
      </SecondaryButton>

      <SecondaryButton
        className="button-secondary-green w-full"
        onClick={onClearTable}
        disabled={disabled}
      >
        Clear Table
      </SecondaryButton>

      <PrimaryButton
        onClick={onBet}
        disabled={disabled || betAmount <= 0}
        className="basic-green-button w-full"
      >
        Bet
      </PrimaryButton>

      <div className="max-win">
        Max Win: <span className="amount">${maxWin.toLocaleString()}</span>
      </div>
    </StyledBetContent>
  );

  const autoContent = (
    <StyledBetContent>
      <div className="bet-section">
        <div className="section-header">
          <span>Auto Bet</span>
        </div>
        <p style={{ color: "#97B588", fontSize: "14px", textAlign: "center" }}>
          Auto betting coming soon...
        </p>
      </div>
    </StyledBetContent>
  );

  return (
    <GameBetPanel
      activeTab={activeTab}
      onTabChange={onTabChange}
      manualContent={manualContent}
      autoContent={autoContent}
      disabled={disabled}
      showAuto={false}
    />
  );
};

export default KenoBetPanel;
