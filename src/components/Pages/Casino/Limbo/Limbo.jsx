import React, { useCallback, useMemo, useState } from "react";
import { toast } from "react-toastify";
import classNames from "../../../../utils/classNames";
import LimboGame from "./LimboGame";
import styles from "./Limbo.module.css";

const STARTING_BALANCE = 1000;
const DEFAULT_BET = 10;
const DEFAULT_TARGET = 2;
const MIN_MULTIPLIER = 1.01;
const MAX_MULTIPLIER = 100;
const MAX_HISTORY = 12;

const GamePhase = {
  BET: "bet",
  RUNNING: "running",
  RESULT: "result",
};

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const createId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const rollMultiplier = () => {
  const crashFactor = -Math.log(1 - Math.random());
  const scaled = 1 + crashFactor * 1.4;
  return parseFloat(Math.min(scaled, MAX_MULTIPLIER).toFixed(2));
};

const Limbo = () => {
  const [balance, setBalance] = useState(STARTING_BALANCE);
  const [betAmount, setBetAmount] = useState(DEFAULT_BET);
  const [targetMultiplier, setTargetMultiplier] = useState(DEFAULT_TARGET);
  const [gamePhase, setGamePhase] = useState(GamePhase.BET);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  const resetRound = useCallback(() => {
    setResult(null);
    setGamePhase(GamePhase.BET);
  }, []);

  const handleBetChange = useCallback((event) => {
    const value = Number(event.target.value);
    setBetAmount(value > 0 ? value : 0);
  }, []);

  const handleMultiplierChange = useCallback((event) => {
    const value = Number(event.target.value);
    setTargetMultiplier(clamp(value || MIN_MULTIPLIER, MIN_MULTIPLIER, MAX_MULTIPLIER));
  }, []);

  const placeBet = useCallback(() => {
    if (!betAmount || betAmount <= 0) {
      toast.error("Enter a valid wager.");
      return;
    }
    if (betAmount > balance) {
      toast.error("Insufficient balance.");
      return;
    }
    if (targetMultiplier < MIN_MULTIPLIER || targetMultiplier > MAX_MULTIPLIER) {
      toast.error(`Multiplier must be between ${MIN_MULTIPLIER.toFixed(2)}× and ${MAX_MULTIPLIER.toFixed(2)}×`);
      return;
    }

    setGamePhase(GamePhase.RUNNING);
    setBalance((prev) => prev - betAmount);

    const outcome = rollMultiplier();
    const didWin = outcome >= targetMultiplier;
    const payout = didWin ? parseFloat((betAmount * targetMultiplier).toFixed(2)) : 0;

    setTimeout(() => {
      setBalance((prev) => prev + payout);
      const roundResult = {
        multiplier: outcome,
        didWin,
        payout,
        wager: betAmount,
      };
      setResult(roundResult);
      setGamePhase(GamePhase.RESULT);
      setHistory((prev) => {
        const entry = {
          id: createId(),
          multiplier: outcome,
          didWin,
        };
        return [entry, ...prev].slice(0, MAX_HISTORY);
      });
    }, 900);
  }, [balance, betAmount, targetMultiplier]);

  const statusDescription = useMemo(() => {
    if (gamePhase === GamePhase.RUNNING) return "Round in progress. Multiplier climbing...";
    if (gamePhase === GamePhase.RESULT) {
      return result?.didWin ? "Great hit! Try pressing your luck again." : "Missed this time. Adjust the risk and try again.";
    }
    return "Choose a bet amount and target multiplier to start.";
  }, [gamePhase, result]);

  const primaryButtonLabel = useMemo(() => (gamePhase === GamePhase.RESULT ? "Play Again" : "Place Bet"), [gamePhase]);

  return (
    <section className={styles.page}>
      <div className={styles.layout}>
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span>Bankroll</span>
            <span
              className={classNames(
                styles.statusPill,
                gamePhase === GamePhase.RUNNING
                  ? styles.statusRunning
                  : gamePhase === GamePhase.RESULT
                    ? styles.statusResult
                    : styles.statusReady
              )}
            >
              {gamePhase.toUpperCase()}
            </span>
          </div>

          <div className={styles.summaryCard}>
            <span className={styles.helperText}>Available Credits</span>
            <strong className={styles.summaryValue}>{balance.toFixed(2)}</strong>
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="limboBet">
              Bet amount
            </label>
            <input
              id="limboBet"
              type="number"
              min="0"
              step="1"
              value={betAmount}
              onChange={handleBetChange}
              className={styles.betInput}
              disabled={gamePhase === GamePhase.RUNNING}
            />
            <span className={styles.helperText}>Adjust your stake before starting the round.</span>
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="limboMultiplier">
              Target multiplier
            </label>
            <input
              id="limboMultiplier"
              type="number"
              min={MIN_MULTIPLIER}
              max={MAX_MULTIPLIER}
              step="0.01"
              value={targetMultiplier}
              onChange={handleMultiplierChange}
              className={styles.betInput}
              disabled={gamePhase === GamePhase.RUNNING}
            />
            <span className={styles.helperText}>Higher multipliers mean higher risk but bigger payouts.</span>
          </div>

          <button
            type="button"
            className={styles.primaryButton}
            onClick={gamePhase === GamePhase.RESULT ? resetRound : placeBet}
            disabled={gamePhase === GamePhase.RUNNING}
          >
            {primaryButtonLabel}
          </button>
        </div>

        <LimboGame
          targetMultiplier={targetMultiplier}
          resultValue={result?.multiplier ?? null}
          gamePhase={gamePhase}
          history={history}
        />
      </div>

      <div className={styles.resultBanner}>
        <div className={styles.resultMeta}>
          <span>Status</span>
          <strong
            className={classNames(
              gamePhase === GamePhase.RUNNING
                ? styles.statusRunning
                : gamePhase === GamePhase.RESULT
                  ? styles.statusResult
                  : styles.statusReady
            )}
          >
            {gamePhase.toUpperCase()}
          </strong>
        </div>

        <div className={styles.resultMeta}>
          <span>Outcome</span>
          <strong className={result?.didWin ? styles.resultPositive : styles.resultNegative}>
            {result
              ? `${result.multiplier.toFixed(2)}× (${
                  result.didWin ? `+${(result.payout - result.wager).toFixed(2)}` : `-${result.wager.toFixed(2)}`
                })`
              : "—"}
          </strong>
        </div>

        <div className={styles.resultMeta}>
          <span>Target</span>
          <strong>{targetMultiplier.toFixed(2)}×</strong>
        </div>

        <p className={styles.fairNotice}>{statusDescription}</p>
      </div>

      <div className={styles.infoGrid}>
        <div className={styles.infoCard}>
          <span className={styles.infoCardTitle}>House edge</span>
          <strong className={styles.summaryValue}>1%</strong>
          <p className={styles.infoDescription}>An original Limbo experience with transparent odds and instant rounds.</p>
        </div>
        <div className={styles.infoCard}>
          <span className={styles.infoCardTitle}>How to play</span>
          <p className={styles.infoDescription}>
            Set a multiplier, place your bet, and watch the crash point climb. Hit your target before it busts to win.
          </p>
        </div>
        <div className={styles.infoCard}>
          <span className={styles.infoCardTitle}>Responsible play</span>
          <p className={styles.infoDescription}>Keep bets within your budget and tweak multipliers to match your risk profile.</p>
        </div>
      </div>
    </section>
  );
};

export default Limbo;

