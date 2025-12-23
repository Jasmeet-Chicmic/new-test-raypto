import React from "react";
import styled from "styled-components";
import GameBetPanel from "../../../Common/GameBetPanel/GameBetPanel";
import AmountInput from "../../../Common/Inputs/AmountInput";
import PrimaryButton from "../../../Common/Buttons/PrimaryButton";
import SecondaryButton from "../../../Common/Buttons/SecondaryButton";
import {BetNumberInput, MineCustomInput} from "../Mines/components";
import CurrencyIcon from "../Mines/components/CurrencyIcon";
import {CURRENCIES} from "../../../Common/Inputs/CurrencyDropdown";
import CustomSelectDropdown from "../../../Common/Dropdowns/CustomSelectDropdown";
import MaxWinDisplay from "../../../Common/MaxWinDisplay/MaxWinDisplay";
import {GAME_STRINGS, GAME_TYPES} from "../../../../constants/constants";
import {
 COIN_SIDE,
 FLIP_OPTIONS,
 calculateMultiplier,
 calculateWinChance,
 BASE_MULTIPLIER,
} from "./constants";

const StyledBetContent = styled.div`
 display: flex;
 flex-direction: column;
 gap: 16px;

 .bet-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
 }

 .side-selector {
  display: flex;
  gap: 8px;

  button {
   flex: 1;
   padding: 12px 16px;
   border-radius: 8px;
   font-size: 14px;
   font-weight: 600;
   cursor: pointer;
   transition: all 0.2s ease;
   display: flex;
   align-items: center;
   justify-content: center;
   gap: 8px;
   border: 2px solid transparent;

   &.heads {
    background: rgba(255, 215, 0, 0.1);
    color: #ffd700;
    border-color: rgba(255, 215, 0, 0.3);

    &:hover:not(.active) {
     background: rgba(255, 215, 0, 0.2);
    }

    &.active {
     background: linear-gradient(145deg, #ffd700, #ffa500);
     color: #1a1a2e;
     border-color: #ffd700;
    }
   }

   &.tails {
    background: rgba(102, 126, 234, 0.1);
    color: #667eea;
    border-color: rgba(102, 126, 234, 0.3);

    &:hover:not(.active) {
     background: rgba(102, 126, 234, 0.2);
    }

    &.active {
     background: linear-gradient(145deg, #667eea, #764ba2);
     color: #ffffff;
     border-color: #667eea;
    }
   }

   &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
   }
  }
 }

 .side-icon {
  width: 20px;
  height: 20px;
 }

 .profit-section {
  display: flex;
  flex-direction: column;
  gap: 8px;

  .profit-display {
   display: flex;
   align-items: center;
   gap: 8px;

   .profit-value {
    flex: 1;
    color: #7ac753;
    font-size: 14px;
    font-weight: 600;
   }
  }
 }
`;

