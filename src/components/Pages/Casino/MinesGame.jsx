import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styled from "styled-components";
import { toast } from "react-toastify";
import useIsMobile from "../../../hooks/useIsMobile";
import useGameSound from "../../../hooks/useGameSound";
import useSocket from "../../../context/SocketContext";
import clickSound from "../../../assets/sounds/keno/click.wav";
import dingSound from "../../../assets/sounds/keno/ding.wav";
import bellSound from "../../../assets/sounds/keno/bell.wav";
import {
  AmountInput,
  BetNumberInput,
  MineButton,
  MineCustomInput,
  PrimaryButton,
  ProfitAmount,
  SecondaryButton,
  SwitchTab,
  GameHeaderBar,
} from "./Mines/components";
import GameResultModal from "../../Common/GameResultModal";
import { minesFairnessContent } from "./Mines/components/fairnessContent";
import {
  GAME_STATUS,
  MINE_OBJECT,
  REVEAL_ANIMATION_TYPE,
  TOTAL_TILES,
  ON_WIN_ACTIONS,
  ON_LOSS_ACTIONS,
  GAME_RESULT,
  AUTO_GAME_STATUS,
  SOCKET_EVENTS,
  MINES_GAME_STATE_CONFIG,
} from "./Mines/constants";
import { calculateMinesGame, generateBombSet, mergeWithBombs } from "./Mines/helpers";
import { BombSvg } from "./Mines/svgs";
import IMAGES from "../../../assets/images";
import GameBetPanel from "../../Common/GameBetPanel/GameBetPanel";
import { GAME_STRINGS } from "../../../constants/constants";
import CurrencyIcon from "./Mines/components/CurrencyIcon";
import { CURRENCIES } from "../../Common/Inputs/CurrencyDropdown";
import { TOAST_CONFIG } from "../../../constants/constants";
import GameStatsAccordion from "../../Common/GameStatsAccordion";
import { useAppSelector } from "../../../store/hooks";

const MANUAL_REVEAL_DELAY = 140;
// Change this constant to switch between reveal animations
// REVEAL_ANIMATION_TYPE.ONE_BY_ONE - reveals boxes one by one sequentially
// REVEAL_ANIMATION_TYPE.REVEAL_ALL - reveals all boxes at once
const REVEAL_ANIMATION = REVEAL_ANIMATION_TYPE.ONE_BY_ONE;

const MinesWrapper = styled.section`
  width: 100%;
  color: #ffffff;

  @keyframes gemPulse {
    0% {
      transform: scale(1);
      box-shadow: 0 0 0 rgba(0, 255, 170, 0);
    }
    50% {
      transform: scale(1.06);
      box-shadow: 0 0 20px rgba(0, 255, 170, 0.45);
    }
    100% {
      transform: scale(1);
      box-shadow: 0 0 0 rgba(0, 255, 170, 0);
    }
  }

  @keyframes bombShock {
    0% {
      transform: scale(1);
      box-shadow: 0 0 0 rgba(255, 87, 87, 0);
    }
    30% {
      transform: scale(0.95);
      box-shadow: 0 0 25px rgba(255, 87, 87, 0.5);
    }
    60% {
      transform: scale(1.08);
      box-shadow: 0 0 35px rgba(255, 87, 87, 0.6);
    }
    100% {
      transform: scale(1);
      box-shadow: 0 0 0 rgba(255, 87, 87, 0);
    }
  }

  .reveal-gem {
    animation: gemPulse 450ms ease;
  }

  .reveal-bomb {
    animation: bombShock 480ms ease;
  }
`;

