import React, { useCallback, useMemo, useState, useRef, useEffect } from "react";
import { toast } from "react-toastify";
import classNames from "../../../../utils/classNames";
import LimboGame from "./LimboGame";
import LimboBetPanel from "./LimboBetPanel";
import styles from "./Limbo.module.css";
import { GameHeaderBar } from "../Mines/components";

const STARTING_BALANCE = 1000;
const DEFAULT_BET = 10;
const DEFAULT_TARGET = 2;
const MIN_MULTIPLIER = 1.01;
const MAX_MULTIPLIER = 100;
const MAX_HISTORY = 12;
const HOUSE_EDGE = 0.01; // 1% house edge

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

// Calculate win chance based on target multiplier
const calculateWinChance = (targetMultiplier) => {
  // Win chance = 100 / targetMultiplier
  if (!targetMultiplier || targetMultiplier <= 0) return 0;
  return 100 / targetMultiplier;
};

// Calculate target multiplier from win chance
const calculateTargetMultiplier = (winChance) => {
  // winChance = 100 / targetMultiplier
  // Solve for targetMultiplier: targetMultiplier = 100 / winChance
  if (!winChance || winChance <= 0) return MIN_MULTIPLIER;
  const calculated = 100 / winChance;
  return clamp(calculated, MIN_MULTIPLIER, MAX_MULTIPLIER);
};

