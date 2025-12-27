import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";
import classNames from "../../../../utils/classNames";
import styles from "./DiceGame.module.css";
import { DICE_LIMITS, GamePhase, calculateWinChance } from "./utils";
import IMAGES from "../../../../assets/images";
import NumberInput from "../../../Common/Inputs/NumberInput";
import { selectGameSettings } from "../../../../store/slices/gameSettingsSlice";
import { useAppSelector } from "../../../../store/hooks";
import { GAME_TYPES } from "../../../../constants/constants";


// Win chance adjustment actions
const WIN_CHANCE_ACTIONS = {
  MIN: "min",
  MAX: "max",
  DECREASE: "decrease",
  INCREASE: "increase",
};

const SliderResultMarker = ({ value, rangeValue, roll, isAnimating }) => {
  if (value === null || value === undefined) return null;


  const percentage = (value);
  const isWin = roll === "over" ? value > rangeValue : value < rangeValue;
  const markerClass = isWin ? styles.win : styles.lose;

  return (
    <div className={styles.resultMarker} style={{ left: `${percentage}%` }}>
      <div className={styles.resultValueContainer}>
        <span className={classNames(styles.resultValue, markerClass)}>{value.toFixed(2)}</span>
        <div className={styles.resultArrow} />
      </div>
      {/* <div className="moving-dice transition-colors duration-200 delay-200">
        <img loading="lazy" src={IMAGES.DiceIcon} alt="Dice" className={styles.diceIcon} />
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
  const gameSettings = useAppSelector((state) => selectGameSettings(state, GAME_TYPES.DICE));
  const { t } = useTranslation();

  useEffect(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }

    if (gamePhase === GamePhase.RESULT && typeof resultValue === "number") {
      if (!gameSettings?.isAnimationsEnabled) {
        setAnimatedResult(resultValue);
        animationFrameRef.current = null;
        setIsAnimating(false);
        if (onAnimationStateChange) {
          onAnimationStateChange(false);
        }
        if (onAnimationComplete) {
          onAnimationComplete();
        }
        return;
      };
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
        setAnimatedResult(parseFloat(value.toFixed(2)));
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
  const getDisplayedResult = useCallback(() => {
    if (animatedResult !== null && animatedResult !== undefined) {
      return animatedResult;
    }

    if (gamePhase === GamePhase.RESULT) {
      return resultValue;
    }

    if (gamePhase === GamePhase.RUNNING) {
      return 0;
    }

    return null;
  }, [animatedResult, gamePhase, resultValue]);
  const displayedResult = getDisplayedResult();
  const indicatorAnimating = Boolean(gamePhase === GamePhase.RESULT && animatedResult !== null && animatedResult !== resultValue);

  const displayMultiplier = useMemo(() => multiplier.toFixed(2), [multiplier]);
  const winChance = useMemo(() => calculateWinChance(rangeValue, roll), [rangeValue, roll]);

  // Handler to adjust win chance with buttons
  // Win chance ranges from DICE_LIMITS.MIN_THRESHOLD (2%) to DICE_LIMITS.MAX_THRESHOLD (98%)
  const handleWinChanceAdjust = (action) => {
    let newWinChance;

    switch (action) {
      case WIN_CHANCE_ACTIONS.MIN:
        newWinChance = DICE_LIMITS.MIN_THRESHOLD; // Minimum win chance (2%)
        break;
      case WIN_CHANCE_ACTIONS.MAX:
        newWinChance = DICE_LIMITS.MAX_THRESHOLD; // Maximum win chance (98%)
        break;
      case WIN_CHANCE_ACTIONS.DECREASE:
        newWinChance = Math.max(DICE_LIMITS.MIN_THRESHOLD, winChance - 5);
        break;
      case WIN_CHANCE_ACTIONS.INCREASE:
        newWinChance = Math.min(DICE_LIMITS.MAX_THRESHOLD, winChance + 5);
        break;
      default:
        return;
    }

    // Convert win chance back to range value
    // For "over": winChance = 100 - value, so value = 100 - winChance
    // For "under": winChance = value
    let newValue;
    if (roll === "over") {
      newValue = 100 - newWinChance;
    } else {
      newValue = newWinChance;
    }

    onRangeChange(parseFloat(newValue.toFixed(1)));
  };

  // Handler for slider change - clamps value to valid range
  const handleSliderChange = (event) => {
    const rawValue = parseFloat(event.target.value);
    // Clamp the value between DICE_LIMITS.MIN_THRESHOLD and DICE_LIMITS.MAX_THRESHOLD
    const clampedValue = Math.min(Math.max(rawValue, DICE_LIMITS.MIN_THRESHOLD), DICE_LIMITS.MAX_THRESHOLD);
    onRangeChange(clampedValue);
  };

  return (
    <>
      <div className="dice-game-play w-full">
        <div className="dice-gameplay w-full min-h-[600px] flex justify-end flex-col gap-4 mt-auto">
          <div className="p-4 lg:p-8 w-full">
            <div className="number-slider">
              <div className="diceslider-out p-2 px-5">
                <div className={styles.sliderWrapper}>
                  <div className="dice-results">
                    <SliderResultMarker className="dice-betresult" value={displayedResult} rangeValue={rangeValue} roll={roll} isAnimating={indicatorAnimating} />
                  </div>
                  <input
                    className={styles.slider}
                    type="range"
                    min={0}
                    max={100}
                    step={0.1}
                    value={rangeValue}
                    disabled={sliderDisabled}
                    onChange={handleSliderChange}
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
                    <span className="game-input-label">{t("games.dice.multiplier")}</span>
                    <div className="input-field-bg">{displayMultiplier}x</div>
                  </div>
                  <div className="w-1/2 d-flex gap-3">
                    <span className="game-input-label">
                      {t("games.dice.roll")} {roll}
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
                  <span className="game-input-label">{t("games.dice.winChance")}</span>
                  <div className="flex w-full items-center justify-between">
                    <div className="input-field-bg w-full flex items-center justify-between gap-3">
                      <div className="win-chance">
                        <span className={styles.winChanceValue}>{winChance.toFixed(2)} %</span>
                      </div>
                      <div className="winbuttons flex gap-2">
                        <button
                          type="button"
                          className={styles.adjustButton}
                          onClick={() => handleWinChanceAdjust(WIN_CHANCE_ACTIONS.MIN)}
                          disabled={sliderDisabled}
                        >
                          {t("games.common.min")}
                        </button>
                        <button
                          type="button"
                          className={styles.adjustButton}
                          onClick={() => handleWinChanceAdjust(WIN_CHANCE_ACTIONS.DECREASE)}
                          disabled={sliderDisabled}
                        >
                          -5
                        </button>
                        <button
                          type="button"
                          className={styles.adjustButton}
                          onClick={() => handleWinChanceAdjust(WIN_CHANCE_ACTIONS.INCREASE)}
                          disabled={sliderDisabled}
                        >
                          +5
                        </button>
                        <button
                          type="button"
                          className={styles.adjustButton}
                          onClick={() => handleWinChanceAdjust(WIN_CHANCE_ACTIONS.MAX)}
                          disabled={sliderDisabled}
                        >
                          {t("games.common.max")}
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


