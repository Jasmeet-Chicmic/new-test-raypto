import React, { useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import classNames from "../../../../utils/classNames";
import styles from "./DiceGame.module.css";
import { DICE_LIMITS, GamePhase, calculateWinChance } from "./utils";
import IMAGES from "../../../../assets/images";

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
      <img src={IMAGES.DiceIcon} alt="Dice" className={styles.diceIcon} />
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
}) => {
  const sliderDisabled = gamePhase === GamePhase.RUNNING;
  const [animatedResult, setAnimatedResult] = useState(null);
  const animationFrameRef = useRef(null);

  useEffect(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }

    if (gamePhase === GamePhase.RESULT && typeof resultValue === "number") {
      const startValue = DICE_LIMITS.MIN_THRESHOLD;
      const target = resultValue;
      const duration = 800;
      const startTime = performance.now();

      const animate = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const value = startValue + (target - startValue) * progress;
        setAnimatedResult(parseFloat(value.toFixed(1)));
        if (progress < 1) {
          animationFrameRef.current = requestAnimationFrame(animate);
        } else {
          animationFrameRef.current = null;
        }
      };

      animationFrameRef.current = requestAnimationFrame(animate);
    } else {
      setAnimatedResult(null);
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };
  }, [gamePhase, resultValue]);

  const displayedResult = animatedResult ?? (gamePhase === GamePhase.RESULT ? resultValue : null);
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
    <div className={styles.board}>
      <div className={styles.scale}>
        <span>0</span>
        <span>25</span>
        <span>50</span>
        <span>75</span>
        <span>100</span>
      </div>

      <div className={styles.sliderWrapper}>
        <SliderResultMarker value={displayedResult} rangeValue={rangeValue} roll={roll} isAnimating={indicatorAnimating} />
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

      <div className={styles.inputsRow}>
        <div className={styles.inputCard}>
          <span className={styles.inputLabel}>Multiplier</span>
          <div className={styles.readonlyField}>{displayMultiplier}x</div>
        </div>
        <div className={styles.inputCard}>
          <span className={styles.inputLabel}>
            Roll {roll} ({rangeValue.toFixed(1)})
          </span>
          <div className={styles.readonlyField}>
            <input
              className={styles.numberField}
              type="number"
              value={rangeValue}
              min={DICE_LIMITS.MIN_THRESHOLD}
              max={DICE_LIMITS.MAX_THRESHOLD}
              step="0.1"
              disabled={sliderDisabled}
              onChange={(event) => onRangeChange(parseFloat(event.target.value))}
            />
            <button type="button" className={styles.switchButton} onClick={switchDirection} disabled={sliderDisabled}>
              ↕
            </button>
          </div>
        </div>
        <div className={styles.inputCard}>
          <span className={styles.inputLabel}>Win Chance</span>
          <div className={styles.readonlyField}>
            <span className={styles.winChanceValue}>{winChance.toFixed(2)} %</span>
          </div>
          <div className={styles.winChanceButtons}>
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
};

export default DiceGame;


