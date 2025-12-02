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

  .profit-section {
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

    .profit-display {
      display: flex;
      align-items: center;
      gap: 8px;
      // border: 1px solid rgba(122, 199, 83, 0.3);
      // border-radius: 8px;
      // padding: 10px 12px;

      .coin-icon {
        width: 20px;
        height: 20px;
        color: #F7931A;
        flex-shrink: 0;
      }

      .profit-value {
        flex: 1;
        color: #7AC753;
        font-size: 14px;
        font-weight: 600;
        overflow: hidden;
      }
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

const DiceBetPanel = ({
    activeTab = "manual",
    onTabChange,
    betAmount = 0,
    onBetAmountChange,
    profitOnWin = 0,
    maxWin = 1000000,
    onBet,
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
}) => {
    const selectedCurrency = CURRENCIES.find((item) => item.value === currency) || CURRENCIES[0];
    const currencyIconElement = <CurrencyIcon src={selectedCurrency?.icon} className="h-5 w-5" />;
    const manualContent = (
        <div className="bet-controller">
            <StyledBetContent className="flex flex-col gap-3">
              <div className="bet-section">
                  <AmountInput
                    value={betAmount}
                    onChange={(value) => onBetAmountChange(Math.max(0, value))}
                    disabled={disabled}
                    label="Bet Amount"
                  />
              </div>

              <div className="profit-section mt-0 flex flex-col">
              <div className="bet-bxout p-4 bg-[rgba(22,21,23,0.5)]">
                <div className="flex justify-between mb-3">
                      <p className="text-[15px] font-semibold leading-[18px] flex items-center text-[#7AC753]">Profit on Win</p>
                      <p className="text-[15px] font-semibold leading-[18px] text-[#7AC753]">${profitOnWin.toFixed(2)}</p>
                  </div>

                  
                  <div className="bet-custom-input">
                      <div className="profit-display w-full bg-transparent border-none outline-none">
                          <CoinIcon />
                          <span className="profit-value !text-[#97B588]">
                              {profitOnWin.toFixed(12)}
                          </span>
                      </div>
                  </div>
              </div>
                  
              </div>

              <div className="bet-button-bx w-full">

                <PrimaryButton className="basic-green-button w-full" onClick={onBet} disabled={disabled || betAmount <= 0}>
                  Bet
                </PrimaryButton>
              </div> 
              <div className="mine-button-bx w-full">
                <p className="font-semibold">Max Win: <span className="text-[#7AC753]">$1,000,000</span></p>
              </div>
          </StyledBetContent>
        </div>
    );

    const renderStopProfitAmount = () => (
        <div className="mt-0 flex flex-col">
            <div className="bet-bxout p-4">
                <div className="flex justify-between mb-3">
                    <p className={`text-[15px] ${disabled ? "text-[#879097]" : "text-[#7AC753] font-semibold"}`}>Stop on Profit</p>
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
                    <p className={`text-[15px] ${disabled ? "text-[#879097]" : "text-[#7AC753] font-semibold"}`}>Stop on Loss</p>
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
                <p className="font-semibold">Max Win: <span className="text-[#7AC753]">$1,000,000</span></p>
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
            showAuto={true}
        />
    );
};

export default DiceBetPanel;
