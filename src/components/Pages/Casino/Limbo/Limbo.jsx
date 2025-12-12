import React, { useCallback, useMemo, useState, useRef, useEffect } from "react";
import { toast } from "react-toastify";
import classNames from "../../../../utils/classNames";
import LimboGame from "./LimboGame";
import LimboBetPanel from "./LimboBetPanel";
import styles from "./Limbo.module.css";
import { GameHeaderBar } from "../Mines/components";
import useSocket from "../../../../context/SocketContext";
import { limboFairnessContent } from "./fairnessContent";
import GameStatsAccordion from "../../../Common/GameStatsAccordion/GameStatsAccordion";
import { LIMBO_GAME_STATE_CONFIG } from "./constants";
import { useAppSelector } from "../../../../store/hooks";
import { TOAST_CONFIG, GAME_TYPES } from "../../../../constants/constants";
import useGameSound from "../../../../hooks/useGameSound";
import GameInfoModal from "../../../Common/GameInfoModal";

import clickSound from "../../../../assets/sounds/keno/click.wav";
import dingSound from "../../../../assets/sounds/keno/ding.wav";
import bellSound from "../../../../assets/sounds/keno/bell.wav";
const STARTING_BALANCE = 1000;
const DEFAULT_BET = 10;
const DEFAULT_TARGET = 2;
const MIN_MULTIPLIER = 1.01;
const MAX_MULTIPLIER = 100;
const MAX_HISTORY = 12;

