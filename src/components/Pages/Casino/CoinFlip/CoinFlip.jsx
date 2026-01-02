import React, { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
import GameLayout from "../../../Common/GameLayout";
import GameStatsAccordion from "../../../Common/GameStatsAccordion/GameStatsAccordion";
import CoinFlipGame from "./CoinFlipGame";
import CoinFlipBetPanel from "./CoinFlipBetPanel";
import { useCoinFlipFairnessContent } from "./fairnessContent";
import {
  COIN_SIDE,
  COIN_FLIP_GAME_STATE_CONFIG,
  calculateMultiplier,
  SOCKET_EVENTS,
  ON_WIN_ACTIONS,
  ON_LOSS_ACTIONS,
  AUTO_GAME_STATUS,
  BASE_MULTIPLIER,
} from "./constants";
import { useAppSelector } from "../../../../store/hooks";
import {
  TOAST_CONFIG,
  GAME_TYPES,
  CURRENCY,
} from "../../../../constants/constants";

import { selectGameSettings } from "../../../../store/slices/gameSettingsSlice";
import useSocket from "../../../../context/SocketContext";

// Game phases for manual mode
const GamePhase = {
  IDLE: "idle", // Initial state - can place bet
  SELECTING: "selecting", // After flipStartManual - waiting for user to select Heads/Tails
  FLIPPING: "flipping", // After flipPlay - coin is flipping
  CAN_CASHOUT: "canCashout", // Win - can continue or cash out
  LOST: "lost", // Lost - game over
};

const CoinFlip = () => {
  const { socket } = useSocket();
  const { isLoggedIn } = useAppSelector((state) => state.ui);
  const token = useAppSelector((state) => state.auth.token);
  const { t } = useTranslation();
  const coinFlipFairnessContent = useCoinFlipFairnessContent();
  const gameSettings = useAppSelector((state) =>
    selectGameSettings(state, GAME_TYPES.FLIP)
  );

  // Mode state
  const [activeTab, setActiveTab] = useState("manual");

  // Common state
  const [betAmount, setBetAmount] = useState(0);
  const [currency, setCurrency] = useState(CURRENCY.ETH);
  const [gamePhase, setGamePhase] = useState(GamePhase.IDLE);
  const [history, setHistory] = useState([]);
  const [showResultModal, setShowResultModal] = useState(false);
  const [gameResultData, setGameResultData] = useState(null);

  // Manual mode state
  const [selectedSide, setSelectedSide] = useState(COIN_SIDE.HEADS);
  const [manualResult, setManualResult] = useState(null);
  const [currentGameId, setCurrentGameId] = useState(null);
  const [currentMultiplier, setCurrentMultiplier] = useState(1); // Track cumulative multiplier
  const [roundCount, setRoundCount] = useState(0); // Track number of winning rounds

  // Auto mode state
  const [numFlips, setNumFlips] = useState(5);
  const [coinSelections, setCoinSelections] = useState([]);
  const [autoResults, setAutoResults] = useState([]);
  const [autoBetCount, setAutoBetCount] = useState(0);
  const [isAutoBetting, setIsAutoBetting] = useState(false);
  const [onWinP, setOnWinP] = useState(0);
  const [onLossP, setOnLossP] = useState(0);
  const [stopProfitA, setStopProfitA] = useState(0);
  const [stopLossA, setStopLossA] = useState(0);
  const [autoGameId, setAutoGameId] = useState(null);

  // Refs
  const flipTimeoutRef = useRef(null);
  const isAutoModeActiveRef = useRef(false);

  // Initialize coin selections when numFlips changes
  useEffect(() => {
    if (activeTab === "auto") {
      const newSelections = Array(numFlips).fill(COIN_SIDE.HEADS);
      setCoinSelections(newSelections);
      setAutoResults([]);
    }
  }, [numFlips, activeTab]);

  // Clear results when switching modes
  useEffect(() => {
    setManualResult(null);
    setAutoResults([]);
    setGamePhase(GamePhase.IDLE);
    setShowResultModal(false);
    setCurrentGameId(null);
    setCurrentMultiplier(1);
    setRoundCount(0);
  }, [activeTab]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (flipTimeoutRef.current) {
        clearTimeout(flipTimeoutRef.current);
      }
    };
  }, []);

  // Toggle a coin selection in auto mode
  const handleCoinToggle = useCallback(
    (index) => {
      if (gamePhase !== GamePhase.IDLE) return;

      setCoinSelections((prev) => {
        const newSelections = [...prev];
        newSelections[index] =
          newSelections[index] === COIN_SIDE.HEADS
            ? COIN_SIDE.TAILS
            : COIN_SIDE.HEADS;
        return newSelections;
      });
      setAutoResults([]);
    },
    [gamePhase]
  );

  // Random pick for auto mode
  const handleRandomPick = useCallback(() => {
    if (gamePhase !== GamePhase.IDLE) return;

    const randomSelections = Array(numFlips)
      .fill(null)
      .map(() => (Math.random() > 0.5 ? COIN_SIDE.HEADS : COIN_SIDE.TAILS));

    setCoinSelections(randomSelections);
    setAutoResults([]);
  }, [gamePhase, numFlips]);

  // Add flip to history (stores side and win status)
  const addToFlipHistory = useCallback((side, isWin) => {
    const historyItem = {
      id: `flip-${Date.now()}`,
      side,
      isWin,
    };
    setHistory((prev) => [historyItem, ...prev].slice(0, 20));
  }, []);

  // Stop auto betting
  const stopAutoBet = useCallback(() => {
    if (!socket || !autoGameId) {
      isAutoModeActiveRef.current = false;
      setIsAutoBetting(false);
      setAutoGameId(null);
      return;
    }

    socket.emit(
      SOCKET_EVENTS.FLIP_AUTO_GAME_STOPPED,
      { autoGameId },
      (response) => {
        if (response?.status) {
          console.log("Auto game stopped successfully");
        }
      }
    );

    isAutoModeActiveRef.current = false;
    setIsAutoBetting(false);
    setAutoGameId(null);
  }, [socket, autoGameId]);

  // ==========================================
  // MANUAL MODE - Multi-round with Cashout
  // ==========================================

  // Step 1: User clicks "Bet" -> flipStartManual -> get gameId
  const handleManualBet = useCallback(() => {
    if (!token) {
      toast.error(TOAST_CONFIG.TOAST_MESSAGES.LOGIN_REQUIRED);
      return;
    }

    if (!socket) {
      toast.error("Socket connection not available");
      return;
    }

    if (betAmount <= 0) {
      toast.error("Enter a valid wager.");
      return;
    }

    if (gamePhase !== GamePhase.IDLE) return;

    setShowResultModal(false);
    setManualResult(null);
    setCurrentMultiplier(1);
    setRoundCount(0);

    const startEventData = {
      bet: betAmount,
      currency: currency,
    };

    socket.emit(SOCKET_EVENTS.FLIP_START_MANUAL, startEventData, (response) => {
      if (response?.status && response?.data?.gameId) {
        const gameId = response.data.gameId;
        setCurrentGameId(gameId);
        setGamePhase(GamePhase.SELECTING);
        console.log("Manual game started, gameId:", gameId);
      } else {
        toast.error(response?.message || "Failed to start game");
      }
    });
  }, [isLoggedIn, socket, betAmount, currency, gamePhase]);

  // Step 2: User clicks Heads or Tails -> flipPlay -> process currentRound result
  const handleSideSelection = useCallback(
    (side) => {
      // Allow side selection during SELECTING or CAN_CASHOUT phases
      if (
        gamePhase !== GamePhase.SELECTING &&
        gamePhase !== GamePhase.CAN_CASHOUT
      ) {
        if (gamePhase === GamePhase.IDLE) {
          setSelectedSide(side);
        }
        return;
      }

      if (!currentGameId) {
        setSelectedSide(side);
        return;
      }

      if (!socket) {
        toast.error("Socket connection not available");
        return;
      }

      setSelectedSide(side);
      setGamePhase(GamePhase.FLIPPING);

      const playEventData = {
        gameId: currentGameId,
        flipType: side,
      };

      console.log("Sending flipPlay:", playEventData);

      socket.emit(SOCKET_EVENTS.FLIP_PLAY, playEventData, (response) => {
        console.log("flipPlay response:", response);

        if (response?.status && response?.data?.currentRound) {
          const { currentRound } = response.data;
          const { userFlip, systemFlip } = currentRound;
          const isWin = userFlip === systemFlip;

          const flipDuration = gameSettings?.isAnimationsEnabled ? 800 : 100;

          flipTimeoutRef.current = setTimeout(() => {
            if (isWin) {
              // Calculate new multiplier
              const newRoundCount = roundCount + 1;
              const newMultiplier = Math.pow(BASE_MULTIPLIER, newRoundCount);

              setRoundCount(newRoundCount);
              setCurrentMultiplier(newMultiplier);
              setManualResult({
                result: systemFlip,
                isWin: true,
                multiplier: newMultiplier,
                profit: betAmount * newMultiplier - betAmount,
              });
              setGamePhase(GamePhase.CAN_CASHOUT);

              // Store win in history
              addToFlipHistory(systemFlip, true);
            } else {
              // Lost - game over
              setManualResult({
                result: systemFlip,
                isWin: false,
                multiplier: 0,
                profit: -betAmount,
              });
              setGamePhase(GamePhase.LOST);
              addToFlipHistory(systemFlip, false);
              setCurrentGameId(null);
              setCurrentMultiplier(1);
              setRoundCount(0);
            }
          }, flipDuration);
        } else {
          setGamePhase(GamePhase.IDLE);
          setCurrentGameId(null);
          toast.error(response?.message || "Flip failed");
        }
      });
    },
    [
      gamePhase,
      currentGameId,
      socket,
      betAmount,
      gameSettings,
      roundCount,
      addToFlipHistory,
    ]
  );

  // Cash out - finalize winnings
  const handleCashout = useCallback(() => {
    if (gamePhase !== GamePhase.CAN_CASHOUT || !currentGameId) {
      return;
    }

    if (!socket) {
      toast.error("Socket connection not available");
      return;
    }

    const cashoutData = {
      gameId: currentGameId,
    };

    console.log("Sending flipGameCashedOut:", cashoutData);

    socket.emit(SOCKET_EVENTS.FLIP_GAME_CASHED_OUT, cashoutData, (response) => {
      console.log("flipGameCashedOut response:", response);

      if (response?.status) {
        const profit = betAmount * currentMultiplier - betAmount;

        // Show result modal with correct data structure
        setGameResultData({
          multiplier: currentMultiplier,
          profit: profit,
          currency,
        });
        setShowResultModal(true);

        // Reset game
        setGamePhase(GamePhase.IDLE);
        setCurrentGameId(null);
        setManualResult(null);
        setCurrentMultiplier(1);
        setRoundCount(0);
      } else {
        toast.error(response?.message || "Cashout failed");
      }
    });
  }, [
    gamePhase,
    currentGameId,
    socket,
    betAmount,
    currentMultiplier,
    currency,
    addToFlipHistory,
    selectedSide,
  ]);

  // ==========================================
  // AUTO MODE
  // ==========================================

  const handleAutoBet = useCallback(() => {
    if (isAutoBetting) {
      stopAutoBet();
      return;
    }

    if (!token) {
      toast.error(TOAST_CONFIG.TOAST_MESSAGES.LOGIN_REQUIRED);
      return;
    }

    if (!socket) {
      toast.error("Socket connection not available");
      return;
    }

    if (betAmount <= 0) {
      toast.error("Enter a valid wager.");
      return;
    }

    if (coinSelections.length === 0) {
      toast.error("Please set up your coins first.");
      return;
    }

    setShowResultModal(false);

    const onWinAction =
      onWinP > 0 ? ON_WIN_ACTIONS.INCREASE : ON_WIN_ACTIONS.RESET;
    const onLossAction =
      onLossP > 0 ? ON_LOSS_ACTIONS.INCREASE : ON_LOSS_ACTIONS.RESET;

    const autoGameData = {
      bet: betAmount,
      currency: currency,
      rounds: autoBetCount,
      onWinAction,
      onWinIncreasePercentage:
        onWinAction === ON_WIN_ACTIONS.INCREASE ? onWinP : 0,
      onLossAction,
      onLossIncreasePercentage:
        onLossAction === ON_LOSS_ACTIONS.INCREASE ? onLossP : 0,
      userFlips: coinSelections,
      stopOnProfit: stopProfitA || 0,
      stopOnLoss: stopLossA || 0,
    };

    socket.emit(SOCKET_EVENTS.FLIP_START_AUTO, autoGameData, (response) => {
      if (response?.status && response?.data?.autoGameId) {
        setAutoGameId(response.data.autoGameId);
        isAutoModeActiveRef.current = true;
        setIsAutoBetting(true);
        setGamePhase(GamePhase.FLIPPING);
        console.log("Auto game started:", response.data.autoGameId);
      } else {
        toast.error(response?.message || "Failed to start auto game");
      }
    });
  }, [
    isAutoBetting,
    isLoggedIn,
    socket,
    betAmount,
    currency,
    coinSelections,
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
      if (!isAutoModeActiveRef.current || data.autoGameId !== autoGameId) {
        return;
      }

      const { status, currentBetAmount, remainingRounds, gameData } = data;

      if (currentBetAmount) {
        setBetAmount(currentBetAmount);
      }

      if (typeof remainingRounds === "number") {
        setAutoBetCount(remainingRounds);
      }

      if (gameData) {
        const { flipRounds, rewardAmount, rewardMultiplier, gameResult } = gameData;
        const didWin = gameResult === 2;

        setAutoResults([]);
        setShowResultModal(false);
        setGamePhase(GamePhase.FLIPPING);

        const flipDuration = gameSettings?.isAnimationsEnabled ? 800 : 100;

        flipTimeoutRef.current = setTimeout(() => {
          if (flipRounds && flipRounds.length > 0) {
            const results = flipRounds.map((round) => round.systemFlip);
            setAutoResults(results);

            const correctCount = flipRounds.filter(
              (round) => round.systemFlip === round.userFlip
            ).length;

            setGamePhase(GamePhase.IDLE);

            if (didWin && rewardAmount > 0) {
              setGameResultData({
                won: true,
                odds: rewardAmount - currentBetAmount,
                profit: rewardMultiplier,
                currency,
              });
              setShowResultModal(true);
            }
          }
        }, flipDuration);
      }

      if (
        status === AUTO_GAME_STATUS.FINISHED ||
        status === AUTO_GAME_STATUS.STOPPED ||
        status === AUTO_GAME_STATUS.WALLET_RAN_OUT ||
        status === AUTO_GAME_STATUS.BET_AMOUNT_EXCEEDED ||
        status === AUTO_GAME_STATUS.PROFIT_AMOUNT_EXCEEDED
      ) {
        setTimeout(() => {
          stopAutoBet();
          setGamePhase(GamePhase.IDLE);

          if (status === AUTO_GAME_STATUS.FINISHED) {
            toast.success("Auto betting completed");
          } else if (status === AUTO_GAME_STATUS.WALLET_RAN_OUT) {
            toast.warning("Insufficient balance to continue");
          } else if (status === AUTO_GAME_STATUS.BET_AMOUNT_EXCEEDED) {
            toast.warning("Bet amount limit exceeded");
          } else if (status === AUTO_GAME_STATUS.PROFIT_AMOUNT_EXCEEDED) {
            toast.warning("Profit limit reached");
          }
        }, 1000);
      }
    };

    socket.on(SOCKET_EVENTS.FLIP_AUTO_GAME_UPDATED, handleAutoGameUpdate);

    return () => {
      socket.off(SOCKET_EVENTS.FLIP_AUTO_GAME_UPDATED, handleAutoGameUpdate);
    };
  }, [socket, autoGameId, gameSettings, stopAutoBet, currency]);

  // Handle bet based on mode
  const handleBet = useCallback(() => {
    if (activeTab === "manual") {
      handleManualBet();
    } else {
      handleAutoBet();
    }
  }, [activeTab, handleManualBet, handleAutoBet]);

  // Reset state after loss/result display
  const resetForNewGame = useCallback(() => {
    if (gamePhase === GamePhase.LOST) {
      setGamePhase(GamePhase.IDLE);
      setManualResult(null);
      setCurrentGameId(null);
      setCurrentMultiplier(1);
      setRoundCount(0);
    }
  }, [gamePhase]);

  // Auto-reset after loss
  useEffect(() => {
    if (gamePhase === GamePhase.LOST) {
      const resetTimeout = setTimeout(resetForNewGame, 3000);
      return () => clearTimeout(resetTimeout);
    }
  }, [gamePhase, resetForNewGame]);

  // Handle tab change
  const handleTabChange = useCallback(
    (tab) => {
      setActiveTab(tab);
      if (tab === "manual" && isAutoModeActiveRef.current) {
        stopAutoBet();
      }
    },
    [stopAutoBet]
  );

  // Computed values
  const isSelectingPhase =
    gamePhase === GamePhase.SELECTING || gamePhase === GamePhase.CAN_CASHOUT;
  const canCashout = gamePhase === GamePhase.CAN_CASHOUT;

  return (
    <>
      <GameLayout
        fairnessContent={coinFlipFairnessContent}
        gameType={GAME_TYPES.FLIP}
        wrapperClassName="coinflip-game p-0 lg:p-0"
        betPanel={
          <CoinFlipBetPanel
            activeTab={activeTab}
            onTabChange={handleTabChange}
            betAmount={betAmount}
            onBetAmountChange={setBetAmount}
            selectedSide={selectedSide}
            onSideChange={isSelectingPhase ? handleSideSelection : setSelectedSide}
            onBet={handleBet}
            onCashout={handleCashout}
            disabled={gamePhase === GamePhase.FLIPPING}
            isSelectingPhase={isSelectingPhase}
            canCashout={canCashout}
            currentMultiplier={currentMultiplier}
            roundCount={roundCount}
            numFlips={numFlips}
            onNumFlipsChange={setNumFlips}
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
            onRandomPick={handleRandomPick}
          />
        }
        gameContent={
          <CoinFlipGame
            mode={activeTab}
            selectedSide={selectedSide}
            onSideChange={isSelectingPhase ? handleSideSelection : setSelectedSide}
            coinSelections={coinSelections}
            onCoinToggle={handleCoinToggle}
            isFlipping={gamePhase === GamePhase.FLIPPING}
            isSelectingPhase={isSelectingPhase}
            canCashout={canCashout}
            results={activeTab === "manual" ? [] : autoResults}
            betAmount={betAmount}
            currency={currency}
            flipHistory={history}
            gameResult={activeTab === "manual" ? manualResult : null}
            showResultModal={showResultModal}
            resultModalData={gameResultData}
          />
        }
      />

      <GameStatsAccordion gameAccordionConfig={COIN_FLIP_GAME_STATE_CONFIG} />
    </>
  );
};

export default CoinFlip;