const Limbo = () => {
  const [balance, setBalance] = useState(STARTING_BALANCE);
  const [betAmount, setBetAmount] = useState(DEFAULT_BET);
  const [targetMultiplier, setTargetMultiplier] = useState(DEFAULT_TARGET);
  const [gamePhase, setGamePhase] = useState(GamePhase.BET);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState("manual");
  const [previousResult, setPreviousResult] = useState(null);
  
  // Auto mode state
  const [autoBetCount, setAutoBetCount] = useState(0);
  const [stopProfitA, setStopProfitA] = useState(0);
  const [stopLossA, setStopLossA] = useState(0);
  const [onWinP, setOnWinP] = useState(0);
  const [onLossP, setOnLossP] = useState(0);
  const [profitA, setProfitA] = useState(0);
  const [lossA, setLossA] = useState(0);
  const [currency, setCurrency] = useState("BTC");
  const [isAutoBetting, setIsAutoBetting] = useState(false);
  const autoBetTimerRef = useRef(null);
  const autoRoundsRef = useRef(0);
  const isAutoModeActiveRef = useRef(false);
  const handlePlaceBetRef = useRef(null);
  const isUpdatingFromWinChanceRef = useRef(false); // Prevent circular updates

  const winChance = useMemo(() => {
    // If we're updating from Win Chance, don't recalculate
    if (isUpdatingFromWinChanceRef.current) {
      isUpdatingFromWinChanceRef.current = false;
      return calculateWinChance(targetMultiplier);
    }
    return calculateWinChance(targetMultiplier);
  }, [targetMultiplier]);

  const profitOnWin = useMemo(() => {
    if (!betAmount || betAmount <= 0 || !targetMultiplier) return 0;
    // Profit = (betAmount * targetMultiplier) - betAmount
    return parseFloat((betAmount * targetMultiplier - betAmount).toFixed(2));
  }, [betAmount, targetMultiplier]);

  const resetRound = useCallback(() => {
    setResult(null);
    setGamePhase(GamePhase.BET);
  }, []);

  const handleTargetMultiplierChange = useCallback((value) => {
    const numValue = Number(value);
    if (isNaN(numValue) || numValue <= 0) {
      setTargetMultiplier(MIN_MULTIPLIER);
      return;
    }
    const clamped = clamp(numValue, MIN_MULTIPLIER, MAX_MULTIPLIER);
    setTargetMultiplier(clamped);
    // Win Chance will automatically recalculate via useMemo
  }, []);

  const handleWinChanceChange = useCallback((value) => {
    // Calculate target multiplier from win chance
    const winChanceValue = Number(value);
    if (isNaN(winChanceValue) || winChanceValue <= 0 || winChanceValue > 100) {
      return;
    }
    
    // Clamp win chance between 0.1% and 99%
    const clampedWinChance = clamp(winChanceValue, 0.1, 99);
    const newTargetMultiplier = calculateTargetMultiplier(clampedWinChance);
    
    // Update target multiplier - this will trigger winChance recalculation
    // But we set the flag to prevent circular update
    isUpdatingFromWinChanceRef.current = true;
    setTargetMultiplier(newTargetMultiplier);
    
    // Reset flag after state update completes
    setTimeout(() => {
      isUpdatingFromWinChanceRef.current = false;
    }, 10);
  }, []);

  const stopAutoBet = useCallback(() => {
    isAutoModeActiveRef.current = false;
    setIsAutoBetting(false);
    if (autoBetTimerRef.current) {
      clearTimeout(autoBetTimerRef.current);
      autoBetTimerRef.current = null;
    }
    setProfitA(0);
    setLossA(0);
    autoRoundsRef.current = 0;
  }, []);

  const handleAutoModeResult = useCallback((didWin, payout) => {
    if (!isAutoModeActiveRef.current) return;

    // Update profit/loss tracking and check stop conditions
    let shouldStop = false;

    if (didWin) {
      setProfitA((prev) => {
        const next = prev + payout;
        if (stopProfitA > 0 && next >= stopProfitA) {
          shouldStop = true;
          return 0; // Reset
        }
        return next;
      });
    } else {
      setLossA((prev) => {
        const next = prev + betAmount;
        if (stopLossA > 0 && next >= stopLossA) {
          shouldStop = true;
          return 0; // Reset
        }
        return next;
      });
    }

    if (shouldStop) {
      setTimeout(() => stopAutoBet(), 100);
      return;
    }

    // Adjust bet amount based on On Win/On Loss
    if (didWin && onWinP > 0) {
      setBetAmount((prev) => {
        const increase = (prev * onWinP) / 100;
        return parseFloat((prev + increase).toFixed(8));
      });
    } else if (!didWin && onLossP > 0) {
      setBetAmount((prev) => {
        const increase = (prev * onLossP) / 100;
        return parseFloat((prev + increase).toFixed(8));
      });
    }

    // Check if we should continue (only if not infinity)
    if (autoRoundsRef.current !== Infinity && autoRoundsRef.current > 0) {
      autoRoundsRef.current -= 1;
      setAutoBetCount(autoRoundsRef.current); // Update displayed count
      if (autoRoundsRef.current === 0) {
        setTimeout(() => stopAutoBet(), 100);
        return;
      }
    }

    // Schedule next bet after animation completes
    autoBetTimerRef.current = setTimeout(() => {
      if (isAutoModeActiveRef.current && handlePlaceBetRef.current) {
        handlePlaceBetRef.current(true);
      }
    }, 1500); // Wait for animation to complete
  }, [stopProfitA, stopLossA, onWinP, onLossP, betAmount, stopAutoBet]);

  const placeBet = useCallback((isAutoMode = false) => {
    if (!betAmount || betAmount <= 0) {
      if (!isAutoMode) {
        toast.error("Enter a valid wager.");
      } else {
        stopAutoBet();
      }
      return false;
    }
    if (betAmount > balance) {
      if (!isAutoMode) {
        toast.error("Insufficient balance.");
      } else {
        stopAutoBet();
      }
      return false;
    }
    if (targetMultiplier < MIN_MULTIPLIER || targetMultiplier > MAX_MULTIPLIER) {
      if (!isAutoMode) {
        toast.error(`Multiplier must be between ${MIN_MULTIPLIER.toFixed(2)}× and ${MAX_MULTIPLIER.toFixed(2)}×`);
      } else {
        stopAutoBet();
      }
      return false;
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
      setPreviousResult(outcome);
      setGamePhase(GamePhase.RESULT);
      setHistory((prev) => {
        const entry = {
          id: createId(),
          multiplier: outcome,
          didWin,
        };
        return [entry, ...prev].slice(0, MAX_HISTORY);
      });

      // Handle auto mode logic
      if (isAutoMode) {
        handleAutoModeResult(didWin, payout);
      }
    }, 900);

    return true;
  }, [balance, betAmount, targetMultiplier, handleAutoModeResult, stopAutoBet]);

  // Store placeBet in ref to avoid circular dependency
  useEffect(() => {
    handlePlaceBetRef.current = placeBet;
  }, [placeBet]);

  const startAutoBet = useCallback(() => {
    if (isAutoModeActiveRef.current) {
      // Already running, do nothing
      return;
    }

    if (!betAmount || betAmount <= 0) {
      toast.error("Enter a valid wager.");
      return;
    }
    if (betAmount > balance) {
      toast.error("Insufficient balance.");
      return;
    }

    isAutoModeActiveRef.current = true;
    setIsAutoBetting(true);
    autoRoundsRef.current = autoBetCount === 0 ? Infinity : autoBetCount; // 0 means infinity
    setProfitA(0);
    setLossA(0);
    placeBet(true); // Start the first bet
  }, [autoBetCount, betAmount, balance, placeBet]);

  const resetGame = useCallback(() => {
    if (isAutoModeActiveRef.current) {
      // In auto mode, just trigger next bet
      placeBet(true);
    } else {
      setGamePhase(GamePhase.BET);
      setResult(null);
      // Don't reset previousResult - keep it so animation continues from last position
      placeBet();
    }
  }, [placeBet]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (autoBetTimerRef.current) {
        clearTimeout(autoBetTimerRef.current);
      }
    };
  }, []);

  const statusDescription = useMemo(() => {
    if (gamePhase === GamePhase.RUNNING) return "Round in progress. Multiplier climbing...";
    if (gamePhase === GamePhase.RESULT) {
      return result?.didWin ? "Great hit! Try pressing your luck again." : "Missed this time. Adjust the risk and try again.";
    }
    return "Choose a bet amount and target multiplier to start.";
  }, [gamePhase, result]);

  return (
    <section className={styles.page}>
      <div className={styles.layout}>
        <div className="flex gap-6 w-full flex-col-reverse lg:flex-row max-w-[400px] mx-auto md:max-w-none justify-center game-area mb-8 md:mb-0">
          <div className="limbo-bet-box lg:max-w-[363px] w-full p-6 flex-shrink-0 game-settings">
            <LimboBetPanel
              activeTab={activeTab}
              onTabChange={(tab) => {
                setActiveTab(tab);
                if (tab === "manual" && isAutoModeActiveRef.current) {
                  stopAutoBet(); // Stop auto bet if switching to manual
                }
              }}
              betAmount={betAmount}
              onBetAmountChange={setBetAmount}
              targetMultiplier={targetMultiplier}
              onTargetMultiplierChange={handleTargetMultiplierChange}
              winChance={winChance}
              onWinChanceChange={handleWinChanceChange}
              profitOnWin={profitOnWin}
              maxWin={1000000}
              onBet={activeTab === "auto" ? (isAutoBetting ? stopAutoBet : startAutoBet) : (gamePhase === GamePhase.RESULT ? resetGame : placeBet)}
              disabled={gamePhase === GamePhase.RUNNING}
              autoBetCount={autoBetCount}
              onAutoBetCountChange={setAutoBetCount}
              onWinP={onWinP}
              onOnWinPChange={setOnWinP}
              onLossP={onLossP}
              onOnLossPChange={setOnLossP}
              stopProfitA={stopProfitA}
              onStopProfitAChange={setStopProfitA}
              stopLossA={stopLossA}
              onStopLossAChange={setStopLossA}
              currency={currency}
              onCurrencyChange={setCurrency}
              isAutoBetting={isAutoBetting}
            />
          </div>

          <div className="limbo-gameplay flex flex-col items-start w-full playgame-container relative">
            <LimboGame
              targetMultiplier={targetMultiplier}
              resultValue={result?.multiplier ?? null}
              gamePhase={gamePhase}
              history={history}
              previousResult={previousResult}
              onTargetMultiplierChange={handleTargetMultiplierChange}
              winChance={winChance}
              disabled={gamePhase === GamePhase.RUNNING}
            />
          </div>
        </div>
      </div>
      <GameHeaderBar></GameHeaderBar>
      {/* <div className={styles.resultBanner}>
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
      </div> */}
    </section>
  );
};

export default Limbo;
