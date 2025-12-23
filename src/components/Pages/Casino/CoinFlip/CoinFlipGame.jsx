import React, {useMemo} from "react";
import PropTypes from "prop-types";
import styles from "./CoinFlipGame.module.css";
import Coin from "./components/Coin";
import {
 COIN_SIDE,
 calculateMultiplier,
 calculateWinChance,
 BASE_MULTIPLIER,
} from "./constants";
import CurrencyIcon from "../Mines/components/CurrencyIcon";
import {CURRENCIES} from "../../../Common/Inputs/CurrencyDropdown";
import GameResultModal from "../../../Common/GameResultModal";

/**
 * CoinFlipGame - Main game display component
 */
const CoinFlipGame = ({
 mode = "manual",
 selectedSide = COIN_SIDE.HEADS,
 onSideChange,
 coinSelections = [],
 onCoinToggle,
 isFlipping = false,
 isSelectingPhase = false,
 canCashout = false,
 results = [],
 betAmount = 0,
 currency = "BTC",
 flipHistory = [], // Array of { side: 1 or 2, isWin: boolean }
 gameResult = null,
 showResultModal = false,
 resultModalData = null,
}) => {
 const selectedCurrency =
  CURRENCIES.find((item) => item.value === currency) || CURRENCIES[0];
 const currencyIconElement = (
  <CurrencyIcon src={selectedCurrency?.icon} className="h-4 w-4" />
 );

 // Calculate stats for auto mode
 const autoStats = useMemo(() => {
  if (mode !== "auto" || results.length === 0) {
   return {
    correctCount: 0,
    multiplier: calculateMultiplier(coinSelections.length),
    winChance: calculateWinChance(coinSelections.length),
    profit: 0,
   };
  }

  const correctCount = results.filter(
   (result, index) => result === coinSelections[index]
  ).length;

  const multiplier = calculateMultiplier(correctCount);
  const profit =
   correctCount > 0 ? betAmount * multiplier - betAmount : -betAmount;

  return {
   correctCount,
   multiplier,
   winChance: calculateWinChance(coinSelections.length),
   profit,
  };
 }, [mode, results, coinSelections, betAmount]);

 // Render history item showing Heads/Tails icon
 const renderHistoryItem = (item, index) => {
  const isHeads = item.side === COIN_SIDE.HEADS;
  return (
   <div
    key={index}
    className={`${styles.historyItem} ${
     item.isWin ? styles.historyWin : styles.historyLoss
    }`}
    title={isHeads ? "Heads" : "Tails"}
   >
    {isHeads ? (
     <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3a1 1 0 01-1 1H6a1 1 0 01-1-1v-1h14v1z" />
     </svg>
    ) : (
     <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L2 12l10 10 10-10L12 2zm0 3.5L18.5 12 12 18.5 5.5 12 12 5.5z" />
     </svg>
    )}
   </div>
  );
 };

 // Manual mode - single coin
 const renderManualMode = () => {
  const hasResult = gameResult !== null;
  const isWin = hasResult && gameResult.isWin;

  return (
   <div className={styles.manualMode}>
    <div className={styles.coinWrapper}>
     {/* Show prompt when in selecting phase */}
     {isSelectingPhase && !canCashout && (
      <div className={styles.selectingPrompt}>
       <span className="text-yellow-400 text-lg font-bold animate-pulse">
        👆 Click Heads or Tails below!
       </span>
      </div>
     )}

     {canCashout && (
      <div className={styles.continuePrompt}>
       <span className="text-green-400 text-sm">
        🎉 Win! Pick again or Cash Out
       </span>
      </div>
     )}

     <Coin
      side={selectedSide}
      result={gameResult?.result}
      isFlipping={isFlipping}
      isWin={hasResult ? isWin : null}
      disabled={isFlipping}
      size="large"
     />

     {/* Show loss result */}
     {hasResult && !isWin && !canCashout && (
      <div className={styles.resultDisplay}>
       <div className={`${styles.resultValue} ${styles.lose}`}>
        -{betAmount.toFixed(8)}
       </div>
       <div className={styles.resultLabel}>
        {gameResult.result === COIN_SIDE.HEADS ? "HEADS" : "TAILS"} - You Lose
       </div>
      </div>
     )}
    </div>

    {/* Side Selector */}
    <div
     className={`${styles.sideSelector} ${
      isSelectingPhase ? styles.selecting : ""
     }`}
    >
     <button
      className={`${styles.sideButton} ${styles.heads} ${
       selectedSide === COIN_SIDE.HEADS ? styles.active : ""
      } ${isSelectingPhase ? styles.pulse : ""}`}
      onClick={() => onSideChange && onSideChange(COIN_SIDE.HEADS)}
      disabled={isFlipping && !isSelectingPhase}
     >
      <svg className={styles.sideIcon} viewBox="0 0 24 24" fill="currentColor">
       <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3a1 1 0 01-1 1H6a1 1 0 01-1-1v-1h14v1z" />
      </svg>
      Heads
     </button>
     <button
      className={`${styles.sideButton} ${styles.tails} ${
       selectedSide === COIN_SIDE.TAILS ? styles.active : ""
      } ${isSelectingPhase ? styles.pulse : ""}`}
      onClick={() => onSideChange && onSideChange(COIN_SIDE.TAILS)}
      disabled={isFlipping && !isSelectingPhase}
     >
      <svg className={styles.sideIcon} viewBox="0 0 24 24" fill="currentColor">
       <path d="M12 2L2 12l10 10 10-10L12 2zm0 3.5L18.5 12 12 18.5 5.5 12 12 5.5z" />
      </svg>
      Tails
     </button>
    </div>

    {/* GameResultModal shown on game side on cashout */}
    <GameResultModal visible={showResultModal} data={resultModalData} />
   </div>
  );
 };

 // Auto mode - coin grid
 const renderAutoMode = () => {
  const hasResults = results.length > 0;

  return (
   <div className={styles.autoMode}>
    {/* Stats Bar */}
    <div className={styles.statsBar}>
     <div className={styles.statItem}>
      <span className={styles.statLabel}>
       Profit on Win ({autoStats.multiplier.toFixed(2)}x)
      </span>
      <span className={styles.statValue}>
       {currencyIconElement}
       {(betAmount * autoStats.multiplier - betAmount).toFixed(8)}
      </span>
     </div>
     <div className={styles.statItem}>
      <span className={styles.statLabel}>Win Chance</span>
      <span className={styles.statValue}>
       {autoStats.winChance.toFixed(4)}%
      </span>
     </div>
    </div>

    {/* Coin Grid */}
    <div className={styles.coinGrid}>
     {coinSelections.map((selection, index) => {
      const result = results[index] || null;
      const isWin = result !== null ? result === selection : null;

      return (
       <div key={index} className={styles.coinGridItem}>
        <span className={styles.coinNumber}>{index + 1}</span>
        <Coin
         side={selection}
         result={result}
         isFlipping={isFlipping}
         isWin={isWin}
         onClick={() => onCoinToggle && onCoinToggle(index)}
         disabled={isFlipping}
         size="medium"
        />
       </div>
      );
     })}
    </div>

    {/* Result Summary */}
    {hasResults && (
     <div className={styles.resultSummary}>
      <span className={styles.summaryTitle}>
       {autoStats.profit >= 0 ? "Profit" : "Loss"}
      </span>
      <span
       className={`${styles.summaryValue} ${
        autoStats.profit >= 0 ? styles.profit : styles.loss
       }`}
      >
       {autoStats.profit >= 0 ? "+" : ""}
       {autoStats.profit.toFixed(8)}
      </span>
      <span className={styles.correctCount}>
       <span>{autoStats.correctCount}</span> / {coinSelections.length} correct
      </span>
     </div>
    )}
   </div>
  );
 };

 return (
  <div className={styles.gameContainer}>
   {/* History Panel showing Heads/Tails */}
   {flipHistory.length > 0 && (
    <div className={styles.historyWrapper}>
     <div className={styles.historyPanel}>
      {flipHistory
       .slice(0, 12)
       .map((item, index) => renderHistoryItem(item, index))}
     </div>
    </div>
   )}

   {mode === "manual" ? renderManualMode() : renderAutoMode()}
  </div>
 );
};

CoinFlipGame.propTypes = {
 mode: PropTypes.oneOf(["manual", "auto"]),
 selectedSide: PropTypes.oneOf([COIN_SIDE.HEADS, COIN_SIDE.TAILS]),
 onSideChange: PropTypes.func,
 coinSelections: PropTypes.arrayOf(
  PropTypes.oneOf([COIN_SIDE.HEADS, COIN_SIDE.TAILS])
 ),
 onCoinToggle: PropTypes.func,
 isFlipping: PropTypes.bool,
 isSelectingPhase: PropTypes.bool,
 canCashout: PropTypes.bool,
 results: PropTypes.arrayOf(
  PropTypes.oneOf([COIN_SIDE.HEADS, COIN_SIDE.TAILS])
 ),
 betAmount: PropTypes.number,
 currency: PropTypes.string,
 flipHistory: PropTypes.array,
 gameResult: PropTypes.object,
 showResultModal: PropTypes.bool,
 resultModalData: PropTypes.object,
};

export default CoinFlipGame;
