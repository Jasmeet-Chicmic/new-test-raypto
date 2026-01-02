import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./KenoGame.module.css";
import { PAYOUT_COLUMNS, PAYOUT_ROWS, calculateKenoRewardMultiplier, KENO_DIFFICULTY } from "./paytable";
import clickSound from "@/assets/sounds/keno/click.wav";
import dingSound from "@/assets/sounds/keno/ding.wav";
import bellSound from "@/assets/sounds/keno/bell.wav";
import KenoBetPanel from "./KenoBetPanel";
import useSocket from "../../../../context/SocketContext";
import { useKenoFairnessContent } from "./fairnessContent";
import GameStatsAccordion from "../../../Common/GameStatsAccordion/GameStatsAccordion";
import { KENO_GAME_STATE_CONFIG } from "./constants";
import { useAppSelector } from "../../../../store/hooks";
import { TOAST_CONFIG, GAME_TYPES, CURRENCY, DEFAULT_CURRENCY } from "../../../../constants/constants";
import GameResultModal from "../../../Common/GameResultModal";
import IMAGES from "../../../../assets/images";
import CurrencyIcon from "../Mines/components/CurrencyIcon";
import GameLayout from "../../../Common/GameLayout";
import { selectGameSettings } from "../../../../store/slices/gameSettingsSlice";

// Socket event names
const SOCKET_EVENTS = {
  KENO_START_MANUAL: "kenoStartManual",
  KENO_START_AUTO: "kenoStartAuto",
  KENO_AUTO_GAME_STOPPED: "kenoAutoGameStopped",
  KENO_AUTO_GAME_UPDATED: "kenoAutoGameUpdated",
  KENO_AUTO_GAME_ROUND_COMPLETE: "autoGameRoundComplete",
};

