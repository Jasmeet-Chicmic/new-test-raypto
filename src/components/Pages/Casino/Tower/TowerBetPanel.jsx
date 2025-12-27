import React, { useState } from "react";
import styled from "styled-components";
import { useTranslation } from "react-i18next";
import GameBetPanel from "../../../Common/GameBetPanel/GameBetPanel";
import AmountInput from "../../../Common/Inputs/AmountInput";
import PrimaryButton from "../../../Common/Buttons/PrimaryButton";
import CustomSelectDropdown from "../../../Common/Dropdowns/CustomSelectDropdown";
import MaxWinDisplay from "../../../Common/MaxWinDisplay/MaxWinDisplay";
import { GAME_TYPES } from "../../../../constants/constants";
import { BetNumberInput, MineCustomInput, ProfitAmount } from "../Mines/components";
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
    const { t } = useTranslation();

    // Difficulty mapping: 1=easy, 2=normal, 3=hard
    const difficulties = [
        { value: 1, label: t("games.tower.easy") },
        { value: 2, label: t("games.tower.normal") },
        { value: 3, label: t("games.tower.hard") },
    ];

    const manualContent = (
        <div className="bet-controller">
            <StyledBetContent className="flex flex-col gap-3">
                <div className="bet-section">
                    <AmountInput
                        value={betAmount}
                        onChange={(value) => onBetAmountChange(Math.max(0, value))}
                        disabled={disabled || gamePhase !== "bet"}
                        currency={currency}
                        onCurrencyChange={onCurrencyChange}
                        gameType={GAME_TYPES.DRAGON_TOWER}
                    />
                </div>

                <div className="mt-0 flex flex-col difficulty-section">
                    <div className="bet-bxout p-4">
                        <div className="flex justify-between gap-3 mb-3">
                            <span className="whitespace-nowrap font-semibold leading-[18px] flex items-center text-[#7AC753]">{t("games.tower.difficulty")}</span>
                        </div>

                        <CustomSelectDropdown
                            options={difficulties}
                            value={difficulty}
                            onChange={onDifficultyChange}
                            disabled={disabled || gamePhase !== "bet"}
                        />

                    </div>
                </div>

                {(gamePhase === "playing" || gamePhase === "result") && (
                    <ProfitAmount
                        disabled={true}
                        multiplier={currentMultiplier}
                        profit={betAmount * currentMultiplier}
                        icon={currencyIconElement}
                    />
                )}

                <div className="bet-button-bx w-full flex flex-col gap-2">
                    <PrimaryButton
                        className="basic-green-button w-full"
                        onClick={canCashout ? onCashout : onBet}
                        disabled={!canCashout && (disabled || betAmount <= 0)}
                    >
                        {canCashout ? t("games.common.cashout") : gamePhase === "result" ? t("games.common.reset") : t("games.common.bet")}
                    </PrimaryButton>
                </div>

                <MaxWinDisplay currency={currency} gameType={GAME_TYPES.DRAGON_TOWER} />
            </StyledBetContent>
        </div>
    );

    const renderStopProfitAmount = () => (
        <div className="mt-0 flex flex-col">
            <div className="bet-bxout p-4">
                <div className="flex justify-between mb-3">
                    <p className={`text-[15px] text-[#7AC753] font-semibold`}>
                        {t("games.common.stopOnProfit")}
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
                    <p className={`text-[15px] text-[#7AC753] font-semibold`}>
                        {t("games.common.stopOnLoss")}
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
            <div className="auto-bets flex flex-col gap-3 w-full">
                <div className="max-h-[400px] flex flex-col gap-3 overflow-y-auto mb-3">
                    <div className="bet-section">
                        <AmountInput
                            value={betAmount}
                            onChange={(value) => onBetAmountChange(Math.max(0, value))}
                            disabled={disabled}
                            currency={currency}
                            onCurrencyChange={onCurrencyChange}
                            gameType={GAME_TYPES.DRAGON_TOWER}
                        />
                    </div>

                    <div className="mt-0 flex flex-col difficulty-section">
                        <div className="bet-bxout p-4">
                            <div className="flex justify-between gap-3 mb-3">
                                <span className="whitespace-nowrap font-semibold leading-[18px] flex items-center text-[#7AC753]">{t("games.tower.difficulty")}</span>
                            </div>

                            <CustomSelectDropdown
                                options={difficulties}
                                value={difficulty}
                                onChange={onDifficultyChange}
                                disabled={disabled}
                            />
                        </div>
                    </div>

                    <BetNumberInput value={autoBetCount} disabled={disabled} onChange={onAutoBetCountChange} />
                    <MineCustomInput onChange={onOnWinPChange} value={onWinP} label={t("games.common.onWin")} disabled={disabled} />
                    <MineCustomInput onChange={onOnLossPChange} value={onLossP} label={t("games.common.onLoss")} disabled={disabled} />
                    {renderStopProfitAmount()}
                    {renderStopLossAmount()}
                </div>

                <div className="bet-button-bx w-full flex flex-col gap-2">
                    <PrimaryButton
                        className="basic-green-button w-full"
                        onClick={onBet}
                        disabled={disabled || betAmount <= 0}
                    >
                        {isAutoBetting ? t("games.common.stopAutobet") : t("games.common.startAutobet")}
                    </PrimaryButton>
                </div>

                <MaxWinDisplay currency={currency} gameType={GAME_TYPES.DRAGON_TOWER} />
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
            showAuto={true}
        />
    );
};

export default TowerBetPanel;