const CoinFlipBetPanel = ({
 activeTab = "manual",
 onTabChange,
 betAmount = 0,
 onBetAmountChange,
 selectedSide = COIN_SIDE.HEADS,
 onSideChange,
 onBet,
 onCashout,
 disabled = false,
 isSelectingPhase = false,
 canCashout = false,
 currentMultiplier = 1,
 roundCount = 0,
 numFlips = 1,
 onNumFlipsChange,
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
 onRandomPick,
}) => {
 const selectedCurrency =
  CURRENCIES.find((item) => item.value === currency) || CURRENCIES[0];
 const currencyIconElement = (
  <CurrencyIcon src={selectedCurrency?.icon} className="h-5 w-5" />
 );

 const flipsOptions = FLIP_OPTIONS.map((num) => ({
  value: num,
  label: `${num} ${num === 1 ? "Flip" : "Flips"}`,
 }));

 const profitOnWin = betAmount * BASE_MULTIPLIER - betAmount;
 const currentProfit = betAmount * currentMultiplier - betAmount;

 const renderStopProfitAmount = () => (
  <div className="mt-0 flex flex-col">
   <div className="bet-bxout p-4">
    <div className="flex justify-between mb-3">
     <p className="text-[15px] text-[#7AC753] font-semibold">Stop on Profit</p>
    </div>
    <div
     className={`flex w-full items-center ${
      disabled ? "bg-transparent" : ""
     } rounded-full`}
    >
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
       className={`${
        disabled ? "bg-[#172c38]" : "bg-[#0f212e]"
       } text-white w-[90%] text-sm focus:outline-none`}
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
     <p className="text-[15px] text-[#7AC753] font-semibold">Stop on Loss</p>
    </div>
    <div
     className={`flex w-full items-center ${disabled ? "bg-transparent" : ""}`}
    >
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
       className={`${
        disabled ? "bg-[#172c38]" : "bg-[#0f212e]"
       } text-white w-full text-sm focus:outline-none`}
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
     disabled={disabled || isSelectingPhase}
     label="Bet Amount"
     currency={currency}
     onCurrencyChange={onCurrencyChange}
     gameType={GAME_TYPES.FLIP}
    />
   </div>

   {/* Side Selection */}
   <div className="mt-0 flex flex-col">
    <div className="bet-bxout p-4">
     <div className="flex justify-between gap-3 mb-3">
      <span
       className={`whitespace-nowrap font-semibold leading-[18px] flex items-center ${
        isSelectingPhase ? "text-yellow-400 animate-pulse" : "text-[#7AC753]"
       }`}
      >
       {canCashout
        ? `🎉 Round ${roundCount} Won! Pick next or Cash Out`
        : isSelectingPhase
        ? "👆 Pick Heads or Tails!"
        : "Select Side"}
      </span>
     </div>
     <div
      className={`side-selector ${
       isSelectingPhase
        ? "ring-2 ring-yellow-400 ring-offset-2 ring-offset-[#0f212e] rounded-lg"
        : ""
      }`}
     >
      <button
       className={`heads ${selectedSide === COIN_SIDE.HEADS ? "active" : ""} ${
        isSelectingPhase ? "animate-pulse" : ""
       }`}
       onClick={() => onSideChange && onSideChange(COIN_SIDE.HEADS)}
       disabled={disabled && !isSelectingPhase}
      >
       <svg className="side-icon" viewBox="0 0 24 24" fill="currentColor">
        <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3a1 1 0 01-1 1H6a1 1 0 01-1-1v-1h14v1z" />
       </svg>
       Heads
      </button>
      <button
       className={`tails ${selectedSide === COIN_SIDE.TAILS ? "active" : ""} ${
        isSelectingPhase ? "animate-pulse" : ""
       }`}
       onClick={() => onSideChange && onSideChange(COIN_SIDE.TAILS)}
       disabled={disabled && !isSelectingPhase}
      >
       <svg className="side-icon" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L2 12l10 10 10-10L12 2zm0 3.5L18.5 12 12 18.5 5.5 12 12 5.5z" />
       </svg>
       Tails
      </button>
     </div>
    </div>
   </div>

   {/* Profit Display */}
   <div className="profit-section mt-0 flex flex-col">
    <div className="bet-bxout p-4 bg-[rgba(22,21,23,0.5)]">
     <div className="flex justify-between mb-3">
      <p className="text-[15px] font-semibold leading-[18px] flex items-center text-[#7AC753]">
       {canCashout
        ? `Current Win (${currentMultiplier.toFixed(2)}x)`
        : `Profit on Win (${BASE_MULTIPLIER}x)`}
      </p>
      <p className="text-[15px] font-semibold leading-[18px] text-[#7AC753] flex items-center gap-1">
       {currencyIconElement}
       {canCashout ? currentProfit.toFixed(8) : profitOnWin.toFixed(8)}
      </p>
     </div>
     <div className="bet-custom-input">
      <div className="profit-display w-full bg-transparent border-none outline-none">
       {currencyIconElement}
       <span className="profit-value !text-[#97B588]">
        {canCashout ? currentProfit.toFixed(8) : profitOnWin.toFixed(8)}
       </span>
      </div>
     </div>
    </div>
   </div>

   {/* Bet or Cashout button */}
   {canCashout ? (
    <PrimaryButton
     onClick={onCashout}
     disabled={disabled}
     className="basic-green-button w-full !bg-gradient-to-r !from-green-500 !to-emerald-600"
    >
     💰 Cash Out ({currentMultiplier.toFixed(2)}x)
    </PrimaryButton>
   ) : (
    <PrimaryButton
     onClick={onBet}
     disabled={
      (disabled && !isSelectingPhase) || betAmount <= 0 || isSelectingPhase
     }
     className="basic-green-button w-full"
    >
     {isSelectingPhase ? "Pick a side above..." : GAME_STRINGS.BUTTONS.BET}
    </PrimaryButton>
   )}

   <MaxWinDisplay currency={currency} gameType={GAME_TYPES.FLIP} />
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
      gameType={GAME_TYPES.FLIP}
     />
    </div>

    <div className="mt-0 flex flex-col">
     <div className="bet-bxout p-4">
      <div className="flex justify-between gap-3 mb-3">
       <span className="whitespace-nowrap font-semibold leading-[18px] flex items-center text-[#7AC753]">
        Flips
       </span>
      </div>
      <CustomSelectDropdown
       options={flipsOptions}
       value={numFlips}
       onChange={(value) => onNumFlipsChange && onNumFlipsChange(Number(value))}
       disabled={disabled}
      />
     </div>
    </div>

    <BetNumberInput
     value={autoBetCount}
     disabled={disabled}
     onChange={onAutoBetCountChange}
    />
    <MineCustomInput
     onChange={onOnWinPChange}
     value={onWinP}
     label="On Win"
     disabled={disabled}
    />
    <MineCustomInput
     onChange={onOnLossPChange}
     value={onLossP}
     label="On Loss"
     disabled={disabled}
    />
    {renderStopProfitAmount()}
    {renderStopLossAmount()}
   </div>

   <SecondaryButton
    onClick={onRandomPick}
    disabled={disabled}
    className="button-secondary-green w-full"
   >
    Random Pick
   </SecondaryButton>

   <PrimaryButton
    onClick={onBet}
    disabled={(!isAutoBetting && disabled) || betAmount <= 0}
    className="basic-green-button w-full"
   >
    {isAutoBetting
     ? GAME_STRINGS.BUTTONS.STOP_AUTOBET
     : GAME_STRINGS.BUTTONS.START_AUTOBET}
   </PrimaryButton>

   <MaxWinDisplay currency={currency} gameType={GAME_TYPES.FLIP} />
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

export default CoinFlipBetPanel;
