import React from "react";
import styled from "styled-components";
import { useTranslation } from "react-i18next";
import GameBetPanel from "../../../Common/GameBetPanel/GameBetPanel";
import AmountInput from "../../../Common/Inputs/AmountInput";
import PrimaryButton from "../../../Common/Buttons/PrimaryButton";
import SecondaryButton from "../../../Common/Buttons/SecondaryButton";
import { BetNumberInput, MineCustomInput } from "../Mines/components";
import CurrencyIcon from "../Mines/components/CurrencyIcon";
import { CURRENCIES } from "../../../Common/Inputs/CurrencyDropdown";
import CustomSelectDropdown from "../../../Common/Dropdowns/CustomSelectDropdown";
import MaxWinDisplay from "../../../Common/MaxWinDisplay/MaxWinDisplay";
import { GAME_TYPES } from "../../../../constants/constants";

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
        border-radius: var(--r-sm);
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
    background: var(--grad-green);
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
}) => {
  const selectedCurrency = CURRENCIES.find((item) => item.value === currency) || CURRENCIES[0];
  const currencyIconElement = <CurrencyIcon src={selectedCurrency?.icon} className="h-5 w-5" />;
  const { t } = useTranslation();

  // Difficulty options for the dropdown
  const difficultyOptions = [
    { value: "easy", label: t("games.keno.easy") },
    { value: "medium", label: t("games.keno.medium") },
    { value: "hard", label: t("games.keno.hard") },
  ];

  const renderStopProfitAmount = () => (
    <div className="mt-0 flex flex-col">
      <div className="bet-bxout p-4">
        <div className="flex justify-between mb-3">
          <p className={`text-[15px] text-[#7AC753] font-semibold`}>{t("games.common.stopOnProfit")}</p>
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
              value={stopProfitA || ""}
              onChange={(event) => {
                const val = event.target.value;
                if (val === "" || val === null) {
                  onStopProfitAChange(0);
                } else {
                  onStopProfitAChange(Number(val));
                }
              }}
              onBlur={(event) => {
                if (event.target.value === "") {
                  onStopProfitAChange(0);
                }
              }}
              placeholder="0"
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
          <p className={`text-[15px] text-[#7AC753] font-semibold`}>{t("games.common.stopOnLoss")}</p>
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
              value={stopLossA || ""}
              onChange={(event) => {
                const val = event.target.value;
                if (val === "" || val === null) {
                  onStopLossAChange(0);
                } else {
                  onStopLossAChange(Number(val));
                }
              }}
              onBlur={(event) => {
                if (event.target.value === "") {
                  onStopLossAChange(0);
                }
              }}
              placeholder="0"
              className={`${disabled ? "bg-[#172c38]" : "bg-[#0f212e]"} text-white w-full text-sm focus:outline-none`}
            />
          </div>
        </div>
      </div>
    </div>
  );

  const manualContent = (
    <StyledBetContent>
      <div className="bet-section">
        <AmountInput
          value={betAmount}
          onChange={onBetAmountChange}
          disabled={disabled}
          currency={currency}
          onCurrencyChange={onCurrencyChange}
          gameType={GAME_TYPES.KENO}
        />
      </div>

      <div className="mt-0 flex flex-col difficulty-section">
        <div className="bet-bxout p-4">
          <div className="flex justify-between gap-3 mb-3">
            <span className="whitespace-nowrap font-semibold leading-[18px] flex items-center text-[#7AC753]">{t("games.keno.difficulty")}</span>
          </div>

          <CustomSelectDropdown
            options={difficultyOptions}
            value={difficulty}
            onChange={onDifficultyChange}
            disabled={disabled}
          />

        </div>
      </div>


      <SecondaryButton
        onClick={onRandomPick}
        disabled={disabled}
        className="button-secondary-green w-full"
      >
        {t("games.keno.randomPick")}
      </SecondaryButton>

      <SecondaryButton
        className="button-secondary-green w-full"
        onClick={onClearTable}
        disabled={disabled}
      >
        {t("games.keno.clearTable")}
      </SecondaryButton>

      <PrimaryButton
        onClick={onBet}
        disabled={disabled || betAmount <= 0}
        className="basic-green-button w-full"
      >
        {t("games.common.bet")}
      </PrimaryButton>

      <MaxWinDisplay currency={currency} gameType={GAME_TYPES.KENO} />
    </StyledBetContent>
  );

  const autoContent = (
    <StyledBetContent className="flex flex-col gap-3">
      <div className="max-h-[400px] flex flex-col gap-3 overflow-y-auto mb-3">
        <div className="bet-section">
          <AmountInput
            value={betAmount}
            onChange={(value) => onBetAmountChange(Math.max(0, value))}
            disabled={disabled}
            label="Bet Amount"
            currency={currency}
            onCurrencyChange={onCurrencyChange}
            gameType={GAME_TYPES.KENO}
          />
        </div>

        <div className="mt-0 flex flex-col difficulty-section">
          <div className="bet-bxout p-4">
            <div className="flex justify-between gap-3 mb-3">
              <span className="whitespace-nowrap font-semibold leading-[18px] flex items-center text-[#7AC753]">{t("games.keno.difficulty")}</span>
            </div>

            <CustomSelectDropdown
              options={difficultyOptions}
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

      <SecondaryButton
        onClick={onRandomPick}
        disabled={disabled}
        className="button-secondary-green w-full"
      >
        {t("games.keno.randomPick")}
      </SecondaryButton>

      <SecondaryButton
        className="button-secondary-green w-full"
        onClick={onClearTable}
        disabled={disabled}
      >
        {t("games.keno.clearTable")}
      </SecondaryButton>

      <PrimaryButton
        onClick={onBet}
        disabled={(!isAutoBetting && disabled) || betAmount <= 0}
        className="basic-green-button w-full"
      >
        {isAutoBetting ? t("games.common.stopAutobet") : t("games.common.startAutobet")}
      </PrimaryButton>

      <MaxWinDisplay currency={currency} gameType={GAME_TYPES.KENO} />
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

export default KenoBetPanel;
