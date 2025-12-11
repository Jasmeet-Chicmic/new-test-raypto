import React, { useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import classNames from "../../../../utils/classNames";
import styles from "./DiceGame.module.css";
import { DICE_LIMITS, GamePhase, calculateWinChance } from "./utils";
import IMAGES from "../../../../assets/images";
import NumberInput from "../../../Common/Inputs/NumberInput";

const SliderResultMarker = ({ value, rangeValue, roll, isAnimating }) => {
  if (value === null || value === undefined) return null;

  const percentage = (value / DICE_LIMITS.MAX_THRESHOLD) * 100;
  const isWin = roll === "over" ? value > rangeValue : value < rangeValue;
  const markerClass = isWin ? styles.win : styles.lose;

  return (
    <div className={styles.resultMarker} style={{ left: `${percentage}%` }}>
      <div className={styles.resultValueContainer}>
        <span className={classNames(styles.resultValue, markerClass)}>{value.toFixed(2)}</span>
        <div className={styles.resultArrow} />
      </div>
      {/* <div className="moving-dice transition-colors duration-200 delay-200">
        <img src={IMAGES.DiceIcon} alt="Dice" className={styles.diceIcon} />
      </div> */}
    </div>
  );
};

SliderResultMarker.propTypes = {
  value: PropTypes.number,
  rangeValue: PropTypes.number.isRequired,
  roll: PropTypes.oneOf(["over", "under"]).isRequired,
  isAnimating: PropTypes.bool,
};

const DiceGame = ({
  multiplier,
  rangeValue,
  onRangeChange,
  roll,
  switchDirection,
  resultValue,
  gamePhase,
  onAnimationComplete,
  previousResult,
  onAnimationStateChange,
  isAutoBetting,
  rollValueError,
}) => {
  const sliderDisabled = gamePhase === GamePhase.RUNNING || isAutoBetting;
  const [animatedResult, setAnimatedResult] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const animationFrameRef = useRef(null);

  useEffect(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }

    if (gamePhase === GamePhase.RESULT && typeof resultValue === "number") {
      const startValue = previousResult ?? DICE_LIMITS.MIN_THRESHOLD;
      const target = resultValue;
      const duration = 200;
      const startTime = performance.now();
      setIsAnimating(true);
      if (onAnimationStateChange) {
        onAnimationStateChange(true);
      }

      const animate = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const value = startValue + (target - startValue) * progress;
        setAnimatedResult(parseFloat(value.toFixed(1)));
        if (progress < 1) {
          animationFrameRef.current = requestAnimationFrame(animate);
        } else {
          animationFrameRef.current = null;
          setIsAnimating(false);
          if (onAnimationStateChange) {
            onAnimationStateChange(false);
          }
          if (onAnimationComplete) {
            onAnimationComplete();
          }
        }
      };

      animationFrameRef.current = requestAnimationFrame(animate);
    } else if (gamePhase === GamePhase.RUNNING) {
      // Keep the dice at its current position during RUNNING phase
      // Don't clear animatedResult - let it stay at the previous position
      setIsAnimating(false);
      if (onAnimationStateChange) {
        onAnimationStateChange(false);
      }
    } else {
      // Only clear when going back to BET phase
      setAnimatedResult(null);
      setIsAnimating(false);
      if (onAnimationStateChange) {
        onAnimationStateChange(false);
      }
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };
  }, [gamePhase, resultValue, previousResult, onAnimationComplete, onAnimationStateChange]);

  const displayedResult = animatedResult ?? (gamePhase === GamePhase.RESULT ? resultValue : (gamePhase === GamePhase.RUNNING ? previousResult : null));
  const indicatorAnimating = Boolean(gamePhase === GamePhase.RESULT && animatedResult !== null && animatedResult !== resultValue);

  const displayMultiplier = useMemo(() => multiplier.toFixed(2), [multiplier]);
  const winChance = useMemo(() => calculateWinChance(rangeValue, roll), [rangeValue, roll]);

  // Handler to adjust win chance with buttons
  const handleWinChanceAdjust = (action) => {
    let newWinChance;

    switch (action) {
      case "min":
        newWinChance = 0.1; // Minimum win chance
        break;
      case "max":
        newWinChance = 99; // Maximum win chance
        break;
      case "decrease":
        newWinChance = Math.max(0.1, winChance - 5);
        break;
      case "increase":
        newWinChance = Math.min(99, winChance + 5);
        break;
      default:
        return;
    }

    // Convert win chance back to range value
    // For "over": winChance = ((99.9 - value) / 99.9) * 100
    // Solve for value: value = 99.9 - (winChance * 99.9 / 100)
    // For "under": winChance = (value / 99.9) * 100
    // Solve for value: value = (winChance * 99.9 / 100)

    let newValue;
    if (roll === "over") {
      newValue = DICE_LIMITS.MAX_THRESHOLD - (newWinChance * DICE_LIMITS.MAX_THRESHOLD / 100);
    } else {
      newValue = (newWinChance * DICE_LIMITS.MAX_THRESHOLD / 100);
    }

    onRangeChange(parseFloat(newValue.toFixed(1)));
  };

  return (
    <>
      <div className="dice-game-play w-full">
        <div className="dice-gameplay w-full min-h-[600px] flex justify-end flex-col gap-4 mt-auto">
          <div className="p-8 w-full">
            <div className="number-slider">
              <div className="diceslider-out p-2 px-5">
                <div className={styles.sliderWrapper}>
                  <div className="dice-results">
                    <SliderResultMarker className="dice-betresult" value={displayedResult} rangeValue={rangeValue} roll={roll} isAnimating={indicatorAnimating} />
                  </div>
                  <input
                    className={styles.slider}
                    type="range"
                    min={DICE_LIMITS.MIN_THRESHOLD}
                    max={DICE_LIMITS.MAX_THRESHOLD}
                    step={0.1}
                    value={rangeValue}
                    disabled={sliderDisabled}
                    onChange={(event) => onRangeChange(parseFloat(event.target.value))}
                  />
                </div>
              </div>
              <div className="flex justify-between items-center text-center mt-4">
                <div className={styles.scale}>
                  <span>0</span>
                  <span>25</span>
                  <span>50</span>
                  <span>75</span>
                  <span>100</span>
                </div>
              </div>
            </div>

            <div className="numbers-bx mt-8 p-2 md:p-8">
              <div class="number-bx-input flex flex-col gap-3 items-center">
                <div className="flex-row flex w-full gap-3">
                  <div className="w-1/2 d-flex gap-3">
                    <span className="game-input-label">Multiplier</span>
                    <div className="input-field-bg">{displayMultiplier}x</div>
                  </div>
                  <div className="w-1/2 d-flex gap-3">
                    <span className="game-input-label">
                      Roll {roll} (
                      {Number.isFinite(rangeValue) ? rangeValue.toFixed(1) : ""}
                      )
                    </span>
                    <div className={`input-field-bg flex justify-between items-center ${rollValueError ? 'border-2 border-red-500' : ''}`}>
                      <NumberInput
                        className={styles.numberField}
                        value={rangeValue}
                        // min={DICE_LIMITS.MIN_THRESHOLD}
                        max={DICE_LIMITS.MAX_THRESHOLD}
                        step="0.1"
                        disabled={sliderDisabled}
                        onChange={(event) => onRangeChange(parseFloat(event.target.value))}
                      />
                      {/* <button type="button" className={styles.switchButton} onClick={switchDirection} disabled={sliderDisabled}>
                        ↕
                      </button> */}
                      <div>%</div>
                    </div>
                  </div>
                </div>
                <div className="w-full">
                  <span className="game-input-label">Win Chance</span>
                  <div className="flex w-full items-center justify-between">
                    <div className="input-field-bg w-full flex items-center justify-between gap-3">
                      <div className="win-chance">
                        <span className={styles.winChanceValue}>{winChance.toFixed(2)} %</span>
                      </div>
                      <div className="winbuttons flex gap-2">
                        <button
                          type="button"
                          className={styles.adjustButton}
                          onClick={() => handleWinChanceAdjust("min")}
                          disabled={sliderDisabled}
                        >
                          Min
                        </button>
                        <button
                          type="button"
                          className={styles.adjustButton}
                          onClick={() => handleWinChanceAdjust("decrease")}
                          disabled={sliderDisabled}
                        >
                          -5
                        </button>
                        <button
                          type="button"
                          className={styles.adjustButton}
                          onClick={() => handleWinChanceAdjust("increase")}
                          disabled={sliderDisabled}
                        >
                          +5
                        </button>
                        <button
                          type="button"
                          className={styles.adjustButton}
                          onClick={() => handleWinChanceAdjust("max")}
                          disabled={sliderDisabled}
                        >
                          Max
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

DiceGame.propTypes = {
  multiplier: PropTypes.number.isRequired,
  rangeValue: PropTypes.number.isRequired,
  onRangeChange: PropTypes.func.isRequired,
  roll: PropTypes.oneOf(["over", "under"]).isRequired,
  switchDirection: PropTypes.func.isRequired,
  resultValue: PropTypes.number,
  gamePhase: PropTypes.string.isRequired,
  onAnimationComplete: PropTypes.func,
  previousResult: PropTypes.number,
  onAnimationStateChange: PropTypes.func,
  rollValueError: PropTypes.string,
};

export default DiceGame;