// Difficulty mapping
const DIFFICULTY_MAP = {
  easy: 2,
  medium: 3,
  hard: 4,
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

const ROWS = 4;
const COLS = 10;
const TOTAL_SPOTS = ROWS * COLS;
const MAX_SELECTIONS = 10;
const DRAW_COUNT = 10;

const createCells = () =>
  Array.from({ length: TOTAL_SPOTS }, (_, index) => {
    const value = index; // 0–39 instead of 1–40
    return {
      value,
      row: Math.floor(index / COLS) + 1,
      col: (index % COLS) + 1,
    };
  });

const shuffleNumbers = () => {
  const numbers = Array.from({ length: TOTAL_SPOTS }, (_, index) => index); // 0–39
  for (let i = numbers.length - 1; i > 0; i -= 1) {
    const randIndex = Math.floor(Math.random() * (i + 1));
    [numbers[i], numbers[randIndex]] = [numbers[randIndex], numbers[i]];
  }
  return numbers;
};

const KenoGame = () => {
  const { socket } = useSocket();
  const token = useAppSelector((state) => state.auth.token);
  const { t } = useTranslation();
  const kenoFairnessContent = useKenoFairnessContent();
  const cells = useMemo(() => createCells(), []);
  const [selectedNumbers, setSelectedNumbers] = useState([]);
  const [drawnNumbers, setDrawnNumbers] = useState([]);
  const [credits, setCredits] = useState(20);
  const [message, setMessage] = useState("Press Play to Draw Numbers");
  const [isDrawing, setIsDrawing] = useState(false);
  const [showPayouts, setShowPayouts] = useState(false);
  const [betAmount, setBetAmount] = useState(0);
  const [difficulty, setDifficulty] = useState("medium");
  const [activeTab, setActiveTab] = useState("manual");

  // Auto mode state
  const [autoBetCount, setAutoBetCount] = useState(0);
  const [isAutoBetting, setIsAutoBetting] = useState(false);
  const [onWinP, setOnWinP] = useState(0);
  const [onLossP, setOnLossP] = useState(0);
  const [stopProfitA, setStopProfitA] = useState(0);
  const [stopLossA, setStopLossA] = useState(0);
  const [profitA, setProfitA] = useState(0);
  const [lossA, setLossA] = useState(0);
  const [currency, setCurrency] = useState(DEFAULT_CURRENCY);
  const [autoGameId, setAutoGameId] = useState(null);
  const [showResultModal, setShowResultModal] = useState(false);
  const [gameResultData, setGameResultData] = useState(null);

  //Game settings 
  const gameSettings = useAppSelector((state) => selectGameSettings(state, GAME_TYPES.KENO));

  const pendingResultRef = useRef(null); // Store pending result to show after animation

  const drawIntervalRef = useRef(null);
  const awardIntervalRef = useRef(null);
  const pickAudioRef = useRef(null);
  const matchAudioRef = useRef(null);
  const creditAudioRef = useRef(null);
  const autoBetTimerRef = useRef(null);
  const autoRoundsRef = useRef(null);
  const isAutoModeActiveRef = useRef(false);

  useEffect(() => {
    if (typeof Audio !== "undefined") {
      pickAudioRef.current = new Audio(clickSound);
      matchAudioRef.current = new Audio(dingSound);
      creditAudioRef.current = new Audio(bellSound);
      if (creditAudioRef.current) {
        creditAudioRef.current.volume = 0.6;
      }
    }

    return () => {
      if (drawIntervalRef.current) {
        clearInterval(drawIntervalRef.current);
      }
      if (awardIntervalRef.current) {
        clearInterval(awardIntervalRef.current);
      }
    };
  }, []);

  const playSound = useCallback((audioRef) => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.currentTime = 0.12;
      void audio.play();
    } catch {
      // Ignore autoplay issues
    }
  }, []);

  const clearDrawing = useCallback(() => {
    setDrawnNumbers([]);
  }, []);

  const updateMessage = useCallback((value) => {
    setMessage(value);
  }, []);

  const clearSelection = useCallback(() => {
    if (isDrawing) return;
    clearDrawing();
    setSelectedNumbers([]);
    setShowResultModal(false);
    updateMessage("Selections cleared. Pick up to 15 numbers.");
  }, [clearDrawing, isDrawing, updateMessage]);

  const handleRandomPick = useCallback(() => {
    if (isDrawing) return;
    clearDrawing();
    const numToSelect = Math.floor(Math.random() * 6) + 5;

    const shuffled = shuffleNumbers();
    const randomPicks = shuffled.slice(0, numToSelect).sort((a, b) => a - b);
    setSelectedNumbers(randomPicks);
    setShowResultModal(false)
    updateMessage("Randomly selected numbers.");
  }, [clearDrawing, isDrawing, updateMessage]);

  const handleCellClick = useCallback(
    (value) => {
      if (isDrawing) return;
      console.log("value", value);

      setSelectedNumbers((prev) => {
        const alreadySelected = prev.includes(value);
        if (!alreadySelected && prev.length >= MAX_SELECTIONS) {
          updateMessage("Too many numbers selected. Select up to 15 numbers.");
          return prev;
        }

        // Play click sound when selecting/deselecting a number
        playSound(pickAudioRef);

        const next = alreadySelected ? prev.filter((num) => num !== value) : [...prev, value];
        return next.sort((a, b) => a - b);
      });
    },
    [isDrawing, updateMessage, playSound]
  );



  const awardCredit = useCallback(
    (selectedCount, matchCount) => {
      if (awardIntervalRef.current) {
        clearInterval(awardIntervalRef.current);
        awardIntervalRef.current = null;
      }
      if (!selectedCount) {
        updateMessage("Game Over. Push Play to Draw Again.");
        return;
      }

      // Map difficulty string to KENO_DIFFICULTY constant
      const difficultyMap = {
        easy: KENO_DIFFICULTY.EASY,
        medium: KENO_DIFFICULTY.MEDIUM,
        hard: KENO_DIFFICULTY.HARD,
      };
      const difficultyLevel = difficultyMap[difficulty] || KENO_DIFFICULTY.EASY;

      // Calculate payout using the multiplier function
      const payout = calculateKenoRewardMultiplier(matchCount, difficultyLevel);
      if (!payout) {
        updateMessage("Game Over. Push Play to Draw Again.");
        return;
      }

      if (payout === 0.5) {
        setCredits((prev) => prev + 0.5);
        playSound(creditAudioRef);
        updateMessage(`You won ${payout} credits`);
        return;
      }

      let counter = 0;
      awardIntervalRef.current = setInterval(() => {
        setCredits((prev) => prev + 1);
        playSound(creditAudioRef);
        counter += 1;
        if (counter >= payout) {
          clearInterval(awardIntervalRef.current);
          awardIntervalRef.current = null;
        }
      }, 28);
      updateMessage(`You won ${payout} credits`);
    },
    [playSound, updateMessage]
  );

  /**
   * Draw numbers with or without animation based on gameSettings
   * @param {number[]} draws - Array of drawn numbers
   * @param {Function} onComplete - Callback when drawing is complete
   * @param {string} completionMessage - Message to show when complete
   */
  const drawNumbersWithAnimation = useCallback(
    (draws, onComplete, completionMessage = "Game Over. Push Play to Draw Again.") => {
      const isAnimationEnabled = gameSettings?.isAnimationsEnabled;

      if (!isAnimationEnabled) {
        // Instant draw - no animation
        setDrawnNumbers(draws);

        // Play sounds for each number instantly
        draws.forEach((value) => {
          if (selectedNumbers.includes(value)) {
            playSound(matchAudioRef);
          }
        });

        // Finalize immediately
        setIsDrawing(false);
        updateMessage(completionMessage);
        const matchCount = selectedNumbers.filter((value) => draws.includes(value)).length;
        awardCredit(selectedNumbers.length, matchCount);

        // Show result modal if there's a pending win result
        if (pendingResultRef.current) {
          setGameResultData(pendingResultRef.current);
          setShowResultModal(true);
          pendingResultRef.current = null;
        }

        if (onComplete) {
          // Add a small delay to allow UI to render the drawn numbers before triggering next auto round
          setTimeout(() => {
            onComplete();
          }, 100);
        }
      } else {
        // Animated draw with interval
        const picks = [];
        let counter = 0;

        drawIntervalRef.current = setInterval(() => {
          const value = draws[counter];
          picks.push(value);
          setDrawnNumbers((prev) => [...prev, value]);

          if (selectedNumbers.includes(value)) {
            playSound(matchAudioRef);
          } else {
            playSound(pickAudioRef);
          }

          counter += 1;
          if (counter >= draws.length) {
            clearInterval(drawIntervalRef.current);
            drawIntervalRef.current = null;

            // Finalize round
            setIsDrawing(false);
            updateMessage(completionMessage);
            const matchCount = selectedNumbers.filter((value) => draws.includes(value)).length;
            awardCredit(selectedNumbers.length, matchCount);

            // Show result modal if there's a pending win result
            if (pendingResultRef.current) {
              setGameResultData(pendingResultRef.current);
              setShowResultModal(true);
              pendingResultRef.current = null;
            }

            if (onComplete) {
              onComplete();
            }
          }
        }, 750);
      }
    },
    [gameSettings?.isAnimationsEnabled, selectedNumbers, playSound, updateMessage, awardCredit]
  );

  const stopAutoBet = useCallback(() => {
    if (!socket || !autoGameId) {
      isAutoModeActiveRef.current = false;
      setIsAutoBetting(false);
      if (autoBetTimerRef.current) {
        clearTimeout(autoBetTimerRef.current);
        autoBetTimerRef.current = null;
      }
      setProfitA(0);
      setLossA(0);
      autoRoundsRef.current = 0;
      setAutoGameId(null);
      return;
    }

    // Emit stop event to backend
    socket.emit(
      SOCKET_EVENTS.KENO_AUTO_GAME_STOPPED,
      { autoGameId },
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
    setAutoGameId(null);
  }, [socket, autoGameId]);



  const startAutoBet = useCallback(
    () => {
      // Check if user is logged in
      if (!token) {
        toast.error(TOAST_CONFIG.TOAST_MESSAGES.LOGIN_REQUIRED);
        return;
      }

      if (isAutoModeActiveRef.current) {
        stopAutoBet();
        return;
      }

      if (!socket) {
        toast.error(t("games.common.socketNotAvailable"));
        return;
      }

      if (!betAmount || betAmount <= 0) {
        toast.error(t("games.common.enterValidWager"));
        return;
      }

      if (selectedNumbers.length === 0) {
        toast.error(t("games.keno.selectAtLeastOne"));
        return;
      }
      setShowResultModal(false);

      // Prepare auto game data
      const onWinAction = onWinP > 0 ? ON_WIN_ACTIONS.INCREASE : ON_WIN_ACTIONS.RESET;
      const onLossAction = onLossP > 0 ? ON_LOSS_ACTIONS.INCREASE : ON_LOSS_ACTIONS.RESET;

      const autoGameData = {
        bet: betAmount,
        currency: currency,
        difficulty: DIFFICULTY_MAP[difficulty],
        chosenNumbers: selectedNumbers,
        rounds: autoBetCount, // 0 for infinite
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

      socket.emit(SOCKET_EVENTS.KENO_START_AUTO, autoGameData, (response) => {
        if (response?.status && response?.data?.autoGameId) {
          setAutoGameId(response.data.autoGameId);
          isAutoModeActiveRef.current = true;
          setIsAutoBetting(true);
          autoRoundsRef.current = autoBetCount === 0 ? Infinity : autoBetCount;
          setProfitA(0);
          setLossA(0);
          console.log("Auto game started:", response.data.autoGameId);
        } else {
          toast.error(response?.message || t("games.common.failedToStartAuto"));
        }
      });
    }, [
    socket,
    betAmount,
    selectedNumbers,
    difficulty,
    autoBetCount,
    onWinP,
    onLossP,
    stopProfitA,
    stopLossA,
    stopAutoBet,
    currency
  ]);


  const startManualGame = useCallback(
    () => {
      // Check if user is logged in
      if (!token) {
        toast.error(TOAST_CONFIG.TOAST_MESSAGES.LOGIN_REQUIRED);
        return;
      }

      if (!socket) {
        toast.error(t("games.common.socketNotAvailable"));
        return;
      }

      if (isDrawing) return;

      if (!betAmount || betAmount <= 0) {
        toast.error(t("games.common.enterValidWager"));
        return;
      }

      if (selectedNumbers.length === 0) {
        toast.error("Please select at least one number.");
        return;
      }
      setShowResultModal(false);
      clearDrawing();
      setIsDrawing(true);
      updateMessage("Drawing Numbers...");

      // Emit manual keno start event
      const eventData = {
        bet: betAmount,
        currency: currency,
        difficulty: DIFFICULTY_MAP[difficulty],
        chosenNumbers: selectedNumbers,
      };

      socket.emit(SOCKET_EVENTS.KENO_START_MANUAL, eventData, (response) => {
        if (response?.status && response?.data) {
          console.log(response, "keno manual");
          const { draws, rewardAmount, rewardMultiplier } = response.data;

          // Draw numbers with or without animation based on settings
          drawNumbersWithAnimation(draws, null, "Game Over. Push Play to Draw Again.");
        } else {
          // Handle error
          setIsDrawing(false);
          toast.error(response?.message || t("games.common.gameFailed"));
        }
      });
    }, [
    socket,
    isDrawing,
    betAmount,
    selectedNumbers,
    difficulty,
    clearDrawing,
    updateMessage,
    drawNumbersWithAnimation,
    currency
  ]);

  const handlePayoutsToggle = useCallback(() => {
    setShowPayouts((prev) => !prev);
  }, []);

  // Listen for auto game updates
  useEffect(() => {
    if (!socket) return;

    const handleAutoGameUpdate = (data) => {


      if (!isAutoModeActiveRef.current || data.autoGameId !== autoGameId) {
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
        const { draws, rewardAmount, rewardMultiplier, gameResult } = activeGameData;
        const didWin = gameResult === 2; // CASHED_OUT = 2 means win

        // Set game to drawing state
        clearDrawing();
        setShowResultModal(false);
        setIsDrawing(true);
        updateMessage("Drawing Numbers...");

        const isAnimationEnabled = gameSettings?.isAnimationsEnabled;

        // Function to handle round completion
        const onRoundComplete = () => {
          // Finalize round
          setIsDrawing(false);
          updateMessage("Game Over. Next round starting...");
          const matchCount = selectedNumbers.filter((value) => draws.includes(value)).length;
          awardCredit(selectedNumbers.length, matchCount);

          // Update profit/loss tracking
          if (didWin) {
            setProfitA((prev) => prev + (rewardAmount - currentBetAmount));
          } else {
            setLossA((prev) => prev + currentBetAmount);
          }

          // Show result modal if there's a pending win result
          if (pendingResultRef.current) {
            setGameResultData(pendingResultRef.current);
            setShowResultModal(true);
            pendingResultRef.current = null;
          }

          // Emit autoGameRoundComplete if in auto mode
          if (isAutoModeActiveRef.current && autoGameId && socket) {
            socket.emit(SOCKET_EVENTS.KENO_AUTO_GAME_ROUND_COMPLETE, {
              autoGameId: autoGameId,
            }, (response) => {
              console.log("autoGameRoundComplete response:", response);
            });
          }
        };

        if (!isAnimationEnabled) {
          // Instant draw - no animation
          setDrawnNumbers(draws);

          // Play sounds for each number instantly
          draws.forEach((value) => {
            if (selectedNumbers.includes(value)) {
              playSound(matchAudioRef);
            }
          });

          // Add a small delay to allow UI to render the drawn numbers before triggering next auto round
          setTimeout(() => {
            onRoundComplete();
          }, 100);
        } else {
          // Animated draw with interval
          const picks = [];
          let counter = 0;

          drawIntervalRef.current = setInterval(() => {
            const value = draws[counter];
            picks.push(value);
            setDrawnNumbers((prev) => [...prev, value]);

            if (selectedNumbers.includes(value)) {
              playSound(matchAudioRef);
            } else {
              playSound(pickAudioRef);
            }

            counter += 1;
            if (counter >= draws.length) {
              clearInterval(drawIntervalRef.current);
              drawIntervalRef.current = null;
              onRoundComplete();
            }
          }, 750);
        }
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
            toast.error(t("games.common.insufficientBalanceAuto"));
          } else if (status === AUTO_GAME_STATUS.FINISHED) {
            toast.success(t("games.common.autoBetCompleted"));
          }
        }, 1500);
      }
    };

    socket.on(SOCKET_EVENTS.KENO_AUTO_GAME_UPDATED, handleAutoGameUpdate);

    return () => {
      socket.off(SOCKET_EVENTS.KENO_AUTO_GAME_UPDATED, handleAutoGameUpdate);
    };
  }, [socket, autoGameId, selectedNumbers, clearDrawing, updateMessage, playSound, awardCredit, stopAutoBet, gameSettings]);

  // Listen for userGameFinished event (for manual mode wins)
  useEffect(() => {
    if (!socket) return;

    const handleUserGameFinished = (data) => {
      console.log("userGameFinished event:", data);

      const { gameResult, rewardAmount, rewardMultiplier } = data;

      // Only show modal if game was won (CASHED_OUT)
      if (gameResult === GAME_RESULT.CASHED_OUT) {
        console.log("Game won! Storing result data for modal...");

        // Store the result data to be shown after animation completes
        pendingResultRef.current = {
          won: true,
          odds: rewardAmount,
          profit: rewardMultiplier,
          currency: data.currency,
        };
      }
    };

    socket.on("userGameFinished", handleUserGameFinished);

    return () => {
      socket.off("userGameFinished", handleUserGameFinished);
    };
  }, [socket]);




  useEffect(() => {
    return () => {
      if (drawIntervalRef.current) {
        clearInterval(drawIntervalRef.current);
      }
      if (awardIntervalRef.current) {
        clearInterval(awardIntervalRef.current);
      }
      if (autoBetTimerRef.current) {
        clearTimeout(autoBetTimerRef.current);
      }
    };
  }, []);

  const selectedDisplay = selectedNumbers.length ? selectedNumbers.join(", ") : "—";
  const drawnDisplay = drawnNumbers.length ? drawnNumbers.join(", ") : "—";
  const matchCount = useMemo(() => {
    const drawnSet = new Set(drawnNumbers);
    return selectedNumbers.filter((value) => drawnSet.has(value)).length;
  }, [drawnNumbers, selectedNumbers]);

  const renderPayoutTable = () => (
    <div className={`${styles.payoutOverlay} ${showPayouts ? styles.overlayVisible : ""}`}>
      <h1 className={styles.title}>{t("games.keno.payouts")}</h1>
      <div className={styles.tableWrapper}>
        <table className={styles.payoutTable}>
          <thead>
            <tr>
              <th colSpan={2 + PAYOUT_COLUMNS.length}>{t("games.keno.spotsHit")}</th>
            </tr>
            <tr>
              <th />
              <th />
              {PAYOUT_COLUMNS.map((column) => (
                <th key={`column - ${column}`}>{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PAYOUT_ROWS.map((row, index) => (
              <tr key={`row - ${row}`}>
                {index === 0 && (
                  <td rowSpan={PAYOUT_ROWS.length} className={styles.yAxisTitle}>
                    {t("games.keno.spotsSelected")}
                  </td>
                )}
                <td className={styles.stickyColumn}>{row}</td>
                {PAYOUT_COLUMNS.map((column) => (
                  <td key={`row - ${row} - column - ${column}`}>
                    {(() => {
                      const difficultyMap = {
                        easy: KENO_DIFFICULTY.EASY,
                        medium: KENO_DIFFICULTY.MEDIUM,
                        hard: KENO_DIFFICULTY.HARD,
                      };
                      const difficultyLevel = difficultyMap[difficulty] || KENO_DIFFICULTY.EASY;
                      const multiplier = calculateKenoRewardMultiplier(column, difficultyLevel);
                      return multiplier > 0 && column <= row ? multiplier.toFixed(2) : "";
                    })()}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className={styles.overlayButton} type="button" onClick={handlePayoutsToggle}>
        {t("games.common.close")}
      </button>
    </div>
  );

  return (
    <>
      <GameLayout
        fairnessContent={kenoFairnessContent}
        gameType={GAME_TYPES.KENO}
        wrapperClassName="kemo-game p-0 lg:p-0"
        customLayout={
          <>
            {renderPayoutTable()}
            <div className="flex gap-6 w-full flex-col-reverse lg:flex-row max-w-[400px] mx-auto md:max-w-none justify-center game-area mb-8 md:mb-0 p-0 lg:p-0">
              <div className="w-full max-w-[400px] mx-auto flex lg:items-stretch justify-center lg:max-w-none md:p-0">
                <div className={`${styles.gameLayout} flex items-stretch flex-col-reverse lg:flex-row`}>
                  <div className="dice-bet-box lg:max-w-[363px] w-full p-6 flex-shrink-0 game-settings lg:h-full">
                    <KenoBetPanel
                      activeTab={activeTab}
                      onTabChange={(tab) => {
                        setActiveTab(tab);
                        if (tab === "manual" && isAutoModeActiveRef.current) {
                          stopAutoBet(); // Stop auto bet if switching to manual
                        }
                      }}
                      betAmount={betAmount}
                      onBetAmountChange={setBetAmount}
                      difficulty={difficulty}
                      onDifficultyChange={setDifficulty}
                      onRandomPick={handleRandomPick}
                      onClearTable={clearSelection}
                      onBet={activeTab === "auto" ? (isAutoBetting ? stopAutoBet : startAutoBet) : startManualGame}
                      disabled={isDrawing || isAutoBetting}
                      maxWin={1000000}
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

                  <div className="dice-gameplay h-full flex flex-col items-start w-full playgame-container relative overflow-hidden lg:gap-8 lg:p-8 p-4 gap-4">
                    {showResultModal && gameResultData && (
                      <GameResultModal

                        visible={showResultModal}
                        data={{
                          odds: gameResultData.profit,
                          profit: gameResultData.odds,
                          currency: gameResultData.currency,
                        }}
                      />
                    )}
                    <div className="flex flex-col items-center justify-center lg:flex-row w-full gap-8 h-full">
                      <div className="kero-game w-full">
                        <div className={styles.kenoGrid}>
                          {cells.map((cell, index) => {
                            const isSelected = selectedNumbers.includes(cell.value);
                            const isDrawn = drawnNumbers.includes(cell.value);

                            return (
                              <div
                                key={`${cell.value}-${index}`}
                                className={`${styles.cell} ${styles.rectGroup} ${isSelected ? `${styles.selected} selected-cell` : ""} ${isDrawn ? `${styles.drawn} drawn-cell` : ""}`}
                                onClick={() => handleCellClick(cell.value)}
                              >
                                <span className={`${styles.cellText} custom - celltext`}>{cell.value + 1}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                      <div className="kero-sidebox">
                        {/* Drawn Numbers Display */}
                        <div className={`${styles.drawnNumbersPanel} mainsidebox`}>
                          <div className={styles.drawnNumbersTrack}>
                            <AnimatePresence initial={false}>
                              {drawnNumbers.map((num, index) => {
                                const isLatest = index === drawnNumbers.length - 1;
                                const isSelected = selectedNumbers.includes(num);
                                return (
                                  <motion.div
                                    key={`${num}-${index}`}
                                    className={`${styles.drawnNumber} drawnumber drawn-${index + 1} ${isLatest ? styles.latestNumber : ""} ${isSelected ? `${styles.matchedNumber} youwin` : ""}`}
                                    initial={{
                                      y: -280,
                                      opacity: 0,
                                    }}
                                    animate={{
                                      y: 0,
                                      opacity: 1,
                                    }}
                                    exit={{
                                      y: 50,
                                      opacity: 0,
                                      transition: { duration: 0.2 }
                                    }}
                                    transition={{
                                      type: "spring",
                                      stiffness: 150,
                                      damping: 16,
                                      mass: 0.7,
                                    }}
                                    layout
                                    layoutTransition={{
                                      type: "spring",
                                      stiffness: 400,
                                      damping: 30,
                                    }}
                                  >
                                    <div className="insidedrawnNumber drawn-inner">
                                      {num + 1}
                                    </div>
                                  </motion.div>
                                );
                              })}
                            </AnimatePresence>
                            {/* Scroll anchor - scrollIntoView targets this element */}

                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="kero-cashout w-full lg:p-4 p-3">
                      <div className={styles.payoutDisplay}>

                        <div className="hitbg">
                          {Array.from({ length: Math.max(5, selectedNumbers.length + 1) }, (_, i) => i).map((hits, index) => {
                            // Calculate how many selected numbers match drawn numbers
                            const matchCount = selectedNumbers.filter(num => drawnNumbers.includes(num)).length;
                            const isActive = matchCount === hits;
                            const difficultyMap = {
                              easy: KENO_DIFFICULTY.EASY,
                              medium: KENO_DIFFICULTY.MEDIUM,
                              hard: KENO_DIFFICULTY.HARD,
                            };
                            const difficultyLevel = difficultyMap[difficulty] || KENO_DIFFICULTY.EASY;
                            const payout = calculateKenoRewardMultiplier(hits, difficultyLevel);
                            const multiplier = payout
                            return (
                              <div key={`${hits}-${index}`}>
                                <div key={`${hits}-${multiplier}`} className={styles.payoutCard}>
                                  <div className={styles.payoutValue}>{multiplier.toFixed(2)}x</div>
                                </div>
                                <div
                                  key={`${hits}-${multiplier}-${index}`}
                                  className={`${styles.hitCard} ${isActive ? 'active-hit' : ''}`}
                                  style={{
                                    opacity: isActive ? 1 : 0.5,
                                    transform: isActive ? 'scale(1.1)' : 'scale(1)',
                                    transition: 'all 0.3s ease'
                                  }}
                                >
                                  <span>{hits}x</span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          </>
        }
      />
      <div className="max-w-[1200px] custom-container w-full relative -z-0">
        <GameStatsAccordion
          gameName={KENO_GAME_STATE_CONFIG.gameName}
          gameSubtitle={KENO_GAME_STATE_CONFIG.gameSubtitle}
          maxWin={KENO_GAME_STATE_CONFIG.maxWin}
          maxWinUser={KENO_GAME_STATE_CONFIG.maxWinUser}
          gameIcon={KENO_GAME_STATE_CONFIG.gameIcon}

          data={KENO_GAME_STATE_CONFIG.data}
          description={KENO_GAME_STATE_CONFIG.description}
        />
      </div>
    </>
  );
};

export default KenoGame;