// Socket event names
const SOCKET_EVENTS = {
  LIMBO_START_MANUAL: "limboStartManual",
  LIMBO_START_AUTO: "limboStartAuto",
  LIMBO_AUTO_GAME_STOPPED: "limboAutoGameStopped",
  LIMBO_AUTO_GAME_UPDATED: "limboAutoGameUpdated",
  LIMBO_AUTO_GAME_ROUND_COMPLETE: "autoGameRoundComplete",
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

const GAME_RESULT = {
  LOSS: 1,
  CASHED_OUT: 2,
};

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

// Calculate win chance based on target multiplier
const calculateWinChance = (targetMultiplier) => {
  if (!targetMultiplier || targetMultiplier <= 0) return 0;
  return 100 / targetMultiplier;
};

// Calculate target multiplier from win chance
const calculateTargetMultiplier = (winChance) => {
  if (!winChance || winChance <= 0) return MIN_MULTIPLIER;
  const calculated = 100 / winChance;
  return clamp(calculated, MIN_MULTIPLIER, MAX_MULTIPLIER);
};

const Limbo = () => {
  const { socket } = useSocket();
  const { isLoggedIn } = useAppSelector((state) => state.ui);

  // Initialize game sounds
  const { playSound } = useGameSound({
    bet: clickSound,
    win: dingSound,
    lose: bellSound,
  });

  const [balance, setBalance] = useState(STARTING_BALANCE);
  const [betAmount, setBetAmount] = useState(DEFAULT_BET);
  const [targetMultiplier, setTargetMultiplier] = useState(DEFAULT_TARGET);
  const [gamePhase, setGamePhase] = useState(GamePhase.BET);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState("manual");
  const [previousResult, setPreviousResult] = useState(null);
  const [targetMultiplierError, setTargetMultiplierError] = useState("");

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
  const isUpdatingFromWinChanceRef = useRef(false);

  // Game Info Modal state
  const [isGameInfoOpen, setIsGameInfoOpen] = useState(false);

  const winChance = useMemo(() => {
    if (isUpdatingFromWinChanceRef.current) {
      isUpdatingFromWinChanceRef.current = false;
      return calculateWinChance(targetMultiplier);
    }
    return calculateWinChance(targetMultiplier);
  }, [targetMultiplier]);

  const profitOnWin = useMemo(() => {
    if (!betAmount || betAmount <= 0 || !targetMultiplier) return 0;
    return parseFloat((betAmount * targetMultiplier - betAmount).toFixed(2));
  }, [betAmount, targetMultiplier]);

  const handleTargetMultiplierChange = useCallback((value) => {
    const numValue = Number(value);

    // Allow user to enter any value, don't clamp it
    setTargetMultiplier(numValue);

    // Validate for error state
    if (isNaN(numValue) || numValue < MIN_MULTIPLIER) {
      setTargetMultiplierError(`Target multiplier must be at least ${MIN_MULTIPLIER}`);
    } else if (numValue > MAX_MULTIPLIER) {
      setTargetMultiplierError(`Target multiplier must be at most ${MAX_MULTIPLIER}`);
    } else {
      setTargetMultiplierError("");
    }
  }, []);

  const handleWinChanceChange = useCallback((value) => {
    const winChanceValue = Number(value);
    if (isNaN(winChanceValue) || winChanceValue <= 0 || winChanceValue > 100) {
      return;
    }

    const clampedWinChance = clamp(winChanceValue, 0.1, 99);
    const newTargetMultiplier = calculateTargetMultiplier(clampedWinChance);

    isUpdatingFromWinChanceRef.current = true;
    setTargetMultiplier(newTargetMultiplier);

    setTimeout(() => {
      isUpdatingFromWinChanceRef.current = false;
    }, 10);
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

    socket.emit(
      SOCKET_EVENTS.LIMBO_AUTO_GAME_STOPPED,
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

  // Handle manual game
  const handleManualBet = useCallback(() => {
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

    if (betAmount > balance) {
      toast.error("Insufficient balance.");
      return false;
    }

    if (targetMultiplier < MIN_MULTIPLIER || targetMultiplier > MAX_MULTIPLIER) {
      toast.error(`Multiplier must be between ${MIN_MULTIPLIER.toFixed(2)}× and ${MAX_MULTIPLIER.toFixed(2)}×`);
      return false;
    }

    setGamePhase(GamePhase.RUNNING);
    setBalance((prev) => prev - betAmount);
    playSound("bet");

    const eventData = {
      bet: betAmount,
      higherThan: targetMultiplier,
    };

    socket.emit(SOCKET_EVENTS.LIMBO_START_MANUAL, eventData, (response) => {
      if (response?.status && response?.data) {
        const { crashPoint, rewardAmount, rewardMultiplier } = response.data;

        setTimeout(() => {
          const didWin = rewardAmount > 0;
          setBalance((prev) => prev + rewardAmount);

          const roundResult = {
            multiplier: crashPoint,
            didWin,
            payout: rewardAmount,
            wager: betAmount,
          };

          setResult(roundResult);
          setPreviousResult(crashPoint);
          setGamePhase(GamePhase.RESULT);
          playSound(didWin ? "win" : "lose");

          setHistory((prev) => {
            const entry = {
              id: createId(),
              multiplier: crashPoint,
              didWin,
            };
            return [entry, ...prev].slice(0, MAX_HISTORY);
          });
        }, 900);
      } else {
        setBalance((prev) => prev + betAmount);
        setGamePhase(GamePhase.BET);
        toast.error(response?.message || "Game failed");
      }
    });

    return true;
  }, [socket, betAmount, balance, targetMultiplier, playSound, isLoggedIn]);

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

    if (betAmount > balance) {
      toast.error("Insufficient balance.");
      return;
    }

    if (targetMultiplier < MIN_MULTIPLIER || targetMultiplier > MAX_MULTIPLIER) {
      toast.error(`Multiplier must be between ${MIN_MULTIPLIER.toFixed(2)}× and ${MAX_MULTIPLIER.toFixed(2)}×`);
      return;
    }

    const onWinAction = onWinP > 0 ? ON_WIN_ACTIONS.INCREASE : ON_WIN_ACTIONS.RESET;
    const onLossAction = onLossP > 0 ? ON_LOSS_ACTIONS.INCREASE : ON_LOSS_ACTIONS.RESET;

    const autoGameData = {
      bet: betAmount,
      higherThan: targetMultiplier,
      rounds: autoBetCount,
      onWinAction,
      onWinIncreasePercentage: onWinAction === ON_WIN_ACTIONS.INCREASE ? onWinP : 0,
      onLossAction,
      onLossIncreasePercentage: onLossAction === ON_LOSS_ACTIONS.INCREASE ? onLossP : 0,
    };

    if (stopProfitA > 0) {
      autoGameData.stopOnProfit = stopProfitA;
    }
    if (stopLossA > 0) {
      autoGameData.stopOnLoss = stopLossA;
    }

    socket.emit(SOCKET_EVENTS.LIMBO_START_AUTO, autoGameData, (response) => {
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
    targetMultiplier,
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

      if (currentBetAmount) {
        setBetAmount(currentBetAmount);
      }

      if (typeof remainingRounds === "number") {
        autoRoundsRef.current = remainingRounds;
        setAutoBetCount(remainingRounds);
      }

      const activeGameData = game || gameData;
      if (activeGameData) {
        const { crashPoint, rewardAmount, gameResult } = activeGameData;
        const didWin = gameResult === GAME_RESULT.CASHED_OUT;

        const betToDeduct = currentBetAmount || betAmount;
        setBalance((prev) => prev - betToDeduct);

        setGamePhase(GamePhase.RUNNING);

        setTimeout(() => {
          if (rewardAmount > 0) {
            setBalance((prev) => prev + rewardAmount);
          }

          const roundResult = {
            multiplier: crashPoint,
            didWin,
            payout: rewardAmount,
            wager: betToDeduct,
          };

          setResult(roundResult);
          setPreviousResult(crashPoint);
          setGamePhase(GamePhase.RESULT);
          playSound(didWin ? "win" : "lose");

          setHistory((prev) => {
            const entry = {
              id: createId(),
              multiplier: crashPoint,
              didWin,
            };
            return [entry, ...prev].slice(0, MAX_HISTORY);
          });

          if (didWin) {
            setProfitA((prev) => prev + (rewardAmount - betToDeduct));
          } else {
            setLossA((prev) => prev + betToDeduct);
          }

          // Emit round complete event to trigger next round
          if (isAutoModeActiveRef.current && currentAutoGameIdRef.current) {
            setTimeout(() => {
              socket.emit(
                SOCKET_EVENTS.LIMBO_AUTO_GAME_ROUND_COMPLETE,
                { autoGameId: currentAutoGameIdRef.current },
                (response) => {

                }
              );
            }, 1000); // Wait 1 second after result is shown before triggering next round
          }
        }, 900);
      }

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

    socket.on(SOCKET_EVENTS.LIMBO_AUTO_GAME_UPDATED, handleAutoGameUpdate);

    return () => {
      socket.off(SOCKET_EVENTS.LIMBO_AUTO_GAME_UPDATED, handleAutoGameUpdate);
    };
  }, [socket, stopAutoBet, betAmount, playSound]);

  const resetGame = useCallback(() => {
    if (isAutoModeActiveRef.current) {
      return;
    }

    setGamePhase(GamePhase.BET);
    setResult(null);
    setTimeout(() => {
      handleManualBet();
    }, 100);
  }, [handleManualBet]);

  useEffect(() => {
    if (activeTab === "manual" && isAutoModeActiveRef.current) {
      stopAutoBet();
    }
  }, [activeTab, stopAutoBet]);

  useEffect(() => {
    return () => {
      if (autoBetTimerRef.current) {
        clearTimeout(autoBetTimerRef.current);
      }
      if (isAutoModeActiveRef.current && socket && currentAutoGameIdRef.current) {
        socket.emit(SOCKET_EVENTS.LIMBO_AUTO_GAME_STOPPED, {
          autoGameId: currentAutoGameIdRef.current,
        });
      }
      isAutoModeActiveRef.current = false;
    };
  }, [socket]);

  const statusDescription = useMemo(() => {
    if (gamePhase === GamePhase.RUNNING) return "Round in progress. Multiplier climbing...";
    if (gamePhase === GamePhase.RESULT) {
      return result?.didWin ? "Great hit! Try pressing your luck again." : "Missed this time. Adjust the risk and try again.";
    }
    return "Choose a bet amount and target multiplier to start.";
  }, [gamePhase, result]);

  return (
    <>
      <section className={`${styles.page} mines-wrapper rounded-[6px] my-8 w-full`}>
        <div className={`${styles.layout} w-full justify-center game-area game-outer `}>
          <div className="flex gap-6 w-full flex-col-reverse lg:flex-row mx-auto p-6 md:p-8 max-w-[400px] lg:max-w-none md:max-w-none">
            <div className="limbo-bet-box lg:w-[363px] p-6 flex-shrink-0 game-settings">
              <LimboBetPanel
                activeTab={activeTab}
                onTabChange={(tab) => {
                  setActiveTab(tab);
                  if (tab === "manual" && isAutoModeActiveRef.current) {
                    stopAutoBet();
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
                onBet={
                  activeTab === "auto"
                    ? isAutoBetting
                      ? stopAutoBet
                      : startAutoBet
                    : gamePhase === GamePhase.RESULT
                      ? resetGame
                      : handleManualBet
                }
                disabled={gamePhase === GamePhase.RUNNING || !!targetMultiplierError}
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

            <div className="limbo-gameplay flex items-start w-full playgame-container relative">
              <LimboGame
                className="limbo-game-board w-full h-full"
                targetMultiplier={targetMultiplier}
                resultValue={result?.multiplier ?? null}
                gamePhase={gamePhase}
                history={history}
                previousResult={previousResult}
                onTargetMultiplierChange={handleTargetMultiplierChange}
                winChance={winChance}
                onWinChanceChange={handleWinChanceChange}
                disabled={gamePhase === GamePhase.RUNNING}
                targetMultiplierError={targetMultiplierError}
                isAutoBetting={isAutoBetting}
              />
            </div>
          </div>
        </div>
        <GameHeaderBar
          fairnessContent={limboFairnessContent}
          onGameInfoClick={() => setIsGameInfoOpen(true)}
        />

        {/* Game Info Modal */}
        <GameInfoModal
          isOpen={isGameInfoOpen}
          onClose={() => setIsGameInfoOpen(false)}
          gameType={GAME_TYPES.LIMBO}
        />
      </section>
      <div className="max-w-[1200px] relative -z-0">
        <GameStatsAccordion
          gameName={LIMBO_GAME_STATE_CONFIG.gameName}
          gameSubtitle={LIMBO_GAME_STATE_CONFIG.gameSubtitle}
          maxWin={LIMBO_GAME_STATE_CONFIG.maxWin}
          maxWinUser={LIMBO_GAME_STATE_CONFIG.maxWinUser}
          gameIcon={LIMBO_GAME_STATE_CONFIG.gameIcon}

          data={LIMBO_GAME_STATE_CONFIG.data}
          description={LIMBO_GAME_STATE_CONFIG.description}
        />
      </div>
    </>
  );
};

export default Limbo;