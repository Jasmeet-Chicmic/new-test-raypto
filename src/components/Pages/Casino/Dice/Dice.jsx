import React, { useCallback, useMemo, useState, useRef, useEffect } from "react";
import { toast } from "react-toastify";
import DiceGame from "./DiceGame";
import styles from "./Dice.module.css";
import { GamePhase, calculateMultiplier, clamp, rollDiceValue, DICE_LIMITS } from "./utils";
import classNames from "../../../../utils/classNames";
import { GameHeaderBar } from "../Mines/components";
import DiceBetPanel from "./DiceBetPanel";
import DiceHistoryPanel from "./DiceHistoryPanel";
import useGameSound from "../../../../hooks/useGameSound";
import clickSound from "../../../../assets/sounds/keno/click.wav";
import dingSound from "../../../../assets/sounds/keno/ding.wav";
import bellSound from "../../../../assets/sounds/keno/bell.wav";

const STARTING_BALANCE = 1000;

const Dice = () => {
  // Initialize game sounds
  const { playSound } = useGameSound({
    roll: clickSound,
    win: dingSound,
    lose: bellSound,
  });

  const [balance, setBalance] = useState(STARTING_BALANCE);
  const [betAmount, setBetAmount] = useState(10);
  const [rangeValue, setRangeValue] = useState(50);
  const [direction, setDirection] = useState("over");
  const [gamePhase, setGamePhase] = useState(GamePhase.BET);
  const [result, setResult] = useState(null);
  const [activeTab, setActiveTab] = useState("manual");
  const [gameHistory, setGameHistory] = useState([]);
  const historyIdRef = useRef(0);
  const roundIdRef = useRef(0);
  const recordedRoundRef = useRef(null);
  const lastSliderSoundRef = useRef(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const previousResultRef = useRef(null);

  const multiplier = useMemo(() => {
    const predictedRange = direction === "over" ? "greater" : "less";
    return calculateMultiplier(rangeValue, predictedRange);
  }, [direction, rangeValue]);

  const handleRangeChange = useCallback((value) => {
    const nextValue = clamp(value, DICE_LIMITS.MIN_THRESHOLD, DICE_LIMITS.MAX_THRESHOLD);
    setRangeValue(nextValue);
    setGamePhase((prev) => (prev === GamePhase.RESULT ? GamePhase.BET : prev));

    // Throttle slider sound to prevent audio spam (play at most once every 100ms)
    const now = Date.now();
    if (now - lastSliderSoundRef.current > 100) {
      playSound("roll");
      lastSliderSoundRef.current = now;
    }
  }, [playSound]);

  const switchDirection = useCallback(() => {
    setDirection((prev) => (prev === "over" ? "under" : "over"));
    setGamePhase(GamePhase.BET);
  }, []);
  const handleRoll = useCallback(() => {
    if (!betAmount || betAmount <= 0) {
      toast.error("Enter a valid wager.");
      return;
    }
    if (betAmount > balance) {
      toast.error("Insufficient balance.");
      return;
    }

    setGamePhase(GamePhase.RUNNING);
    setBalance((prev) => prev - betAmount);

    // Play roll sound
    playSound("roll");

    const rolled = rollDiceValue();
    const roundId = roundIdRef.current + 1;
    roundIdRef.current = roundId;
    const didWin = direction === "over" ? rolled > rangeValue : rolled < rangeValue;
    const payout = didWin ? parseFloat((betAmount * multiplier).toFixed(2)) : 0;

    setTimeout(() => {
      setBalance((prev) => prev + payout);
      const gameResult = {
        value: rolled,
        payout,
        didWin,
        roundId,
      };
      setResult(gameResult);
      setGamePhase(GamePhase.RESULT);

      // Play win or lose sound after result is shown
      playSound(didWin ? "win" : "lose");
    }, 900);
  }, [balance, betAmount, direction, multiplier, rangeValue, playSound]);
  const resetGame = useCallback(() => {
    setGamePhase(GamePhase.BET);
    setResult(null);
    // Don't reset previousResultRef - keep it so animation continues from last position
    handleRoll();
  }, [handleRoll]);

  const handleBetChange = useCallback((event) => {
    const value = Number(event.target.value);
    setBetAmount(value > 0 ? value : 0);
  }, []);

 

  const handleAnimationComplete = useCallback(() => {
    if (!result || typeof result.value !== "number") return;
    if (recordedRoundRef.current === result.roundId) return;

    const historyEntry = {
      id: historyIdRef.current++,
      value: result.value,
      didWin: result.didWin,
    };
    recordedRoundRef.current = result.roundId;
    setGameHistory((prev) => [...prev, historyEntry].slice(-20));
    previousResultRef.current = result.value;
  }, [result]);

  const handleAnimationStateChange = useCallback((animating) => {
    setIsAnimating(animating);
  }, []);

  useEffect(() => {
    if (gamePhase !== GamePhase.RESULT) {
      recordedRoundRef.current = null;
    }
  }, [gamePhase]);

  const statusDescription = useMemo(() => {
    if (gamePhase === GamePhase.RUNNING) return "Rolling in progress";
    if (gamePhase === GamePhase.RESULT) return result?.didWin ? "Winning roll" : "Better luck next time";
    return "Place a bet to start a new round";
  }, [gamePhase, result]);

  const primaryButtonLabel = useMemo(() => {
    if (gamePhase === GamePhase.RESULT) return "Play Again";
    return "Place Bet";
  }, [gamePhase]);

  const profitOnWin = useMemo(() => {
    return betAmount > 0 ? betAmount * (multiplier - 1) : 0;
  }, [betAmount, multiplier]);

  return (
    <section className={styles.page}>
      <div className="mines-wrapper rounded-[6px] my-8">
        <div className="max-w-[400px] mx-auto md:max-w-none w-full justify-center game-area mb-8 md:mb-0 md:p-8 game-outer">
          {/* <div className={styles.panel}>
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
              <label className={styles.label} htmlFor="betAmount">
                Bet amount
              </label>
              <input
                id="betAmount"
                type="number"
                min="0"
                step="1"
                value={betAmount}
                onChange={handleBetChange}
                className={styles.betInput}
                disabled={gamePhase === GamePhase.RUNNING}
              />
              <span className={styles.helperText}>Adjust your stake before rolling the dice.</span>
            </div>
            <button
              type="button"
              className={styles.primaryButton}
              onClick={gamePhase === GamePhase.RESULT ? resetGame : handleRoll}
              disabled={gamePhase === GamePhase.RUNNING}
            >
              {primaryButtonLabel}
            </button>
            </div> */}
          <div className="flex gap-6 w-full flex-col-reverse lg:flex-row max-w-[400px] mx-auto md:max-w-none justify-center game-area mb-8 md:mb-0">
            <div className="dice-bet-box lg:max-w-[363px] w-full p-6 flex-shrink-0 game-settings">
              <DiceBetPanel
                activeTab={activeTab}
                onTabChange={setActiveTab}
                betAmount={betAmount}
                onBetAmountChange={setBetAmount}
                profitOnWin={profitOnWin}
                maxWin={1000000}
                onBet={gamePhase === GamePhase.RESULT ? resetGame : handleRoll}
                disabled={gamePhase === GamePhase.RUNNING || isAnimating}
              />
            </div>
            <div className="dice-gameplay flex flex-col items-start w-full playgame-container relative overflow-hidden">
              <DiceHistoryPanel history={gameHistory} maxItems={8} />
              <div className="your-rolled">
                <p className="uppercase font-extrabold text-2xl text-white/10">
                  You Rolled
                </p>
              </div>
              <DiceGame
                multiplier={multiplier}
                rangeValue={rangeValue}
                onRangeChange={handleRangeChange}
                roll={direction}
                switchDirection={switchDirection}
                resultValue={result?.value ?? null}
                gamePhase={gamePhase}
                onAnimationComplete={handleAnimationComplete}
                previousResult={previousResultRef.current}
                onAnimationStateChange={handleAnimationStateChange}
              />
              <div class="rotate-bg"></div>
            </div>
          </div>
          {/* 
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
              {result ? `${result.value} (${result.didWin ? "Win +" + result.payout.toFixed(2) : "Loss"})` : "—"}
            </strong>
          </div>
          <div className={styles.resultMeta}>
            <span>Multiplier</span>
            <strong>{multiplier.toFixed(2)}x</strong>
          </div>
          <p className={styles.fairNotice}>{statusDescription}</p>
        </div>

        <div className={styles.infoGrid}>
          <div className={styles.infoCard}>
            <span className={styles.infoCardTitle}>House edge</span>
            <strong className={styles.summaryValue}>1%</strong>
            <p className={styles.infoDescription}>Provably fair dice with transparent odds and adjustable risk.</p>
          </div>
          <div className={styles.infoCard}>
            <span className={styles.infoCardTitle}>How to play</span>
            <p className={styles.infoDescription}>
              Choose a target roll, pick over or under, set your stake, then roll. Adjust your risk to chase higher multipliers.
            </p>
          </div>
          <div className={styles.infoCard}>
            <span className={styles.infoCardTitle}>Responsible play</span>
            <p className={styles.infoDescription}>
              Stick to a budget and reset the round any time you want to re-evaluate your bet strategy.
            </p>
          </div>
        </div> */}
        </div>
        <GameHeaderBar></GameHeaderBar>
      </div>
    </section>
  );
};

export default Dice;


