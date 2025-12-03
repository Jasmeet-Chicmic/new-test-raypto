import React from "react";
import styled from "styled-components";
import GameBetPanel from "../../../Common/GameBetPanel/GameBetPanel";
import AmountInput from "../../../Common/Inputs/AmountInput";
import { PrimaryButton, BetNumberInput, MineCustomInput } from "../Mines/components";
import CurrencyIcon from "../Mines/components/CurrencyIcon";
import { CURRENCIES } from "../../../Common/Inputs/CurrencyDropdown";

const StyledBetContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  .bet-section {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .difficulty-section {
    display: flex;
    flex-direction: column;
    gap: 8px;

    .difficulty-label {
      font-size: 13px;
      color: #97B588;
      font-weight: 600;
    }

    .difficulty-buttons {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;

      button {
        padding: 10px;
        background: rgba(15, 17, 26, 0.8);
        border: 1px solid rgba(122, 199, 83, 0.3);
        border-radius: 6px;
        color: #97B588;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;
        text-transform: capitalize;

        &.active {
          background: rgba(122, 199, 83, 0.2);
          border-color: #7AC753;
          color: #7AC753;
        }

        &:hover:not(:disabled) {
          background: rgba(122, 199, 83, 0.15);
          border-color: rgba(122, 199, 83, 0.5);
        }

        &:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      }
    }
  }

  .multiplier-section {
    display: flex;
    flex-direction: column;
    gap: 8px;

    .multiplier-display {
      background: rgba(22, 21, 23, 0.5);
      padding: 16px;
      border-radius: 8px;

      .multiplier-label {
        font-size: 13px;
        color: #97B588;
        margin-bottom: 8px;
        display: block;
      }

      .multiplier-value {
        font-size: 24px;
        font-weight: 700;
        color: #7AC753;
      }
    }
  }

  .cashout-button {
    width: 100%;
    padding: 14px;
    background: linear-gradient(180deg, #f7931a 0%, #ff6b00 100%);
    border: none;
    border-radius: 8px;
    color: #ffffff;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;
    text-transform: uppercase;
    box-shadow: 0px 4px 12px rgba(247, 147, 26, 0.3);

    &:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0px 6px 16px rgba(247, 147, 26, 0.4);
    }

    &:active:not(:disabled) {
      transform: translateY(0);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }
`;

const TowerBetPanel = ({
    activeTab = "manual",
    onTabChange,
    betAmount = 0,
    onBetAmountChange,
    difficulty = 2, // Default to NORMAL (2)
    onDifficultyChange,
    currentMultiplier = 1,
    onBet,
    onCashout,
    canCashout = false,
    disabled = false,
    // Auto mode props
    autoBetCount = 0,
    onAutoBetCountChange,
    onWinP = 0,
    onOnWinPChange,
    onLossP = 0,
    onOnLossPChange,
    stopProfitA = 0,
    onStopProfitAChange,
    stopLossA = 0,
    onStopLossAChange,
    currency = "BTC",
    onCurrencyChange,
    isAutoBetting = false,
    gamePhase = "bet",
}) => {
    const selectedCurrency = CURRENCIES.find((item) => item.value === currency) || CURRENCIES[0];
    const currencyIconElement = <CurrencyIcon src={selectedCurrency?.icon} className="h-5 w-5" />;

    // Difficulty mapping: 1=easy, 2=normal, 3=hard
    const difficulties = [
        { value: 1, label: "Easy" },
        { value: 2, label: "Normal" },
        { value: 3, label: "Hard" },
    ];

    const manualContent = (
        <div className="bet-controller">
            <StyledBetContent className="flex flex-col gap-3">
                <div className="bet-section">
                    <AmountInput
                        value={betAmount}
                        onChange={(value) => onBetAmountChange(Math.max(0, value))}
                        disabled={disabled || gamePhase !== "bet"}
                        label="Bet Amount"
                    />
                </div>

                <div className="difficulty-section">
                    <span className="difficulty-label">Difficulty</span>
                    <div className="difficulty-buttons">
                        {difficulties.map((diff) => (
                            <button
                                key={diff.value}
                                onClick={() => onDifficultyChange(diff.value)}
                                disabled={disabled || gamePhase !== "bet"}
                                className={difficulty === diff.value ? "active" : ""}
                            >
                                {diff.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="multiplier-section">
                    <div className="multiplier-display">
                        <span className="multiplier-label">Current Multiplier</span>
                        <span className="multiplier-value">{currentMultiplier.toFixed(2)}×</span>
                    </div>
                </div>

                <div className="bet-button-bx w-full flex flex-col gap-2">
                    {canCashout && (
                        <button className="cashout-button" onClick={onCashout}>
                            Cashout
                        </button>
                    )}

                    <PrimaryButton
                        className="basic-green-button w-full"
                        onClick={onBet}
                        disabled={(disabled && !canCashout) || betAmount <= 0}
                    >
                        {gamePhase === "result" ? "Play Again" : "Place Bet"}
                    </PrimaryButton>
                </div>

                <div className="mine-button-bx w-full">
                    <p className="font-semibold">
                        Max Win: <span className="text-[#7AC753]">$1,000,000</span>
                    </p>
                </div>
            </StyledBetContent>
        </div>
    );

    const renderStopProfitAmount = () => (
        <div className="mt-0 flex flex-col">
            <div className="bet-bxout p-4">
                <div className="flex justify-between mb-3">
                    <p className={`text-[15px] ${disabled ? "text-[#879097]" : "text-[#7AC753] font-semibold"}`}>
                        Stop on Profit
                    </p>
                </div>
                <div className={`flex w-full items-center ${disabled ? "bg-transparent" : ""} rounded-full`}>
                    <div className="bet-custom-input w-full gap-2">
                        <div className="flex items-center justify-center p-1 w-[30px]">
                            {currencyIconElement}
                        </div>
                        <input
                            disabled={disabled}
                            type="number"
                            min={0}
                            value={stopProfitA}
                            onChange={(event) => onStopProfitAChange(Number(event.target.value))}
                            className={`${disabled ? "bg-[#172c38]" : "bg-[#0f212e]"} text-white w-[90%] text-sm focus:outline-none`}
                        />
                    </div>
                </div>
            </div>
        </div>
    );

    const renderStopLossAmount = () => (
        <div className="mt-0 flex flex-col">
            <div className="bet-bxout p-4">
                <div className="flex justify-between mb-3">
                    <p className={`text-[15px] ${disabled ? "text-[#879097]" : "text-[#7AC753] font-semibold"}`}>
                        Stop on Loss
                    </p>
                </div>
                <div className={`flex w-full items-center ${disabled ? "bg-transparent" : ""}`}>
                    <div className="bet-custom-input w-full gap-2">
                        <div className="flex items-center justify-center p-1 w-[30px]">
                            {currencyIconElement}
                        </div>
                        <input
                            disabled={disabled}
                            type="number"
                            min={0}
                            value={stopLossA}
                            onChange={(event) => onStopLossAChange(Number(event.target.value))}
                            className={`${disabled ? "bg-[#172c38]" : "bg-[#0f212e]"} text-white w-full text-sm focus:outline-none`}
                        />
                    </div>
                </div>
            </div>
        </div>
    );

    const autoContent = (
        <StyledBetContent className="flex flex-col gap-3">
            <div className="auto-bets gap-3">
                <div className="max-h-[400px] flex flex-col gap-3 overflow-y-auto mb-3">
                    <div className="bet-section">
                        <AmountInput
                            value={betAmount}
                            onChange={(value) => onBetAmountChange(Math.max(0, value))}
                            disabled={disabled}
                            label="Bet Amount"
                            currency={currency}
                            onCurrencyChange={onCurrencyChange}
                        />
                    </div>

                    <div className="difficulty-section">
                        <span className="difficulty-label">Difficulty</span>
                        <div className="difficulty-buttons">
                            {difficulties.map((diff) => (
                                <button
                                    key={diff.value}
                                    onClick={() => onDifficultyChange(diff.value)}
                                    disabled={disabled}
                                    className={difficulty === diff.value ? "active" : ""}
                                >
                                    {diff.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <BetNumberInput value={autoBetCount} disabled={disabled} onChange={onAutoBetCountChange} />
                    <MineCustomInput onChange={onOnWinPChange} value={onWinP} label="On Win" disabled={disabled} />
                    <MineCustomInput onChange={onOnLossPChange} value={onLossP} label="On Loss" disabled={disabled} />
                    {renderStopProfitAmount()}
                    {renderStopLossAmount()}
                </div>

                <div className="bet-button-bx w-full">
                    <PrimaryButton
                        className="basic-green-button w-full"
                        onClick={onBet}
                        disabled={(!isAutoBetting && disabled) || betAmount <= 0}
                    >
                        {isAutoBetting ? "Stop Autobet" : "Start Autobet"}
                    </PrimaryButton>
                </div>

                <div className="mine-button-bx w-full">
                    <p className="font-semibold">
                        Max Win: <span className="text-[#7AC753]">$1,000,000</span>
                    </p>
                </div>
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

export default TowerBetPanel;