const MinesGame = () => {
  const isMobile = useIsMobile();
  const { socket } = useSocket();
  const { isLoggedIn } = useAppSelector((state) => state.ui);

  // Initialize game sounds
  const { playSound } = useGameSound({
    click: clickSound,
    gem: dingSound,
    bomb: bellSound,
    win: bellSound,
  });
  const [activeTab, setActiveTab] = useState(0);
  const [mineCount, setMineCount] = useState(3);
  const [betAmount, setBetAmount] = useState(0);
  const [status, setStatus] = useState(GAME_STATUS.READY);
  const [loading, setLoading] = useState(false);
  const [mineAreas, setMineAreas] = useState([]);
  const [autoAreas, setAutoAreas] = useState([]);
  const statusRef = useRef(GAME_STATUS.READY);
  const [resultVisible, setResultVisible] = useState(false);
  const [autoBetCount, setAutoCount] = useState(0);
  const [stopProfitA, setStopProfitA] = useState(0);
  const [stopLossA, setStopLossA] = useState(0);
  const [onWinP, setOnWinP] = useState(0);
  const [onLossP, setOnLossP] = useState(0);
  const [onWinAction, setOnWinAction] = useState(ON_WIN_ACTIONS.INCREASE);
  const [onLossAction, setOnLossAction] = useState(ON_LOSS_ACTIONS.INCREASE);
  const [areaFlag, setAreaFlag] = useState(true);
  const [, setProfitA] = useState(0);
  const [, setLossA] = useState(0);
  const [result, setResult] = useState({ odds: 0, profit: 0 });
  const [currency, setCurrency] = useState("BTC");

  // Backend game tracking
  const [gameId, setGameId] = useState(null);
  const [autoGameId, setAutoGameId] = useState(null);
  const gameIdRef = useRef(null);
  const autoGameIdRef = useRef(null);
  const bombsRef = useRef(null);
  const autoTimerRef = useRef(null);
  const autoSequenceTimerRef = useRef(null);
  const autoRoundsRef = useRef(0);
  const revealTimeoutRef = useRef(null);
  const manualRevealQueueRef = useRef([]);
  const manualRevealTimerRef = useRef(null);
  const [revealState, setRevealState] = useState(null);
  const [isRevealingAll, setIsRevealingAll] = useState(false);

  const profitAndOdds = useMemo(
    () => calculateMinesGame(mineCount, mineAreas.length, betAmount),
    [mineCount, mineAreas.length, betAmount]
  );

  const isAuto = useMemo(() => activeTab === 1, [activeTab]);
  const disabled = status === GAME_STATUS.LIVE || loading;

  const selectedCurrency = useMemo(
    () => CURRENCIES.find((item) => item.value === currency) || CURRENCIES[0],
    [currency]
  );
  const currencyIconElement = useMemo(
    () => <CurrencyIcon src={selectedCurrency?.icon} className="h-5 w-5" />,
    [selectedCurrency]
  );

  const triggerRevealAnimation = useCallback((point, type) => {
    if (revealTimeoutRef.current) {
      clearTimeout(revealTimeoutRef.current);
    }
    setRevealState({ point, type });
    revealTimeoutRef.current = setTimeout(() => setRevealState(null), 500);
  }, []);
  const clearManualRevealSequence = useCallback(() => {
    if (manualRevealTimerRef.current) {
      clearTimeout(manualRevealTimerRef.current);
      manualRevealTimerRef.current = null;
    }
    manualRevealQueueRef.current = [];

    setIsRevealingAll(false);
  }, []);

  const runManualRevealQueue = useCallback(() => {
    if (manualRevealQueueRef.current.length === 0) {
      manualRevealTimerRef.current = null;
      setIsRevealingAll(false);

      // Emit autoGameRoundComplete if in auto mode
      if (autoGameIdRef.current && socket) {
        socket.emit(SOCKET_EVENTS.MINES_AUTO_GAME_ROUND_COMPLETE, {
          autoGameId: autoGameIdRef.current,
        }, (response) => {
          console.log("autoGameRoundComplete response:", response);
        });
      }
      return;
    }
    const next = manualRevealQueueRef.current.shift();
    if (!next) {
      manualRevealTimerRef.current = null;
      return;
    }
    setMineAreas((prev) => {
      if (prev.some((area) => area.point === next.point)) {
        return prev;
      }
      return [...prev, next];
    });
    const revealType = next.mine === MINE_OBJECT.BOMB ? "bomb" : "gem";
    triggerRevealAnimation(next.point, revealType);
    playSound(revealType);
    manualRevealTimerRef.current = setTimeout(runManualRevealQueue, MANUAL_REVEAL_DELAY);
  }, [playSound, triggerRevealAnimation, socket]); const startManualRevealSequence = useCallback(
    (finalBoard, currentAreas) => {
      console.log("start aniamtion");

      clearManualRevealSequence();
      const currentPoints = new Set(currentAreas.map((area) => area.point));
      const remainingTiles = finalBoard.filter((tile) => !currentPoints.has(tile.point));

      if (remainingTiles.length === 0) {
        return;
      }

      if (REVEAL_ANIMATION === REVEAL_ANIMATION_TYPE.REVEAL_ALL) {
        // Reveal all at once
        setMineAreas([...currentAreas, ...remainingTiles]);
        remainingTiles.forEach((tile) => {
          const revealType = tile.mine === MINE_OBJECT.BOMB ? "bomb" : "gem";
          triggerRevealAnimation(tile.point, revealType);
          playSound(revealType);
        });
      } else {
        // Reveal one by one (default behavior)


        setIsRevealingAll(true);
        setMineAreas([...currentAreas]);
        manualRevealQueueRef.current = remainingTiles;
        runManualRevealQueue();
      }
    },
    [clearManualRevealSequence, runManualRevealQueue, playSound, triggerRevealAnimation]
  );

  // Sync refs with state
  useEffect(() => {
    gameIdRef.current = gameId;
  }, [gameId]);

  useEffect(() => {
    autoGameIdRef.current = autoGameId;
  }, [autoGameId]);

  // Socket event listeners
  useEffect(() => {
    if (!socket) return;

    // Listen for minesGameFinished event (contains mines and flippedCells)
    const handleMinesGameFinished = (data) => {
      const { gameId: finishedGameId, mines, flippedCells } = data;

      // Only process if this is our current game
      if (finishedGameId !== gameIdRef.current) return;

      // Convert backend mines array to Set
      if (mines && Array.isArray(mines)) {
        const bombsSet = new Set(mines);
        const flippedSet = new Set(flippedCells || []);
        bombsRef.current = bombsSet;

        // Build complete board with all 25 tiles
        const completeBoard = [];
        for (let point = 0; point < TOTAL_TILES; point++) {
          const isBomb = bombsSet.has(point);
          const isFlipped = flippedSet.has(point);

          completeBoard.push({
            point,
            mine: isBomb ? MINE_OBJECT.BOMB : MINE_OBJECT.GEM,
            mined: true,
            selected: isFlipped,
          });
        }

        // Get the flipped cells as currentAreas
        const currentAreas = completeBoard.filter(tile => tile.selected);

        // Use reveal sequence to show all tiles
        startManualRevealSequence(completeBoard, currentAreas);

        // Reset game status
        statusRef.current = GAME_STATUS.READY;
        setStatus(GAME_STATUS.READY);
        setLoading(false);
      }
    };

    // Listen for userGameFinished event (contains game result and reward info)
    const handleUserGameFinished = (data) => {
      const { gameId: finishedGameId, rewardAmount, rewardMultiplier, gameResult } = data;

      // Only process if this is our current game
      if (finishedGameId !== gameIdRef.current) return;

      // Handle game result
      // GAME_RESULT.CASHED_OUT is 2
      if (gameResult === GAME_RESULT.CASHED_OUT) {
        setResult({
          odds: rewardMultiplier || 0,
          profit: rewardAmount || 0,
        });
        setResultVisible(true);
        playSound("win");

        // Reveal remaining boxes so player can see where the bombs were
        if (bombsRef.current && mineAreas.length > 0) {
          setTimeout(() => {
            const finalBoard = mergeWithBombs(bombsRef.current, mineAreas, { revealBombs: true, revealAllSafe: true });
            startManualRevealSequence(finalBoard, mineAreas);
          }, 500);
        }
      } else {
        setResult({ odds: 0, profit: 0 });
        setResultVisible(false);
      }

      // Reset game status
      statusRef.current = GAME_STATUS.READY;
      setStatus(GAME_STATUS.READY);
      setLoading(false);
    };

    // Listen for minesAutoGameUpdated event
    const handleAutoGameUpdated = (data) => {
      const { autoGameId: updatedAutoGameId, status: autoStatus, currentBetAmount, remainingRounds, gameData } = data;
      console.log("=== minesAutoGameUpdated Event ===");
      console.log("autoStatus:", autoStatus, "| remainingRounds:", remainingRounds, "| gameData:", gameData);
      console.log("updatedAutoGameId:", updatedAutoGameId, "| autoGameIdRef.current:", autoGameIdRef.current);

      // Only process if this is our current auto game
      if (updatedAutoGameId !== autoGameIdRef.current) return;

      console.log("✓ AutoGameId matched, processing event");

      // Update auto game state
      if (remainingRounds !== undefined && remainingRounds !== null) {
        setAutoCount(remainingRounds);
        autoRoundsRef.current = remainingRounds;
      }

      // Update bet amount if changed
      if (currentBetAmount && currentBetAmount !== betAmount) {
        setBetAmount(currentBetAmount);
      }

      // Process game data for EVERY round (not just final round)
      if (gameData) {
        console.log("🎮 Processing round with autoStatus:", autoStatus, "remainingRounds:", remainingRounds);
        const { id: gameId, rewardAmount, rewardMultiplier, gameResult: result, mines } = gameData;

        // Convert backend mines array to Set
        const bombsSet = new Set(mines);
        bombsRef.current = bombsSet;

        // Use autoAreas as flippedCells if not provided in gameData
        const flippedCells = gameData.flippedCells || autoAreas.map(a => a.point);

        // Convert flippedCells to mineAreas format
        const revealedAreas = flippedCells.map((point) => {
          const isBomb = bombsSet.has(point);
          return {
            point,
            mine: isBomb ? MINE_OBJECT.BOMB : MINE_OBJECT.GEM,
            mined: true,
            selected: autoAreas.some((a) => a.point === point),
          };
        });

        // Keep the selected cells visible and show reveal animation
        clearManualRevealSequence();

        // Clear previous round's cells first
        setMineAreas([]);

        // Small delay to ensure state updates, then show new cells
        setTimeout(() => {
          setMineAreas(revealedAreas);

          // Play sounds for revealed areas
          revealedAreas.forEach((tile) => {
            const revealType = tile.mine === MINE_OBJECT.BOMB ? "bomb" : "gem";
            triggerRevealAnimation(tile.point, revealType);
            playSound(revealType);
          });
        }, 50);

        // Handle game result
        if (result === GAME_RESULT.LOSS) {
          console.log("💥 Round result: LOSS - revealing all boxes");
          setResult({ odds: 0, profit: 0 });
          setResultVisible(false);

          // If loss, reveal remaining boxes after a delay
          setTimeout(() => {
            const finalBoard = mergeWithBombs(bombsSet, revealedAreas, { revealBombs: true, revealAllSafe: true });
            startManualRevealSequence(finalBoard, revealedAreas);
          }, 600);
        } else if (result === GAME_RESULT.CASHED_OUT) {
          console.log("💰 Round result: CASHED_OUT - showing profit:", rewardAmount);
          setResult({
            odds: rewardMultiplier || 0,
            profit: rewardAmount || 0,
          });
          setResultVisible(true);

          // Also reveal remaining boxes for CASHED_OUT (so user can see the full board)
          setTimeout(() => {
            const finalBoard = mergeWithBombs(bombsSet, revealedAreas, { revealBombs: true, revealAllSafe: true });
            startManualRevealSequence(finalBoard, revealedAreas);
          }, 600);

          // Clear cells after showing result for a moment (if not final round)
          if (autoStatus !== AUTO_GAME_STATUS.FINISHED && autoStatus !== AUTO_GAME_STATUS.STOPPED && autoStatus !== AUTO_GAME_STATUS.WALLET_RAN_OUT) {
            console.log("⏭️ Preparing for next round...");
            // Calculate delay based on number of remaining boxes to reveal
            const remainingBoxes = TOTAL_TILES - revealedAreas.length;
            const revealDelay = remainingBoxes * MANUAL_REVEAL_DELAY + 1000;
            setTimeout(() => {
              setMineAreas([]);
              setResultVisible(false);
            }, revealDelay); // Wait for reveal animation to complete before clearing
          }
        }
      }

      // Handle auto game status (final round or stopped)
      if (autoStatus === AUTO_GAME_STATUS.STOPPED || autoStatus === AUTO_GAME_STATUS.FINISHED || autoStatus === AUTO_GAME_STATUS.WALLET_RAN_OUT) {
        console.log("🏁 Auto game ending with status:", autoStatus);

        // Show completion message
        if (autoStatus === AUTO_GAME_STATUS.FINISHED) {
          toast.success("Auto betting completed");
        }

        // If there's gameData, reveal all remaining boxes
        if (gameData) {
          const { mines } = gameData;
          const bombsSet = new Set(mines);
          const flippedCells = gameData.flippedCells || autoAreas.map(a => a.point);

          const revealedAreas = flippedCells.map((point) => {
            const isBomb = bombsSet.has(point);
            return {
              point,
              mine: isBomb ? MINE_OBJECT.BOMB : MINE_OBJECT.GEM,
              mined: true,
              selected: autoAreas.some((a) => a.point === point),
            };
          });

          // Reveal remaining boxes after the selected cells are shown
          setTimeout(() => {
            const finalBoard = mergeWithBombs(bombsSet, revealedAreas, { revealBombs: true, revealAllSafe: true });
            startManualRevealSequence(finalBoard, revealedAreas);
          }, 600);
        }

        // Reset auto game state after a delay to allow animations to complete
        setTimeout(() => {
          setLoading(false);
          statusRef.current = GAME_STATUS.READY;
          setStatus(GAME_STATUS.READY);
        }, 1000);
        return;
      }
    };

    socket.on(SOCKET_EVENTS.MINES_GAME_FINISHED, handleMinesGameFinished);
    socket.on(SOCKET_EVENTS.USER_GAME_FINISHED, handleUserGameFinished);
    socket.on(SOCKET_EVENTS.MINES_AUTO_GAME_UPDATED, handleAutoGameUpdated);

    return () => {
      socket.off(SOCKET_EVENTS.MINES_GAME_FINISHED, handleMinesGameFinished);
      socket.off(SOCKET_EVENTS.USER_GAME_FINISHED, handleUserGameFinished);
      socket.off(SOCKET_EVENTS.MINES_AUTO_GAME_UPDATED, handleAutoGameUpdated);
    };
  }, [socket, mineCount, betAmount, autoAreas, startManualRevealSequence, clearManualRevealSequence, runManualRevealQueue, triggerRevealAnimation, playSound]);



  const endRoundWithLoss = useCallback(
    (currentAreas) => {
      const bombs = bombsRef.current ?? new Set();
      const revealed = mergeWithBombs(bombs, currentAreas, { revealBombs: true, revealAllSafe: true });
      startManualRevealSequence(revealed, currentAreas);
      statusRef.current = GAME_STATUS.READY;
      setStatus(GAME_STATUS.READY);
      setResult({ odds: 0, profit: 0 });
      setResultVisible(false);
      bombsRef.current = null;
    },
    [startManualRevealSequence]
  );
  const resetGame = useCallback(() => {
    clearManualRevealSequence();
    setResultVisible(false);
    setMineAreas([]);
    statusRef.current = GAME_STATUS.READY;
    setStatus(GAME_STATUS.READY);
    setLoading(false);
    bombsRef.current = null;
    setRevealState(null);
    setGameId(null);
    gameIdRef.current = null;
  }, [clearManualRevealSequence]);

  const ensureBetAmount = useCallback(() => {
    if (betAmount <= 0) {
      setAreaFlag(false);
      return false;
    }
    setAreaFlag(true);
    return true;
  }, [betAmount]);

  const createBet = useCallback(() => {
    // Check if user is logged in
    if (!isLoggedIn) {
      toast.error(TOAST_CONFIG.TOAST_MESSAGES.LOGIN_REQUIRED);
      return;
    }

    if (loading || status === GAME_STATUS.LIVE) return;
    if (!ensureBetAmount()) return;
    resetGame();

    // Emit minesStartManual event
    if (socket) {
      setLoading(true);
      socket.emit(SOCKET_EVENTS.MINES_START_MANUAL, {
        mines: mineCount,
        bet: betAmount,
      }, (response) => {
        setLoading(false);
        // Handle error response (can be array or object)
        let error = null;
        if (Array.isArray(response) && response.length > 0) {
          error = response[0];
        } else if (response && (response.status === false || response.statusCode === 400)) {
          error = response;
        }

        if (error && (error.status === false || error.statusCode === 400)) {
          toast.error(error.message || "Failed to start game", {
            toastId: TOAST_CONFIG.TOAST_IDS.PLACE_BET_ERROR,
          });
          return;
        }

        console.log("minesStartManual response", response);

        // Handle response with gameId
        if (response && response.data && response.data.gameId) {
          setGameId(response.data.gameId);
          gameIdRef.current = response.data.gameId;
          statusRef.current = GAME_STATUS.LIVE;
          setStatus(GAME_STATUS.LIVE);
          setResultVisible(false);
        } else {
          // Fallback or error if no gameId
          toast.error("Invalid response from server");
        }
      });
    } else {
      // Fallback to client-side generation if socket not available (or show error)
      console.warn("Socket not available, falling back to client-side (dev mode)");
      bombsRef.current = generateBombSet(mineCount);
      statusRef.current = GAME_STATUS.LIVE;
      setStatus(GAME_STATUS.LIVE);
      setResultVisible(false);
    }
  }, [ensureBetAmount, loading, mineCount, resetGame, socket, betAmount, status]);

  const endRoundWithWin = useCallback(
    (currentAreas) => {
      const bombs = bombsRef.current ?? new Set();
      const stats = calculateMinesGame(mineCount, currentAreas.length, betAmount);
      setResult({
        odds: stats.probability,
        profit: stats.roundedWinAmount,
      });
      setResultVisible(true);
      const revealed = mergeWithBombs(bombs, currentAreas, { revealBombs: true, revealAllSafe: true });
      setMineAreas(revealed);
      statusRef.current = GAME_STATUS.READY;
      setStatus(GAME_STATUS.READY);
      bombsRef.current = null;
    },
    [betAmount, mineCount]
  );




  const placeBet = useCallback(
    (point) => {
      if (status !== GAME_STATUS.LIVE || loading) {
        toast.error(TOAST_CONFIG.TOAST_MESSAGES.PLACE_BET_ERROR, {
          toastId: TOAST_CONFIG.TOAST_IDS.PLACE_BET_ERROR,
        });
        return;
      }
      if (mineAreas.find((m) => m.point === point)) return;

      const currentGameId = gameIdRef.current;
      if (!currentGameId) {
        toast.error("Game not started. Please start a new game.");
        return;
      }

      // Emit minesFlipCell event
      if (socket) {
        socket.emit(SOCKET_EVENTS.MINES_FLIP_CELL, {
          cellIndex: point,
          gameId: currentGameId,
        }, (response) => {
          console.log("minesFlipCell response", response);

          // Handle error response
          if (Array.isArray(response) && response.length > 0) {
            const error = response[0];
            if (error.status === false || error.statusCode === 400) {
              toast.error(error.message || "Failed to flip cell", {
                toastId: TOAST_CONFIG.TOAST_IDS.PLACE_BET_ERROR,
              });
              return;
            }
          } else if (response && (response.status === false || response.statusCode === 400)) {
            toast.error(response.message || "Failed to flip cell", {
              toastId: TOAST_CONFIG.TOAST_IDS.PLACE_BET_ERROR,
            });
            return;
          }

          // Handle successful response
          if (response && response.status === true && response.data) {
            const isSafe = response.data.isSafe;
            const isBomb = !isSafe;

            const updated = [
              ...mineAreas,
              {
                point,
                mine: isBomb ? MINE_OBJECT.BOMB : MINE_OBJECT.GEM,
                mined: true,
                selected: true,
              },
            ];

            // Trigger animation and sound
            triggerRevealAnimation(point, isBomb ? "bomb" : "gem");
            playSound(isBomb ? "bomb" : "gem");

            if (isBomb) {
              // Hit a bomb - let minesGameFinished handle the game end logic
              // Just update local state for immediate feedback if needed, or do nothing
              // We return here to avoid further processing until the event arrives
              return;
            }

            // Safe cell - update UI and check if game should continue
            setMineAreas(updated);

            // Check if all safe cells are revealed (win condition)
            if (updated.length >= TOTAL_TILES - mineCount) {
              playSound("win");
              // endRoundWithWin(updated); // Let socket handle win too? 
              // Usually win is handled by cashout or auto-finish. 
              // If manual play, user must cashout? Or auto-cashout on last tile?
              // If last tile, backend should send minesGameFinished with win result.
            }
          }
        });
      } else {
        // Fallback to client-side logic if socket not available
        const bombs = bombsRef.current;
        if (!bombs) return;
        const isBomb = bombs.has(point);
        const updated = [
          ...mineAreas,
          {
            point,
            mine: isBomb ? MINE_OBJECT.BOMB : MINE_OBJECT.GEM,
            mined: true,
            selected: true,
          },
        ];
        triggerRevealAnimation(point, isBomb ? "bomb" : "gem");
        playSound(isBomb ? "bomb" : "gem");

        if (isBomb) {
          endRoundWithLoss(updated);
          return;
        }
        setMineAreas(updated);
        if (updated.length >= TOTAL_TILES - mineCount) {
          playSound("win");
          endRoundWithWin(updated);
        }
      }
    },
    [endRoundWithLoss, endRoundWithWin, loading, mineAreas, mineCount, playSound, socket, status, triggerRevealAnimation]
  );

  const cashout = useCallback(() => {
    if (status !== GAME_STATUS.LIVE || mineAreas.length === 0) return;

    const currentGameId = gameIdRef.current;
    if (!currentGameId) {
      toast.error("Game not started. Please start a new game.");
      return;
    }

    // Emit minesGameCashedOut event
    if (socket) {
      socket.emit(SOCKET_EVENTS.MINES_GAME_CASHED_OUT, {
        gameId: currentGameId,
      }, (response) => {
        console.log("MinesGameCashedOut response:", response);

        // Handle successful cashout
        if (response && response.status === true && response.data) {
          const { mines, flippedCells, rewardAmount, rewardMultiplier } = response.data;

          // Convert mines array to Set
          const bombsSet = new Set(mines);
          bombsRef.current = bombsSet;

          // Show result
          setResult({
            odds: rewardMultiplier || 0,
            profit: rewardAmount || 0,
          });
          setResultVisible(true);
          playSound("win");

          // Build the revealed areas from flippedCells
          const revealedAreas = flippedCells.map((point) => {
            const isBomb = bombsSet.has(point);
            return {
              point,
              mine: isBomb ? MINE_OBJECT.BOMB : MINE_OBJECT.GEM,
              mined: true,
              selected: true,
            };
          });

          // Note: The reveal sequence is handled by the handleMinesGameFinished socket event
          // No need to call startManualRevealSequence here to avoid duplicate animations

          // Reset game status
          statusRef.current = GAME_STATUS.READY;
          setStatus(GAME_STATUS.READY);
          setLoading(false);
        } else {
          // Handle error
          toast.error(response?.message || "Failed to cash out");
        }
      });
    } else {
      // Fallback to client-side logic if socket not available
      endRoundWithWin(mineAreas);
    }
  }, [endRoundWithWin, mineAreas, socket, status, playSound]);

  const randomBet = useCallback(() => {
    if (status !== GAME_STATUS.LIVE) return;
    const taken = new Set(mineAreas.map((m) => m.point));
    const available = Array.from({ length: TOTAL_TILES }, (_, i) => i).filter(
      (point) => !taken.has(point)
    );
    if (available.length === 0) return;
    const next = available[Math.floor(Math.random() * available.length)];
    placeBet(next);
  }, [mineAreas, placeBet, status]);

  const selectArea = useCallback(
    (point) => {
      if (status === GAME_STATUS.LIVE) return;
      const autoIndex = autoAreas.findIndex((m) => m.point === point);
      if (autoIndex === -1) {
        setAutoAreas((prev) => [...prev, { point, mine: null, mined: false }]);
      } else {
        setAutoAreas((prev) => prev.filter((_, index) => index !== autoIndex));
      }
    },
    [autoAreas, status]
  );

  const handleAmountChange = useCallback(
    (amount) => {
      if (status === GAME_STATUS.READY) {
        setBetAmount(amount);
      }
    },
    [status]
  );

  const handleTabChange = useCallback(
    (value) => {
      if (status === GAME_STATUS.READY) {
        setActiveTab(value);
        resetGame();
      }
    },
    [resetGame, status]
  );

  const handleBetCount = useCallback((value) => {
    if (value >= 0) {
      setAutoCount(value);
      autoRoundsRef.current = value;
    }
  }, []);

  const stopBet = useCallback(() => {
    clearManualRevealSequence();
    if (autoTimerRef.current) {
      clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
    if (autoSequenceTimerRef.current) {
      clearTimeout(autoSequenceTimerRef.current);
      autoSequenceTimerRef.current = null;
    }
    if (revealTimeoutRef.current) {
      clearTimeout(revealTimeoutRef.current);
      revealTimeoutRef.current = null;
    }

    // Emit minesAutoGameStopped event if auto game is active
    const currentAutoGameId = autoGameIdRef.current;
    if (currentAutoGameId && socket) {
      socket.emit(SOCKET_EVENTS.MINES_AUTO_GAME_STOPPED, {
        autoGameId: currentAutoGameId,
      });
    }

    setLoading(false);
    statusRef.current = GAME_STATUS.READY;
    setStatus(GAME_STATUS.READY);
    setResultVisible(false);
    setMineAreas([]);
    setRevealState(null);
    setAutoGameId(null);
    autoGameIdRef.current = null;
  }, [clearManualRevealSequence, socket, setAutoGameId]);

  const scheduleNextAutoRound = useCallback((callback) => {
    if (autoTimerRef.current) {
      clearTimeout(autoTimerRef.current);
    }
    autoTimerRef.current = setTimeout(() => {
      setResultVisible(false);
      setMineAreas([]);
      callback();
    }, 1500);
  }, []);

  const runAutoRound = useCallback(() => {
    if (statusRef.current !== GAME_STATUS.LIVE) return;
    if (autoAreas.length === 0) {
      stopBet();
      return;
    }

    const bombs = generateBombSet(mineCount);
    bombsRef.current = bombs;
    const picks = autoAreas.map((a) => a.point);
    if (picks.length === 0) {
      stopBet();
      return;
    }

    const revealDelay = 600;

    const proceedToNextRound = (hitBomb, finalBoard) => {
      // Mark pre-selected areas as selected
      const finalBoardWithSelection = finalBoard.map((tile) => {
        const wasPreSelected = autoAreas.some((area) => area.point === tile.point);
        return {
          ...tile,
          selected: wasPreSelected || tile.selected,
        };
      });
      setMineAreas(finalBoardWithSelection);

      let shouldAbort = false;

      if (hitBomb && stopLossA) {
        setLossA((prev) => {
          const next = prev + betAmount;
          if (next >= stopLossA) {
            shouldAbort = true;
            return 0;
          }
          return next;
        });
      } else if (!hitBomb && stopProfitA) {
        setProfitA((prev) => {
          const next = prev + betAmount;
          if (next >= stopProfitA) {
            shouldAbort = true;
            return 0;
          }
          return next;
        });
      }

      if (shouldAbort) {
        stopBet();
        return;
      }

      autoSequenceTimerRef.current = setTimeout(() => {
        let shouldContinue = false;
        if (autoRoundsRef.current === 0) {
          shouldContinue = true;
        } else if (autoRoundsRef.current > 0) {
          autoRoundsRef.current -= 1;
          setAutoCount(autoRoundsRef.current);
          shouldContinue = autoRoundsRef.current > 0;
        }

        if (shouldContinue && statusRef.current === GAME_STATUS.LIVE) {
          scheduleNextAutoRound(runAutoRound);
        } else {
          stopBet();
        }
      }, revealDelay);
    };

    const revealRemainingBoxes = (bombs, revealed, hitBomb) => {
      const finalBoard = mergeWithBombs(bombs, revealed, { revealBombs: true, revealAllSafe: true });
      const revealedPoints = new Set(revealed.map((r) => r.point));
      const remainingTiles = finalBoard.filter((tile) => !revealedPoints.has(tile.point));

      if (remainingTiles.length === 0) {
        // No remaining boxes, proceed to next round
        proceedToNextRound(hitBomb, finalBoard);
        return;
      }

      if (REVEAL_ANIMATION === REVEAL_ANIMATION_TYPE.REVEAL_ALL) {
        // Reveal all at once
        const finalBoardWithSelection = finalBoard.map((tile) => {
          const wasPreSelected = autoAreas.some((area) => area.point === tile.point);
          return {
            ...tile,
            selected: wasPreSelected || tile.selected,
          };
        });
        setMineAreas(finalBoardWithSelection);
        remainingTiles.forEach((tile) => {
          triggerRevealAnimation(tile.point, tile.mine === MINE_OBJECT.BOMB ? "bomb" : "gem");
          playSound(tile.mine === MINE_OBJECT.BOMB ? "bomb" : "gem");
        });
        proceedToNextRound(hitBomb, finalBoardWithSelection);
        return;
      }

      // Reveal remaining boxes one by one (default behavior)
      let currentIndex = 0;
      const revealNext = () => {
        if (currentIndex >= remainingTiles.length || statusRef.current !== GAME_STATUS.LIVE) {
          // All boxes revealed, proceed to next round
          const finalBoardWithSelection = finalBoard.map((tile) => {
            const wasPreSelected = autoAreas.some((area) => area.point === tile.point);
            return {
              ...tile,
              selected: wasPreSelected || tile.selected,
            };
          });
          setMineAreas(finalBoardWithSelection);
          proceedToNextRound(hitBomb, finalBoardWithSelection);
          return;
        }

        const tile = remainingTiles[currentIndex];
        setMineAreas((prev) => {
          const exists = prev.some((area) => area.point === tile.point);
          if (exists) return prev;
          const wasPreSelected = autoAreas.some((area) => area.point === tile.point);
          return [
            ...prev,
            {
              ...tile,
              selected: wasPreSelected || tile.selected,
            },
          ];
        });

        triggerRevealAnimation(tile.point, tile.mine === MINE_OBJECT.BOMB ? "bomb" : "gem");
        playSound(tile.mine === MINE_OBJECT.BOMB ? "bomb" : "gem");

        currentIndex++;
        autoSequenceTimerRef.current = setTimeout(revealNext, MANUAL_REVEAL_DELAY);
      };

      revealNext();
    };

    const finishRound = (hitBomb, revealed) => {
      // Reveal remaining boxes one by one, then proceed to next round
      revealRemainingBoxes(bombs, revealed, hitBomb);
    };

    const revealStep = (index, revealed) => {
      if (statusRef.current !== GAME_STATUS.LIVE) return;

      const point = picks[index];
      const isBomb = bombs.has(point);
      const wasPreSelected = autoAreas.some((area) => area.point === point);
      const updated = [
        ...revealed,
        {
          point,
          mine: isBomb ? MINE_OBJECT.BOMB : MINE_OBJECT.GEM,
          mined: true,
          selected: wasPreSelected,
        },
      ];
      setMineAreas(updated);
      triggerRevealAnimation(point, isBomb ? "bomb" : "gem");

      const stats = calculateMinesGame(mineCount, updated.length, betAmount);
      setResult({
        odds: stats.probability,
        profit: stats.roundedWinAmount,
      });
      setResultVisible(true);

      if (isBomb) {
        setResult({ odds: 0, profit: 0 });
        setResultVisible(false);
        autoSequenceTimerRef.current = setTimeout(() => finishRound(true, updated), revealDelay);
        return;
      }

      if (index === picks.length - 1) {
        autoSequenceTimerRef.current = setTimeout(() => finishRound(false, updated), revealDelay);
        return;
      }

      autoSequenceTimerRef.current = setTimeout(() => revealStep(index + 1, updated), revealDelay);
    };

    revealStep(0, []);
  }, [
    autoAreas,
    betAmount,
    mineCount,
    playSound,
    scheduleNextAutoRound,
    stopBet,
    stopLossA,
    stopProfitA,
    triggerRevealAnimation,
  ]);

  const autoBet = useCallback(() => {
    // Check if user is logged in
    if (!isLoggedIn) {
      toast.error(TOAST_CONFIG.TOAST_MESSAGES.LOGIN_REQUIRED);
      return;
    }

    if (loading || status === GAME_STATUS.LIVE) return;
    if (!ensureBetAmount()) return;
    if (autoBetCount === 0 && autoRoundsRef.current === 0) {
      // If 0, it means infinite, but we need to set it to something to start
      // Or handle as infinite. For now let's assume 0 means infinite in UI but we handle logic
    }

    if (autoAreas.length === 0) {
      setAreaFlag(false);
      return;
    }

    const flippedCells = autoAreas.map((a) => a.point);

    // Emit minesStartAuto event
    if (socket) {
      socket.emit(SOCKET_EVENTS.MINES_START_AUTO, {
        bet: betAmount,
        mines: mineCount,
        rounds: autoBetCount === 0 ? 999999 : autoBetCount, // 0 means infinity, use large number
        onWinAction: onWinAction,
        onWinIncreasePercentage: onWinP,
        onLossAction: onLossAction,
        onLossIncreasePercentage: onLossP,
        flippedCells: flippedCells,
        stopOnProfit: stopProfitA,
        stopOnLoss: stopLossA,
      }, (response) => {
        console.log("minesStartAuto response:", response);

        // Handle error response (can be array or object)
        let error = null;
        if (Array.isArray(response) && response.length > 0) {
          error = response[0];
        } else if (response && (response.status === false || response.statusCode === 400)) {
          error = response;
        }

        if (error && (error.status === false || error.statusCode === 400)) {
          toast.error(error.message || "Failed to start auto bet", {
            toastId: TOAST_CONFIG.TOAST_IDS.PLACE_BET_ERROR,
          });
          setLoading(false);
          setAreaFlag(false);
          return;
        }
        console.log("auto response", response);


        // Handle response with autoGameId - check both response.autoGameId and response.data.autoGameId
        const autoGameId = response?.autoGameId || response?.data?.autoGameId;

        console.log("Extracted autoGameId:", autoGameId);

        if (autoGameId) {
          setAutoGameId(autoGameId);
          autoGameIdRef.current = autoGameId;
          setAreaFlag(true);
          setLoading(true);
          autoRoundsRef.current = autoBetCount;
          statusRef.current = GAME_STATUS.LIVE;
          setStatus(GAME_STATUS.LIVE);
          setResultVisible(false);
          setMineAreas([]);
        } else {
          console.warn("No autoGameId found in response, falling back to client-side");
          // Fallback to client-side if no response
          setAreaFlag(true);
          setLoading(true);
          autoRoundsRef.current = autoBetCount;
          statusRef.current = GAME_STATUS.LIVE;
          setStatus(GAME_STATUS.LIVE);
          setResultVisible(false);
          setMineAreas([]);
          runAutoRound();
        }
      });
    } else {
      // Fallback to client-side logic if socket not available
      setAreaFlag(true);
      setLoading(true);
      autoRoundsRef.current = autoBetCount;
      statusRef.current = GAME_STATUS.LIVE;
      setStatus(GAME_STATUS.LIVE);
      setResultVisible(false);
      setMineAreas([]);
      runAutoRound();
    }
  }, [autoAreas, autoBetCount, betAmount, ensureBetAmount, loading, mineCount, onLossAction, onLossP, onWinAction, onWinP, runAutoRound, socket, status]);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  useEffect(() => {
    return () => {
      if (autoTimerRef.current) {
        clearTimeout(autoTimerRef.current);
      }
      if (autoSequenceTimerRef.current) {
        clearTimeout(autoSequenceTimerRef.current);
      }
      if (revealTimeoutRef.current) {
        clearTimeout(revealTimeoutRef.current);
      }
      clearManualRevealSequence();
    };
  }, [clearManualRevealSequence]);

  useEffect(() => {
    if (autoAreas.length > 0) {
      setAreaFlag(true);
    }
  }, [autoAreas.length]);

  // Game header bar handlers
  const handleInfoClick = () => {
    console.log("Info clicked");
    // TODO: Show game info modal
  };

  const handleFullscreenClick = () => {
    console.log("Fullscreen clicked");
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  const handleStatsClick = () => {
    console.log("Stats clicked");
    // TODO: Show statistics modal
  };

  const handleSettingsClick = () => {
    console.log("Settings clicked");
    // TODO: Show settings modal
  };

  const renderMineCount = () => (
    <div className="mt-0 flex flex-col">
      <div className="bet-bxout p-4">
        <div className="flex justify-between mb-3">
          <p className={`text-xs font-semibold text-[15px] leading-[18px] flex items-center text-[#7AC753]`}>Bomb Count</p>
        </div>
        <div
          className={`flex items-center ${disabled ? "bg-transparent" : "bet-custom-input"
            } rounded-full`}
        >
          <div className="mine-bomb">
            <img src={IMAGES.MineBomb}></img>
          </div>
          <div className="px-4 w-[10px] font-semibold text-[15px] leading-[18px] flex items-center text-white">{mineCount}</div>
          <div className="range-slider w-full">
            <input
              type="range"
              min="1"
              max="24"
              disabled={disabled}
              value={mineCount}
              onChange={(event) => setMineCount(Number(event.target.value))}
              className="mx-2 custom-range-slider w-full h-2 bg-[#879097] rounded-lg cursor-pointer"
            />
          </div>
          <div className="px-4 font-semibold text-[15px] leading-[18px] flex items-center text-white">24</div>

          {/* <img src={IMAGES.MineDiamond}></img> */}

        </div>
      </div>
    </div>
  );

  const renderMineStatus = () => (
    <div className="bet-bxout p-4 flex w-full">
      <div className="mt-2 grid grid-cols-2 gap-4 w-full">
        <div className="flex flex-col">
          <p className={`text-[15px] font-semibold mb-3 w-full ${disabled ? "text-[#7AC753]" : "text-white"}`}>Mines</p>
          <div className="bet-custom-input w-full gap-2">
            <input
              value={mineCount}
              disabled
              className="bg-transparent text-white/20 w-full text-[15px]"
            />
          </div>
        </div>
        <div className="flex flex-col">
          <p className={`text-[15px] font-semibold mb-3 w-full ${disabled ? "text-[#7AC753]" : "text-white font-semibold"}`}>Safe tiles</p>
          <div className="bet-custom-input w-full gap-2">
            <input
              value={TOTAL_TILES - mineCount - mineAreas.length}
              disabled
              className="bg-transparent text-white/20 w-full text-[15px]"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderRandomPickBtn = () => (
    <div className="mt-0 w-full">

      <SecondaryButton onClick={randomBet} className="button-secondary-green w-full" disabled={status !== GAME_STATUS.LIVE}>
        Random Pick
      </SecondaryButton>

    </div>
  );
  const isActionDisabled = ({ isAuto, betAmount, loading, status, autoAreas, isRevealingAll }) => {
    const hasValidBet = betAmount > 0;
    const isLive = status === GAME_STATUS.LIVE;

    if (isAuto) {
      return !isLive || !hasValidBet || loading || autoAreas.length === 0;
    }

    return !hasValidBet || (loading && !isLive) || isRevealingAll;
  }

  const renderActionButton = () => {
    const disabledAction = isAuto
      ? status === GAME_STATUS.LIVE
        ? false
        : betAmount <= 0 || loading || autoAreas.length === 0
      : betAmount <= 0 || (status !== GAME_STATUS.LIVE && loading) || isRevealingAll;

    const label =
      status === GAME_STATUS.LIVE
        ? (isAuto ? GAME_STRINGS.BUTTONS.STOP_AUTOBET : GAME_STRINGS.BUTTONS.CASHOUT)
        : isAuto ? GAME_STRINGS.BUTTONS.START_AUTOBET : GAME_STRINGS.BUTTONS.BET;

    const handleClick = () => {
      if (!isAuto) {
        if (status === GAME_STATUS.LIVE) {
          cashout();
        } else {
          createBet();
        }
      } else if (status === GAME_STATUS.LIVE) {
        stopBet();
      } else {
        autoBet();
      }
    };

    return (
      <div className="mt-0 w-full">


        <PrimaryButton className="basic-green-button w-full" disabled={disabledAction} onClick={handleClick}>
          <span className="flex items-center gap-2">
            {label}
          </span>
        </PrimaryButton>

        <div className="mine-button-bx w-full">
          {/* <PrimaryButton className="basic-green-button w-full">
              <span className="flex items-center gap-2">
                Random Pick
              </span>
            </PrimaryButton> */}
        </div>


      </div>
    );
  };

  const renderStopProfitAmount = () => (
    <div className="mt-0 flex flex-col">
      <div className="bet-bxout p-4">
        <div className="flex justify-between mb-3">
          <p className={`text-[15px] text-[#7AC753] font-semibold`}>Stop on Profit</p>
        </div>
        <div
          className={`flex w-full items-center ${disabled ? "bg-transparent" : ""
            } rounded-full `}
        >
          <div className="bet-custom-input w-full gap-2">


            <div className="flex items-center justify-center p-1 w-[30px]">
              {currencyIconElement}
            </div>
            <input
              disabled={disabled}
              type="number"
              min={0}
              value={stopProfitA || ""}
              onChange={(event) => {
                const val = event.target.value;
                if (val === "" || val === null) {
                  setStopProfitA(0);
                } else {
                  setStopProfitA(Number(val));
                }
              }}
              onBlur={(event) => {
                if (event.target.value === "") {
                  setStopProfitA(0);
                }
              }}
              placeholder="0"
              className={`${disabled ? "bg-[#172c38]" : "bg-[#0f212e]"} text-white w-[90%] text-sm focus:outline-none`}
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderStopLossAmount = () => (
    <div className="mt-0 flex flex-col">
      <div className="bet-bxout p-4">
        <div className="flex justify-between mb-3">
          <p className={`text-[15px] text-[#7AC753] font-semibold`}>Stop on Loss</p>
        </div>
        <div
          className={`flex w-full items-center ${disabled ? "bg-transparent" : ""
            } `}
        >
          <div className="bet-custom-input w-full gap-2">
            <div className="flex items-center justify-center p-1 w-[30px]">
              {currencyIconElement}
            </div>
            <input
              disabled={disabled}
              type="number"
              min={0}
              value={stopLossA || ""}
              onChange={(event) => {
                const val = event.target.value;
                if (val === "" || val === null) {
                  setStopLossA(0);
                } else {
                  setStopLossA(Number(val));
                }
              }}
              onBlur={(event) => {
                if (event.target.value === "") {
                  setStopLossA(0);
                }
              }}
              placeholder="0"
              className={`${disabled ? "bg-[#172c38]" : "bg-[#0f212e]"} text-white w-full text-sm focus:outline-none`}
            />
          </div>


        </div>
      </div>
    </div>
  );

  const renderManualControls = () => {
    const manualContent = (
      <div className="flex flex-col gap-3">
        <AmountInput
          value={betAmount}
          onChange={handleAmountChange}
          disabled={disabled}
          currency={currency}
          onCurrencyChange={setCurrency}
        />
        {status === GAME_STATUS.READY ? renderMineCount() : renderMineStatus()}
        {status === GAME_STATUS.LIVE && (
          <>
            <ProfitAmount
              disabled={disabled}
              multiplier={profitAndOdds.probability}
              profit={profitAndOdds.roundedWinAmount}
              icon={currencyIconElement}
            />

          </>
        )}
        {renderActionButton()}
        {renderRandomPickBtn()}
        <div className="mine-button-bx w-full">
          <p className="font-semibold">Max Win: <span className="text-[#7AC753]">$1,000,000</span></p>
        </div>
      </div>
    );

    return manualContent;
  };

  const renderAutoControls = () => {
    const autoContent = (
      <div className="auto-bets flex flex-col gap-3 w-full">
        <div className="max-h-[400px] flex flex-col gap-3 overflow-y-auto mb-3">
          <AmountInput
            value={betAmount}
            onChange={handleAmountChange}
            disabled={disabled}
            currency={currency}
            onCurrencyChange={setCurrency}
          />
          {renderMineCount()}
          <BetNumberInput value={autoBetCount} disabled={disabled} onChange={handleBetCount} />
          <MineCustomInput onChange={setOnWinP} value={onWinP} label="On Win" disabled={disabled} />
          <MineCustomInput onChange={setOnLossP} value={onLossP} label="On Loss" disabled={disabled} />
          {renderStopProfitAmount()}
          {renderStopLossAmount()}
        </div>
        {renderActionButton()}
        <div className="mine-button-bx w-full mt-0">
          <p className="font-semibold">Max Win: <span className="text-[#7AC753]">$1,000,000</span></p>
        </div>
      </div>
    );

    return autoContent;
  };

  return (
    <>
      <MinesWrapper className="mines-wrapper rounded-[6px] my-8">

        <div className="max-w-[400px] mx-auto md:max-w-none w-full justify-center game-area mb-8 md:mb-0 md:p-8 game-outer lg:max-w-none">
          <div className={`${isMobile ? "flex flex-col items-center gap-6" : "flex flex-col-reverse gap-6 max-w-[400px] lg:max-w-none mx-auto flex-col lg:flex-row"} w-full`}>
            {!isMobile && (
              <aside className="xl:w-[363px] lg:max-w-[363px] p-6 flex-shrink-0 game-settings">
                <GameBetPanel
                  className="game-bet-panel"
                  activeTab={isAuto ? "auto" : "manual"}
                  onTabChange={(tab) => handleTabChange(tab === "auto" ? 1 : 0)}
                  manualContent={renderManualControls()}
                  autoContent={renderAutoControls()}
                  disabled={disabled}
                />
              </aside>
            )}

            <div className="flex items-start w-full playgame-container max-w-[400px] lg:max-w-none mx-auto relative">
              <div className={`${isMobile ? "w-full p-6" : "w-full p-6"} relative`}>
                <div className={`grid grid-cols-5 gap-2.5 ${!areaFlag ? "animate-bounding2" : ""}`}>
                  {Array.from({ length: TOTAL_TILES }).map((_, index) => {
                    const mine = mineAreas.find((m) => m.point === index);
                    const auto = isAuto ? autoAreas.some((m) => m.point === index) : false;
                    const handler = isAuto ? selectArea : placeBet;
                    const isRevealing = revealState?.point === index;
                    return (
                      <div
                        key={index}
                        className={`overflow-hidden max-h-[126px] mine-game-boxes ${mineAreas.length === 0 ? "animate-zoomIn" : ""}`}
                      >
                        <MineButton
                          point={index}
                          mine={mine}
                          isAuto={auto}
                          onClick={handler}
                          isRevealing={isRevealing}
                          revealType={revealState?.type}
                        />
                      </div>
                    );
                  })}
                </div>
                <GameResultModal
                  visible={resultVisible}
                  data={{
                    odds: result.odds,
                    profit: result.profit,
                    icon: currencyIconElement,
                  }}
                />
              </div>
            </div>



            {isMobile && (
              <div className="w-full p-8 bet-block">
                <GameBetPanel
                  activeTab={isAuto ? "auto" : "manual"}
                  onTabChange={(tab) => handleTabChange(tab === "auto" ? 1 : 0)}
                  manualContent={renderManualControls()}
                  autoContent={renderAutoControls()}
                  disabled={disabled}
                />
              </div>
            )}
          </div>
        </div>



        <GameHeaderBar
          className="game-header-bar"
          onInfoClick={handleInfoClick}
          onFullscreenClick={handleFullscreenClick}
          onStatsClick={handleStatsClick}
          onSettingsClick={handleSettingsClick}
          fairnessContent={minesFairnessContent}
        />


      </MinesWrapper>
      {/* Game Statistics Accordion */}
      <div className="max-w-[1200px] relative -z-0">
        <GameStatsAccordion
          gameName={MINES_GAME_STATE_CONFIG.gameName}
          gameSubtitle={MINES_GAME_STATE_CONFIG.gameSubtitle}
          maxWin={MINES_GAME_STATE_CONFIG.maxWin}
          maxWinUser={MINES_GAME_STATE_CONFIG.maxWinUser}
          gameIcon={MINES_GAME_STATE_CONFIG.gameIcon}
          tabs={MINES_GAME_STATE_CONFIG.tabs}
          data={MINES_GAME_STATE_CONFIG.data}
          description={MINES_GAME_STATE_CONFIG.description}
        />
      </div>
    </>


  );
};

export default MinesGame;

