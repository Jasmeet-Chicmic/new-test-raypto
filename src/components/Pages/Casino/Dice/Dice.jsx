import React, { useCallback, useMemo, useState, useRef, useEffect } from "react";
import { toast } from "react-toastify";
import DiceGame from "./DiceGame";
import styles from "./Dice.module.css";
import { GamePhase, DICE_LIMITS, calculateProfitOnWin, calculateMultiplierForDice } from "./utils";
import { GameHeaderBar } from "../Mines/components";
import DiceBetPanel from "./DiceBetPanel";
import DiceHistoryPanel from "./DiceHistoryPanel";
import useGameSound from "../../../../hooks/useGameSound";
import { diceFairnessContent } from "./fairnessContent";

import clickSound from "../../../../assets/sounds/keno/click.wav";
import dingSound from "../../../../assets/sounds/keno/ding.wav";
import bellSound from "../../../../assets/sounds/keno/bell.wav";
import useSocket from "../../../../context/SocketContext";
import GameStatsAccordion from "../../../Common/GameStatsAccordion/GameStatsAccordion";
import { DICE_GAME_STATE_CONFIG } from "./constants";
import { useAppSelector } from "../../../../store/hooks";
import { TOAST_CONFIG, GAME_TYPES } from "../../../../constants/constants";
import GameInfoModal from "../../../Common/GameInfoModal";

const STARTING_BALANCE = 1000;

// Socket event names
const SOCKET_EVENTS = {
  DICE_START_MANUAL: "diceStartManual",
  DICE_START_AUTO: "diceStartAuto",
  DICE_AUTO_GAME_STOPPED: "diceAutoGameStopped",
  DICE_AUTO_GAME_UPDATED: "diceAutoGameUpdated",
  DICE_AUTO_GAME_ROUND_COMPLETE: "autoGameRoundComplete",
};

// Action constants
const ON_WIN_ACTIONS = {
  RESET: 1,
  INCREASE: 2,
};

const ON_LOSS_ACTIONS = {
  RESET: 1,
  INCREASE: 2,
};

const AUTO_GAME_STATUS = {
  PENDING: 1,
  IN_PROGRESS: 2,
  FINISHED: 3,
  STOPPED: 4,
  WALLET_RAN_OUT: 5,
};

