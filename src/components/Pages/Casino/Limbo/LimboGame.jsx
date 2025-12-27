import React, { useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";
import classNames from "../../../../utils/classNames";
import HistoryPanel from "../../../Common/HistoryPanel";
import styles from "./LimboGame.module.css";
import { GAME_TYPES } from "../../../../constants/constants";
import { selectGameSettings } from "../../../../store/slices/gameSettingsSlice";
import { useAppSelector } from "../../../../store/hooks";

const MIN_MULTIPLIER = 1.01;
const MAX_MULTIPLIER = 100;
const MIN_WIN_CHANCE = 0.1;
const MAX_WIN_CHANCE = 99;

// Calculate win chance based on target multiplier
const calculateWinChance = (targetMultiplier) => {
  // Win chance = 100 / targetMultiplier
  if (!targetMultiplier || targetMultiplier <= 0) return 0;
  return 100 / targetMultiplier;
};

const LimboGame = ({ targetMultiplier, resultValue, gamePhase, history, previousResult, onTargetMultiplierChange, winChance, onWinChanceChange, disabled, targetMultiplierError, isAutoBetting }) => {
  const { t } = useTranslation();
  const [displayValue, setDisplayValue] = useState(previousResult || 1);
  const [targetMultiplierInput, setTargetMultiplierInput] = useState(String(targetMultiplier));
  const [winChanceInput, setWinChanceInput] = useState(winChance ? String(winChance.toFixed(8)) : '');
  const [showWinChanceTooltip, setShowWinChanceTooltip] = useState(false);
  const frameRef = useRef(null);
  const gameSettings = useAppSelector((state) => selectGameSettings(state, GAME_TYPES.LIMBO));

  const statusCopy = {
    bet: t("games.limbo.awaitingBet"),
    running: t("games.limbo.roundInProgress"),
    result: t("games.limbo.roundComplete"),
  };

  useEffect(() => {
    // Cancel any existing animation
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }

    // During running phase, keep the previous result displayed
    if (gamePhase === "running") {
      setDisplayValue(previousResult || 1);
      return undefined;
    }

    // Only animate when we have a result
    if (gamePhase !== "result" || typeof resultValue !== "number") {
      return undefined;
    }

    // Animation from previous value to new result value
    const startValue = displayValue; // Use current display value as start
    const targetValue = Math.max(resultValue, 1);

    // Don't animate if values are the same
    if (Math.abs(startValue - targetValue) < 0.01) {
      setDisplayValue(targetValue);
      return undefined;
    }

    // If animations are disabled, set value directly
    if (!gameSettings?.isAnimationsEnabled) {
      setDisplayValue(targetValue);
      return undefined;
    }

    const duration = 500; // Fixed duration for smoother animation
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic for smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 3);

      // Calculate current value
      const currentValue = startValue + (targetValue - startValue) * eased;
      setDisplayValue(parseFloat(currentValue.toFixed(2)));

      // Continue animation if not complete
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        frameRef.current = null;
        setDisplayValue(targetValue); // Ensure we end at exact target
      }
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };
  }, [gamePhase, resultValue]);

  useEffect(
    () => () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    },
    []
  );

  // Sync input values when props change (update calculated values)
  useEffect(() => {
    // Always sync targetMultiplier input when prop changes
    // Format to 2 decimal places for display
    const formatted = parseFloat(targetMultiplier.toFixed(2));
    setTargetMultiplierInput(String(formatted));
  }, [targetMultiplier]);

  useEffect(() => {
    // Always sync winChance input when prop changes
    if (winChance !== undefined && winChance !== null) {
      setWinChanceInput(String(winChance.toFixed(8)));
    }
  }, [winChance]);

  const didWin = useMemo(() => {
    if (typeof resultValue !== "number") return false;
    return resultValue >= targetMultiplier;
  }, [resultValue, targetMultiplier]);

  const valueTone = gamePhase === "result" ? (didWin ? styles.valuePositive : styles.valueNegative) : styles.valueNeutral;

  const tagTone = (() => {
    if (gamePhase !== "result") return styles.statusPending;
    return didWin ? styles.statusWin : styles.statusLose;
  })();

  const renderHistoryItem = (item) => {
    return `${item.multiplier.toFixed(2)}×`;
  };

  return (
    <div className={`${styles.board} w-full h-full flex p-6 relative`}>
      <div className={`${styles.historyWrapper}`}>
        <HistoryPanel
          history={history}
          maxItems={12}
          renderItem={renderHistoryItem}
          className={styles.historyPanelTop}
          containerClassName={styles.historyContainerTop}
        />
      </div>
      <div className="mainbx w-full h-full flex flex-col justify-between mt-16 lg:mt-0 gap-8 lg:gap-0">
        <div className={`${styles.multiplierDisplay} mt-0 h-full justify-center`}>
          <span className={classNames(styles.value, valueTone)}>{displayValue.toFixed(2)}×</span>
          <span className={styles.target}>{t("games.limbo.targetCashout")}: {targetMultiplier.toFixed(2)}×</span>

          <div className={styles.statusRow}>
            <span className={classNames(styles.statusTag, tagTone)}>{statusCopy[gamePhase]}</span>
          </div>
        </div>
        <div className={`${styles.inputsSection} limbo-features mt-0 p-2 md:p-8`}>
          <div className={`${styles.inputRow} flex-col w-full lg:flex-row md:items-center md:justify-between gap-6`}>
            {/* Target Multiplier */}
            <div className={`${styles.inputField} w-full`}>
              <label className={styles.inputLabel}>
                {t("games.limbo.targetMultiplier")}
              </label>
              <div className={`${styles.inputContainer} ${targetMultiplierError ? 'border-2 border-red-500' : ''}`}>
                <input
                  type="number"
                  min={MIN_MULTIPLIER}
                  max={MAX_MULTIPLIER}
                  step="0.01"
                  value={targetMultiplierInput}
                  placeholder={String(MIN_MULTIPLIER)}
                  onChange={(event) => {
                    const value = event.target.value;

                    // If empty, set to "0"
                    if (value === '' || value === '.') {
                      setTargetMultiplierInput('0');
                      onTargetMultiplierChange && onTargetMultiplierChange(0);
                      return;
                    }

                    setTargetMultiplierInput(value);
                    const numValue = Number(value);
                    if (!isNaN(numValue) && numValue > 0) {
                      // Update target multiplier - this will trigger winChance recalculation
                      onTargetMultiplierChange && onTargetMultiplierChange(numValue);
                      // Win chance will be updated via useEffect when winChance prop changes
                    }
                  }}
                  onBlur={(event) => {
                    const value = event.target.value;
                    if (value === '' || value === '.' || isNaN(Number(value)) || Number(value) <= 0) {
                      setTargetMultiplierInput('0');
                      onTargetMultiplierChange && onTargetMultiplierChange(0);
                    } else {
                      const numValue = Number(value);
                      onTargetMultiplierChange && onTargetMultiplierChange(numValue);
                    }
                  }}
                  disabled={disabled || isAutoBetting}
                  className={styles.input}
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!disabled && !isAutoBetting) {
                      setTargetMultiplierInput('0');
                      onTargetMultiplierChange && onTargetMultiplierChange(0);
                    }
                  }}
                  disabled={disabled || isAutoBetting}
                  className={styles.clearButton}
                  title="Clear"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Win Chance */}
            <div className={`${styles.inputField} w-full`}>
              <label className={styles.inputLabel}>
                {t("games.dice.winChance")}
                {showWinChanceTooltip && (
                  <div className={styles.tooltip}>
                    <span>Minimum is "{MIN_WIN_CHANCE}"</span>
                    <div className={styles.tooltipArrow}></div>
                  </div>
                )}
              </label>
              <div className={styles.inputContainer}>
                <input
                  type="number"
                  min={MIN_WIN_CHANCE}
                  max={MAX_WIN_CHANCE}
                  step="0.1"
                  value={winChanceInput}
                  placeholder={String(MIN_WIN_CHANCE)}
                  onChange={(event) => {
                    const value = event.target.value;
                    setWinChanceInput(value);

                    if (value === '' || value === '.') {
                      setShowWinChanceTooltip(true);
                      return;
                    }

                    setShowWinChanceTooltip(false);
                    const numValue = Number(value);
                    if (!isNaN(numValue) && numValue > 0) {
                      // Update win chance - this will trigger targetMultiplier recalculation
                      onWinChanceChange && onWinChanceChange(numValue);
                      // Target multiplier will be updated via useEffect when targetMultiplier prop changes
                    }
                  }}
                  onFocus={() => {
                    if (winChanceInput === '' || winChanceInput === String(MIN_WIN_CHANCE)) {
                      setShowWinChanceTooltip(true);
                    }
                  }}
                  onBlur={(event) => {
                    setShowWinChanceTooltip(false);
                    const value = event.target.value;
                    if (value === '' || value === '.' || isNaN(Number(value)) || Number(value) <= 0) {
                      // Recalculate from current target multiplier
                      const currentWinChance = calculateWinChance(targetMultiplier);
                      setWinChanceInput(String(currentWinChance.toFixed(8)));
                      onWinChanceChange && onWinChanceChange(currentWinChance);
                    } else {
                      const numValue = Number(value);
                      // Ensure we call the handler to update target multiplier
                      onWinChanceChange && onWinChanceChange(numValue);
                    }
                  }}
                  disabled={true}
                  className={styles.input}
                />
                <div className={styles.winChanceControls}>
                  {/* <button
                    type="button"
                    onClick={() => {
                      if (!disabled && winChance) {
                        const newValue = Math.min(MAX_WIN_CHANCE, winChance + 0.1);
                        setWinChanceInput(String(newValue.toFixed(8)));
                        onWinChanceChange && onWinChanceChange(newValue);
                      }
                    }}
                    disabled={disabled}
                    className={styles.arrowButton}
                    title="Increase"
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6 3V9M3 6H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!disabled && winChance) {
                        const newValue = Math.max(MIN_WIN_CHANCE, winChance - 0.1);
                        setWinChanceInput(String(newValue.toFixed(8)));
                        onWinChanceChange && onWinChanceChange(newValue);
                      }
                    }}
                    disabled={disabled}
                    className={styles.arrowButton}
                    title="Decrease"
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 6H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </button> */}
                  <span className={styles.percentSymbol}>%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

LimboGame.propTypes = {
  targetMultiplier: PropTypes.number.isRequired,
  resultValue: PropTypes.number,
  gamePhase: PropTypes.oneOf(["bet", "running", "result"]).isRequired,
  history: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      multiplier: PropTypes.number.isRequired,
      didWin: PropTypes.bool.isRequired,
    })
  ).isRequired,
  previousResult: PropTypes.number,
  onTargetMultiplierChange: PropTypes.func,
  winChance: PropTypes.number,
  onWinChanceChange: PropTypes.func,
  disabled: PropTypes.bool,
  targetMultiplierError: PropTypes.string,
  isAutoBetting: PropTypes.bool,
};

export default LimboGame;

