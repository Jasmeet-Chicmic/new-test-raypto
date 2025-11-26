import React, { useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import classNames from "../../../../utils/classNames";
import styles from "./LimboGame.module.css";

const statusCopy = {
  bet: "Awaiting bet",
  running: "Round in progress",
  result: "Round complete",
};

const LimboGame = ({ targetMultiplier, resultValue, gamePhase, history }) => {
  const [displayValue, setDisplayValue] = useState(1);
  const frameRef = useRef(null);

  useEffect(() => {
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }

    if (gamePhase === "running") {
      setDisplayValue(1);
      return undefined;
    }

    if (gamePhase !== "result" || typeof resultValue !== "number") {
      return undefined;
    }

    const startValue = 1;
    const targetValue = Math.max(resultValue, 1);
    const duration = Math.min(1600, Math.max(600, targetValue * 90));
    const startedAt = performance.now();

    const animate = (now) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = startValue + (targetValue - startValue) * eased;
      setDisplayValue(parseFloat(value.toFixed(2)));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        frameRef.current = null;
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

  const didWin = useMemo(() => {
    if (typeof resultValue !== "number") return false;
    return resultValue >= targetMultiplier;
  }, [resultValue, targetMultiplier]);

  const valueTone = gamePhase === "result" ? (didWin ? styles.valuePositive : styles.valueNegative) : styles.valueNeutral;

  const tagTone = (() => {
    if (gamePhase !== "result") return styles.statusPending;
    return didWin ? styles.statusWin : styles.statusLose;
  })();

  return (
    <div className={styles.board}>
      <div className={styles.multiplierDisplay}>
        <span className={classNames(styles.value, valueTone)}>{displayValue.toFixed(2)}×</span>
        <span className={styles.target}>Target cashout: {targetMultiplier.toFixed(2)}×</span>

        <div className={styles.statusRow}>
          <span className={classNames(styles.statusTag, tagTone)}>{statusCopy[gamePhase]}</span>
        </div>
      </div>

      <div className={styles.history}>
        <div className={styles.historyHeader}>
          <span>Recent rounds</span>
          <span>{history.length ? `${history.length} shown` : "—"}</span>
        </div>
        {history.length ? (
          <ul className={styles.historyList}>
            {history.map((item) => (
              <li
                key={item.id}
                className={classNames(styles.historyItem, item.didWin ? styles.historyWin : styles.historyLose)}
              >
                {item.multiplier.toFixed(2)}×
              </li>
            ))}
          </ul>
        ) : (
          <span className={styles.historyEmpty}>No rounds yet. Place a bet to begin.</span>
        )}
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
};

export default LimboGame;