const Dice = () => {
  const { socket } = useSocket();
  const { isLoggedIn } = useAppSelector((state) => state.ui);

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
  const [rollValueError, setRollValueError] = useState("");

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
  const currentAutoGameIdRef = useRef(null);

  // Game Info Modal state
  const [isGameInfoOpen, setIsGameInfoOpen] = useState(false);

  const multiplier = useMemo(() => {
    const predictedRange = direction === "over" ? "greater" : "less";
    return calculateMultiplierForDice(rangeValue, predictedRange);
  }, [direction, rangeValue]);

  const handleRangeChange = useCallback((value) => {
    // Allow user to enter any value, don't clamp it
    setRangeValue(value);
    setGamePhase((prev) => (prev === GamePhase.RESULT ? GamePhase.BET : prev));

    // Validate roll value for error state
    if (value < DICE_LIMITS.MIN_THRESHOLD) {
      setRollValueError(`Roll value must be at least ${DICE_LIMITS.MIN_THRESHOLD}`);
    } else if (value > DICE_LIMITS.MAX_THRESHOLD) {
      setRollValueError(`Roll value must be at most ${DICE_LIMITS.MAX_THRESHOLD}`);
    } else {
      setRollValueError("");
    }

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

  const stopAutoBet = useCallback(() => {
    if (!socket || !currentAutoGameIdRef.current) {
      isAutoModeActiveRef.current = false;
      setIsAutoBetting(false);
      if (autoBetTimerRef.current) {
        clearTimeout(autoBetTimerRef.current);
        autoBetTimerRef.current = null;
      }
      setProfitA(0);
      setLossA(0);
      autoRoundsRef.current = 0;
      currentAutoGameIdRef.current = null;
      return;
    }

    // Emit stop event to backend
    socket.emit(
      SOCKET_EVENTS.DICE_AUTO_GAME_STOPPED,
      { autoGameId: currentAutoGameIdRef.current },
      (response) => {
        if (response?.status) {
          console.log("Auto game stopped successfully");
        }
      }
    );

    isAutoModeActiveRef.current = false;
    setIsAutoBetting(false);
    if (autoBetTimerRef.current) {
      clearTimeout(autoBetTimerRef.current);
      autoBetTimerRef.current = null;
    }
    setProfitA(0);
    setLossA(0);
    autoRoundsRef.current = 0;
    currentAutoGameIdRef.current = null;
  }, [socket]);

  // Handle manual game roll
  const handleManualRoll = useCallback(() => {
    // Check if user is logged in
    if (!isLoggedIn) {
      toast.error(TOAST_CONFIG.TOAST_MESSAGES.LOGIN_REQUIRED);
      return false;
    }

    if (!socket) {
      toast.error("Socket connection not available");
      return false;
    }

    if (!betAmount || betAmount <= 0) {
      toast.error("Enter a valid wager.");
      return false;
    }



    setGamePhase(GamePhase.RUNNING);
    setBalance((prev) => prev - betAmount);
    playSound("roll");

    // Emit manual dice start event
    const eventData = {
      bet: betAmount,
      higherThan: direction === "over" ? rangeValue : null,
      // lowerThan: direction === "under" ? rangeValue : null,
    };

    socket.emit(SOCKET_EVENTS.DICE_START_MANUAL, eventData, (response) => {
      if (response?.status && response?.data) {
        console.log(response, "dice manual");
        const { roll, rewardAmount } = response.data;
        const roundId = roundIdRef.current + 1;
        roundIdRef.current = roundId;

        setTimeout(() => {
          const didWin = rewardAmount > 0;
          setBalance((prev) => prev + rewardAmount);

          const gameResult = {
            value: roll,
            payout: rewardAmount,
            didWin,
            roundId,
          };

          setResult(gameResult);
          setGamePhase(GamePhase.RESULT);
          playSound(didWin ? "win" : "lose");
        }, 900);
      } else {
        // Handle error - refund bet
        setBalance((prev) => prev + betAmount);
        setGamePhase(GamePhase.BET);
        toast.error(response?.message || "Game failed");
      }
    });

    return true;
  }, [socket, betAmount, balance, direction, rangeValue, playSound, isLoggedIn]);

  // Start auto betting
  const startAutoBet = useCallback(() => {
    // Check if user is logged in
    if (!isLoggedIn) {
      toast.error(TOAST_CONFIG.TOAST_MESSAGES.LOGIN_REQUIRED);
      return;
    }

    if (isAutoModeActiveRef.current) {
      stopAutoBet();
      return;
    }

    if (!socket) {
      toast.error("Socket connection not available");
      return;
    }

    if (!betAmount || betAmount <= 0) {
      toast.error("Enter a valid wager.");
      return;
    }



    // Prepare auto game data
    const onWinAction = onWinP > 0 ? ON_WIN_ACTIONS.INCREASE : ON_WIN_ACTIONS.RESET;
    const onLossAction = onLossP > 0 ? ON_LOSS_ACTIONS.INCREASE : ON_LOSS_ACTIONS.RESET;

    const autoGameData = {
      bet: betAmount,
      higherThan: direction === "over" ? rangeValue : null,
      // lowerThan: direction === "under" ? rangeValue : null,
      rounds: autoBetCount, // Use large number for infinity
      onWinAction,
      onWinIncreasePercentage: onWinAction === ON_WIN_ACTIONS.INCREASE ? onWinP : 0,
      onLossAction,
      onLossIncreasePercentage: onLossAction === ON_LOSS_ACTIONS.INCREASE ? onLossP : 0,
    };

    // Add stop conditions if set
    if (stopProfitA > 0) {
      autoGameData.stopOnProfit = stopProfitA;
    }
    if (stopLossA > 0) {
      autoGameData.stopOnLoss = stopLossA;
    }

    socket.emit(SOCKET_EVENTS.DICE_START_AUTO, autoGameData, (response) => {
      if (response?.status && response?.data?.autoGameId) {
        currentAutoGameIdRef.current = response.data.autoGameId;
        isAutoModeActiveRef.current = true;
        setIsAutoBetting(true);
        autoRoundsRef.current = autoBetCount === 0 ? Infinity : autoBetCount;
        setProfitA(0);
        setLossA(0);
        console.log("Auto game started:", response.data.autoGameId);
      } else {
        toast.error(response?.message || "Failed to start auto game");
      }
    });
  }, [
    socket,
    betAmount,
    balance,
    direction,
    rangeValue,
    autoBetCount,
    onWinP,
    onLossP,
    stopProfitA,
    stopLossA,
    stopAutoBet,
  ]);

  // Listen for auto game updates
  useEffect(() => {
    if (!socket) return;

    const handleAutoGameUpdate = (data) => {


      if (!isAutoModeActiveRef.current || data.autoGameId !== currentAutoGameIdRef.current) {
        return;
      }

      const { status, currentBetAmount, remainingRounds, game, gameData } = data;

      // Update bet amount if changed
      if (currentBetAmount) {
        setBetAmount(currentBetAmount);
      }

      // Update remaining rounds
      if (typeof remainingRounds === "number") {
        autoRoundsRef.current = remainingRounds;
        setAutoBetCount(remainingRounds);
      }

      // Process game result
      const activeGameData = game || gameData;
      if (activeGameData) {
        const { roll, rewardAmount, gameResult } = activeGameData;
        const didWin = gameResult === 2; // CASHED_OUT = 2 means win
        const roundId = roundIdRef.current + 1;
        roundIdRef.current = roundId;

        // Set game to running state
        setGamePhase(GamePhase.RUNNING);
        playSound("roll");

        setTimeout(() => {
          // Update balance with reward
          if (rewardAmount > 0) {
            setBalance((prev) => prev + rewardAmount);
          }

          const gameResultData = {
            value: roll,
            payout: rewardAmount,
            didWin,
            roundId,
          };

          setResult(gameResultData);
          setGamePhase(GamePhase.RESULT);
          playSound(didWin ? "win" : "lose");

          // Update profit/loss tracking
          if (didWin) {
            setProfitA((prev) => prev + (rewardAmount - currentBetAmount)); // Only count profit, not total reward
          } else {
            setLossA((prev) => prev + currentBetAmount);
          }
        }, 900);
      }

      // Check if auto game is finished
      if (
        status === AUTO_GAME_STATUS.FINISHED ||
        status === AUTO_GAME_STATUS.STOPPED ||
        status === AUTO_GAME_STATUS.WALLET_RAN_OUT
      ) {
        setTimeout(() => {
          stopAutoBet();

          if (status === AUTO_GAME_STATUS.WALLET_RAN_OUT) {
            toast.error("Insufficient balance to continue auto betting");
          } else if (status === AUTO_GAME_STATUS.FINISHED) {
            toast.success("Auto betting completed");
          }
        }, 1500);
      }
    };

    socket.on(SOCKET_EVENTS.DICE_AUTO_GAME_UPDATED, handleAutoGameUpdate);

    return () => {
      socket.off(SOCKET_EVENTS.DICE_AUTO_GAME_UPDATED, handleAutoGameUpdate);
    };
  }, [socket, playSound, stopAutoBet]);

  const resetGame = useCallback(() => {
    if (isAutoModeActiveRef.current) {
      // Don't allow manual reset during auto mode
      return;
    }

    setGamePhase(GamePhase.BET);
    setResult(null);
    handleManualRoll()
  }, [handleManualRoll]);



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

    // Emit autoGameRoundComplete if in auto mode
    if (isAutoModeActiveRef.current && currentAutoGameIdRef.current && socket) {
      console.log("autoGameRoundComplete emit");

      socket.emit(SOCKET_EVENTS.DICE_AUTO_GAME_ROUND_COMPLETE, {
        autoGameId: currentAutoGameIdRef.current,
      }, (response) => {
        console.log("autoGameRoundComplete response:", response);
      });
    }
  }, [result, socket]);

  const handleAnimationStateChange = useCallback((animating) => {
    setIsAnimating(animating);
  }, []);

  useEffect(() => {
    if (gamePhase !== GamePhase.RESULT) {
      recordedRoundRef.current = null;
    }
  }, [gamePhase]);

  // Stop auto bet when switching to manual mode
  useEffect(() => {
    if (activeTab === "manual" && isAutoModeActiveRef.current) {
      stopAutoBet();
    }
  }, [activeTab, stopAutoBet]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (autoBetTimerRef.current) {
        clearTimeout(autoBetTimerRef.current);
      }
      if (isAutoModeActiveRef.current && socket && currentAutoGameIdRef.current) {
        socket.emit(SOCKET_EVENTS.DICE_AUTO_GAME_STOPPED, {
          autoGameId: currentAutoGameIdRef.current,
        });
      }
      isAutoModeActiveRef.current = false;
    };
  }, [socket]);



  const profitOnWin = useMemo(() => {
    if (betAmount <= 0) return 0;

    // Use the new dice reward calculation
    const higherThan = direction === "over" ? rangeValue : (100 - rangeValue);
    return calculateProfitOnWin(betAmount, higherThan);
  }, [betAmount, direction, rangeValue]);

  return (
    <>
      <section className={styles.page}>
        <div className="mines-wrapper rounded-[6px] my-8">
          <div className="w-full justify-center game-area md:mb-0 md:p-8 game-outer lg:max-w-none py-8">
            <div className="flex gap-6 w-full flex-col-reverse lg:flex-row max-w-[400px] lg:max-w-none mx-auto justify-center game-area md:mb-0">
              <div className="dice-bet-box lg:max-w-[363px] w-full p-6 flex-shrink-0 game-settings">
                <DiceBetPanel
                  activeTab={activeTab}
                  onTabChange={setActiveTab}
                  betAmount={betAmount}
                  onBetAmountChange={setBetAmount}
                  profitOnWin={profitOnWin}
                  maxWin={1000000}
                  onBet={
                    activeTab === "auto"
                      ? startAutoBet
                      : gamePhase === GamePhase.RESULT
                        ? resetGame
                        : handleManualRoll
                  }
                  disabled={gamePhase === GamePhase.RUNNING || isAnimating || isAutoBetting || !!rollValueError}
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
                  isAutoBetting={isAutoBetting}
                  rollValueError={rollValueError}
                />
                <div className="rotate-bg"></div>
              </div>
            </div>
          </div>
          <GameHeaderBar
            fairnessContent={diceFairnessContent}
            onGameInfoClick={() => setIsGameInfoOpen(true)}
          />

          {/* Game Info Modal */}
          <GameInfoModal
            isOpen={isGameInfoOpen}
            onClose={() => setIsGameInfoOpen(false)}
            gameType={GAME_TYPES.DICE}
          />
        </div>
      </section>
      <div className="max-w-[1200px] relative -z-0">
        <GameStatsAccordion
          gameName={DICE_GAME_STATE_CONFIG.gameName}
          gameSubtitle={DICE_GAME_STATE_CONFIG.gameSubtitle}
          maxWin={DICE_GAME_STATE_CONFIG.maxWin}
          maxWinUser={DICE_GAME_STATE_CONFIG.maxWinUser}
          gameIcon={DICE_GAME_STATE_CONFIG.gameIcon}

          data={DICE_GAME_STATE_CONFIG.data}
          description={DICE_GAME_STATE_CONFIG.description}
        />
      </div>
    </>
  );
};

export default Dice;