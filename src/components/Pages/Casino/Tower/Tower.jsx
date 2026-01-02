import React, { useCallback, useMemo, useState, useRef, useEffect } from "react";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
import classNames from "../../../../utils/classNames";
import TowerGame from "./TowerGame";
import TowerBetPanel from "./TowerBetPanel";
import styles from "./Tower.module.css";
import useSocket from "../../../../context/SocketContext";
import GameStatsAccordion from "../../../Common/GameStatsAccordion/GameStatsAccordion";
import { TOWER_GAME_STATE_CONFIG } from "./constants";
import GameResultModal from "../../../Common/GameResultModal";
import CurrencyIcon from "../Mines/components/CurrencyIcon";
import { CURRENCIES } from "../../../Common/Inputs/CurrencyDropdown";
import { TOAST_CONFIG, GAME_TYPES, CURRENCY, DEFAULT_CURRENCY } from "../../../../constants/constants";
import { useAppSelector } from "../../../../store/hooks";
import GameLayout from "../../../Common/GameLayout";
import { useTowerFairnessContent } from "./fairnessContent";
import useGameSound from "../../../../hooks/useGameSound";

import clickSound from "../../../../assets/sounds/keno/click.wav";
import dingSound from "../../../../assets/sounds/keno/ding.wav";
import bellSound from "../../../../assets/sounds/keno/bell.wav";

const STARTING_BALANCE = 1000;
const DEFAULT_BET = 10;
const MAX_ROWS = 9;

// Difficulty settings (backend uses numbers)
const DIFFICULTY = {
    EASY: 1,
    NORMAL: 2,
    HARD: 3,
};

const DIFFICULTY_COLUMNS = {
    [DIFFICULTY.EASY]: 4,
    [DIFFICULTY.NORMAL]: 3,
    [DIFFICULTY.HARD]: 2,
};

const DIFFICULTY_NAMES = {
    [DIFFICULTY.EASY]: "easy",
    [DIFFICULTY.NORMAL]: "normal",
    [DIFFICULTY.HARD]: "hard",
};

// Socket event names (Dragon Tower API)
const SOCKET_EVENTS = {
    DRAGON_TOWER_START_MANUAL: "dragonTowerStartManual",
    DRAGON_TOWER_START_AUTO: "dragonTowerStartAuto",
    DRAGON_TOWER_AUTO_GAME_STOPPED: "dragonTowerAutoGameStopped",
    DRAGON_TOWER_AUTO_GAME_UPDATED: "dragonTowerAutoGameUpdated",
    DRAGON_TOWER_AUTO_GAME_ROUND_COMPLETE: "autoGameRoundComplete",
    DRAGON_TOWER_FLIP_CELL: "dragonTowerFlipCell",
    DRAGON_TOWER_CASHOUT: "dragonTowerGameCashedOut",
    DRAGON_TOWER_GAME_FINISHED: "dragonTowerGameFinished",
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
    PLAYING: "playing",
    RESULT: "result",
};

const createId = () => {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
        return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const Tower = () => {
    const { socket } = useSocket();
    
    const token = useAppSelector((state) => state.auth.token);
    const { t } = useTranslation();
    const towerFairnessContent = useTowerFairnessContent();

    // Initialize game sounds
    const { playSound } = useGameSound({
        click: clickSound,
        win: dingSound,
        lose: bellSound,
    });

    const [balance, setBalance] = useState(STARTING_BALANCE);
    const [betAmount, setBetAmount] = useState(DEFAULT_BET);
    const [difficulty, setDifficulty] = useState(DIFFICULTY.NORMAL);
    const [gamePhase, setGamePhase] = useState(GamePhase.BET);
    const [currentRow, setCurrentRow] = useState(MAX_ROWS - 1); // Start from bottom
    const [grid, setGrid] = useState([]);
    const [currentMultiplier, setCurrentMultiplier] = useState(1);
    const [gameResult, setGameResult] = useState(null);
    const [activeTab, setActiveTab] = useState("manual");
    const [currentGameId, setCurrentGameId] = useState(null);
    const [autoSelectedCells, setAutoSelectedCells] = useState({}); // { row: col } for auto mode path
    const [autoSelectionRow, setAutoSelectionRow] = useState(MAX_ROWS - 1); // Current row being selected in auto mode
    const [resultVisible, setResultVisible] = useState(false);

    // Auto mode state
    const [autoBetCount, setAutoBetCount] = useState(0);
    const [stopProfitA, setStopProfitA] = useState(0);
    const [stopLossA, setStopLossA] = useState(0);
    const [onWinP, setOnWinP] = useState(0);
    const [onLossP, setOnLossP] = useState(0);
    const [profitA, setProfitA] = useState(0);
    const [lossA, setLossA] = useState(0);
    const [currency, setCurrency] = useState(DEFAULT_CURRENCY);
    const [isAutoBetting, setIsAutoBetting] = useState(false);
    const autoBetTimerRef = useRef(null);
    const autoRoundsRef = useRef(0);
    const isAutoModeActiveRef = useRef(false);
    const currentAutoGameIdRef = useRef(null);

    // Currency icon for result modal
    const selectedCurrency = useMemo(
        () => CURRENCIES.find((item) => item.value === currency) || CURRENCIES[0],
        [currency]
    );
    const currencyIconElement = useMemo(
        () => <CurrencyIcon src={selectedCurrency?.icon} className="h-5 w-5" />,
        [selectedCurrency]
    );

    // Initialize grid based on difficulty
    const initializeGrid = useCallback(() => {
        const numCols = DIFFICULTY_COLUMNS[difficulty];
        const newGrid = Array(MAX_ROWS).fill(null).map(() =>
            Array(numCols).fill(null).map(() => ({
                selected: false,
                hasSkull: false,
                revealed: false,
            }))
        );
        setGrid(newGrid);
        setAutoSelectedCells({}); // Reset auto selection on difficulty change
    }, [difficulty]);

    useEffect(() => {
        initializeGrid();
    }, [initializeGrid]);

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
            SOCKET_EVENTS.DRAGON_TOWER_AUTO_GAME_STOPPED,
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

    // Handle manual game start
    const handleManualBet = useCallback(
        () => {
            if (!token) {
                toast.error(TOAST_CONFIG.TOAST_MESSAGES.LOGIN_REQUIRED);
                return false;
            }
            if (!socket) {
                toast.error(TOAST_CONFIG.TOAST_MESSAGES.SOMETHING_WENT_WRONG);
                return false;
            }

            if (!betAmount || betAmount <= 0) {
                toast.error(t("games.common.enterValidWager"));
                return false;
            }



            // Deduct balance and prepare game, but don't set to PLAYING yet
            setBalance((prev) => prev - betAmount);
            setCurrentRow(MAX_ROWS - 1);
            setCurrentMultiplier(1);
            setResultVisible(false); // Hide modal when starting new game
            initializeGrid();

            const eventData = {
                bet: betAmount,
                currency: currency,
                difficulty,
            };

            socket.emit(SOCKET_EVENTS.DRAGON_TOWER_START_MANUAL, eventData, (response) => {
                if (response?.status && response?.data) {

                    setCurrentGameId(response.data.gameId);
                    // Only set to PLAYING after we have the gameId
                    setGamePhase(GamePhase.PLAYING);
                } else {
                    // Refund balance and reset on error
                    setBalance((prev) => prev + betAmount);
                    setGamePhase(GamePhase.BET);
                    toast.error(response?.message || t("games.common.gameFailed"));
                }
            });

            return true;
        }, [socket, betAmount, balance, difficulty, initializeGrid, currency]);

    // Handle tile selection
    const handleTileSelect = useCallback((row, col) => {
        // Auto mode path selection
        if (activeTab === "auto") {
            setAutoSelectedCells(prev => {
                const newSelection = { ...prev };
                const selectionHasRow = (targetRow) =>
                    Object.prototype.hasOwnProperty.call(newSelection, targetRow);
                const findLowestUnselectedRow = () => {
                    for (let r = MAX_ROWS - 1; r >= 0; r--) {
                        if (!selectionHasRow(r)) {
                            return r;
                        }
                    }
                    return -1;
                };

                // If clicking same cell, deselect it
                if (selectionHasRow(row) && newSelection[row] === col) {
                    delete newSelection[row];
                    const nextRow = findLowestUnselectedRow();
                    setAutoSelectionRow(nextRow ?? row);
                } else {
                    // Select new cell (replaces existing selection in this row)
                    newSelection[row] = col;
                    const nextRow = findLowestUnselectedRow();
                    setAutoSelectionRow(nextRow ?? row);
                }


                return newSelection;
            });
            return;
        }




        if (!socket || !currentGameId || gamePhase !== GamePhase.PLAYING || row !== currentRow) {

            return;
        }

        const numCols = DIFFICULTY_COLUMNS[difficulty];
        // Invert row so bottom row (8) = 0, top row (0) = 8
        // This makes cellIndex start from bottom-left
        const invertedRow = (MAX_ROWS - 1) - row;
        const cellIndex = invertedRow * numCols + col;


        playSound("click");
        socket.emit(
            SOCKET_EVENTS.DRAGON_TOWER_FLIP_CELL,
            { gameId: currentGameId, cellIndex },
            (response) => {


                if (response?.status && response?.data) {
                    const { isSafe, rewardMultiplier } = response.data;

                    if (rewardMultiplier) {
                        setCurrentMultiplier(rewardMultiplier);
                    }

                    // Update grid to show the flipped tile
                    setGrid((prevGrid) => {
                        const newGrid = [...prevGrid];
                        newGrid[row] = newGrid[row].map((cell, index) => {
                            if (index === col) {
                                return {
                                    ...cell,
                                    selected: true,
                                    revealed: true,
                                    hasSkull: !isSafe,
                                };
                            }
                            return cell;
                        });
                        return newGrid;
                    });

                    if (isSafe) {
                        playSound("win");
                        // Safe tile - move to next row
                        if (row === 0) {
                            // Reached the top - wait for dragonTowerGameFinished for reward
                            console.log("Reached the top!");

                        } else {
                            // Move to next row
                            setTimeout(() => {
                                setCurrentRow(row - 1);
                            }, 300);
                        }
                    } else {
                        playSound("lose");
                        // Hit skull - dragonTowerGameFinished will handle the full reveal
                        console.log("Hit skull - waiting for game finished event");
                    }
                } else {
                    toast.error(response?.message || "Selection failed");
                }
            }
        );
    }, [socket, currentGameId, gamePhase, currentRow, difficulty, activeTab, playSound]);

    // Handle cashout
    const handleCashout = useCallback(() => {
        if (!socket || !currentGameId || gamePhase !== GamePhase.PLAYING) {
            return;
        }

        socket.emit(
            SOCKET_EVENTS.DRAGON_TOWER_CASHOUT,
            { gameId: currentGameId },
            (response) => {
                if (response?.status) {
                    console.log("Cashout initiated:", response);
                    // Wait for dragonTowerGameFinished event for the actual result
                } else {
                    toast.error(response?.message || "Cashout failed");
                }
            }
        );
    }, [socket, currentGameId, gamePhase]);

    // Start auto betting
    const startAutoBet = useCallback(
        () => {
            if (!token) {
                toast.error(TOAST_CONFIG.TOAST_MESSAGES.LOGIN_REQUIRED);
                return false;
            }

            if (isAutoModeActiveRef.current) {
                stopAutoBet();
                return;
            }

            if (!socket) {
                toast.error(TOAST_CONFIG.TOAST_MESSAGES.SOMETHING_WENT_WRONG);
                return;
            }

            if (!betAmount || betAmount <= 0) {
                toast.error(t("games.common.enterValidWager"));
                return;
            }



            const onWinAction = onWinP > 0 ? ON_WIN_ACTIONS.INCREASE : ON_WIN_ACTIONS.RESET;
            const onLossAction = onLossP > 0 ? ON_LOSS_ACTIONS.INCREASE : ON_LOSS_ACTIONS.RESET;

            // Validate auto path selection
            const selectedRows = Object.keys(autoSelectedCells).map(Number);
            if (selectedRows.length === 0) {
                toast.error(t("games.tower.selectTileForPath"));
                return;
            }

            const numCols = DIFFICULTY_COLUMNS[difficulty];
            const flippedCellsPattern = [];
            for (let row = MAX_ROWS - 1; row >= 0; row--) {
                if (Object.prototype.hasOwnProperty.call(autoSelectedCells, row)) {
                    const col = autoSelectedCells[row];
                    const invertedRow = (MAX_ROWS - 1) - row;
                    const cellIndex = invertedRow * numCols + col;
                    flippedCellsPattern.push(cellIndex);
                }
            }

            const autoGameData = {
                bet: betAmount,
                currency: currency,
                difficulty,
                rounds: autoBetCount,
                onWinAction,
                onWinIncreasePercentage: onWinAction === ON_WIN_ACTIONS.INCREASE ? onWinP : 0,
                onLossAction,
                onLossIncreasePercentage: onLossAction === ON_LOSS_ACTIONS.INCREASE ? onLossP : 0,
                flippedCells: flippedCellsPattern,
            };

            if (stopProfitA > 0) {
                autoGameData.stopOnProfit = stopProfitA;
            }
            if (stopLossA > 0) {
                autoGameData.stopOnLoss = stopLossA;
            }

            socket.emit(SOCKET_EVENTS.DRAGON_TOWER_START_AUTO, autoGameData, (response) => {
                if (response?.status && response?.data?.autoGameId) {
                    currentAutoGameIdRef.current = response.data.autoGameId;
                    isAutoModeActiveRef.current = true;
                    setIsAutoBetting(true);
                    autoRoundsRef.current = autoBetCount === 0 ? Infinity : autoBetCount;
                    setProfitA(0);
                    setLossA(0);
                    setResultVisible(false); // Hide modal when starting auto game
                    console.log("Auto game started:", response.data.autoGameId);
                } else {
                    toast.error(response?.message || t("games.common.failedToStartAuto"));
                }
            });
        }, [
        socket,
        betAmount,
        balance,
        difficulty,
        autoBetCount,
        onWinP,
        onLossP,
        stopProfitA,
        stopLossA,
        stopAutoBet,
        autoSelectedCells,
        currency
    ]);

    // Listen for auto game updates
    useEffect(() => {
        if (!socket) return;

        const handleAutoGameUpdate = (data) => {


            if (!isAutoModeActiveRef.current || data.autoGameId !== currentAutoGameIdRef.current) {
                return;
            }

            const { status, currentBetAmount, remainingRounds, gameData } = data;

            if (currentBetAmount) {
                setBetAmount(currentBetAmount);
            }

            if (typeof remainingRounds === "number") {
                autoRoundsRef.current = remainingRounds;
                setAutoBetCount(remainingRounds);
            }

            if (gameData) {
                const {
                    rewardAmount,
                    rewardMultiplier,
                    gameResult: result,
                    cells,
                    flippedCells,
                } = gameData;
                const didWin = result === GAME_RESULT.CASHED_OUT;

                const betToDeduct = currentBetAmount || betAmount;
                setBalance((prev) => prev - betToDeduct);

                // Reveal full grid for this auto round
                const numCols = DIFFICULTY_COLUMNS[difficulty];
                setGrid((prevGrid) => {
                    const newGrid = [...prevGrid];

                    cells.forEach((cellValue, cellIndex) => {
                        const invertedRow = Math.floor(cellIndex / numCols);
                        const col = cellIndex % numCols;
                        const row = (MAX_ROWS - 1) - invertedRow;

                        const wasFlipped = flippedCells.includes(cellIndex);

                        if (newGrid[row] && newGrid[row][col]) {
                            newGrid[row][col] = {
                                ...newGrid[row][col],
                                revealed: true,
                                hasSkull: cellValue === 2,
                                selected: wasFlipped,
                            };
                        }
                    });

                    return newGrid;
                });

                setCurrentMultiplier(rewardMultiplier);
                setGamePhase(GamePhase.PLAYING);

                setTimeout(() => {
                    if (rewardAmount > 0) {
                        setBalance((prev) => prev + rewardAmount);
                    }

                    setGamePhase(GamePhase.RESULT);
                    playSound(didWin ? "win" : "lose");

                    if (didWin && isAutoBetting) {
                        setResultVisible(true);
                        setGameResult({ won: didWin, amount: rewardAmount, multiplier: rewardMultiplier, currency: gameData.currency });

                    }

                    if (didWin && isAutoBetting) {
                        setProfitA((prev) => prev + (rewardAmount - betToDeduct));
                    } else {
                        setLossA((prev) => prev + betToDeduct);
                    }

                    // Tell backend this auto round's animations are complete
                    if (socket && currentAutoGameIdRef.current) {

                        socket.emit(
                            SOCKET_EVENTS.DRAGON_TOWER_AUTO_GAME_ROUND_COMPLETE,
                            { autoGameId: currentAutoGameIdRef.current },
                            (response) => {
                                setResultVisible(false);
                                setGameResult(null);
                                if (!response?.status) {

                                    console.warn("autoGameRoundComplete failed", response);
                                }
                            }
                        );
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
                        toast.error(t("games.common.insufficientBalanceAuto"));
                    } else if (status === AUTO_GAME_STATUS.FINISHED) {
                        toast.success(t("games.common.autoBetCompleted"));
                    }
                }, 1500);
            }
        };

        socket.on(SOCKET_EVENTS.DRAGON_TOWER_AUTO_GAME_UPDATED, handleAutoGameUpdate);

        return () => {
            socket.off(SOCKET_EVENTS.DRAGON_TOWER_AUTO_GAME_UPDATED, handleAutoGameUpdate);
        };
    }, [socket, stopAutoBet, betAmount, isAutoBetting, playSound]);

    // Listen for game finished event (manual mode)
    useEffect(() => {
        if (!socket) return;

        const handleGameFinished = (data) => {
            console.log("Game finished:", data);
            if (data.gameId !== currentGameId) return;

            const { cells, flippedCells, rewardAmount, rewardMultiplier } = data;
            const numCols = DIFFICULTY_COLUMNS[difficulty];

            // Update grid to reveal ALL cells
            setGrid((prevGrid) => {
                const newGrid = [...prevGrid];

                // cells array: 1 = safe, 2 = skull
                // cellIndex starts from bottom-left (0) going right then up
                cells.forEach((cellValue, cellIndex) => {
                    // Convert cellIndex to grid position
                    const invertedRow = Math.floor(cellIndex / numCols);
                    const col = cellIndex % numCols;
                    // Convert back to grid row (top-to-bottom)
                    const row = (MAX_ROWS - 1) - invertedRow;

                    // Check if this cell was flipped by the player
                    const wasFlipped = flippedCells.includes(cellIndex);

                    if (newGrid[row] && newGrid[row][col]) {
                        newGrid[row][col] = {
                            ...newGrid[row][col],
                            revealed: true, // Reveal ALL cells when game ends
                            hasSkull: cellValue === 2,
                            selected: wasFlipped, // Mark only flipped cells as selected
                        };
                    }
                });

                return newGrid;
            });

            setCurrentMultiplier(rewardMultiplier);

            // Determine if player won or lost
            const didWin = rewardAmount > 0;

            setTimeout(() => {
                playSound(didWin ? "win" : "lose");
                if (didWin) {
                    setBalance((prev) => prev + rewardAmount);
                    setGamePhase(GamePhase.RESULT);
                    setGameResult({ won: true, amount: rewardAmount, multiplier: rewardMultiplier, currency: data.currency });
                    setResultVisible(true);

                } else {
                    setGamePhase(GamePhase.RESULT);
                    setGameResult({ won: false, amount: 0, multiplier: rewardMultiplier, currency: data.currency });

                }
            }, 500);
        };

        socket.on(SOCKET_EVENTS.DRAGON_TOWER_GAME_FINISHED, handleGameFinished);

        return () => {
            socket.off(SOCKET_EVENTS.DRAGON_TOWER_GAME_FINISHED, handleGameFinished);
        };
    }, [socket, currentGameId, difficulty, grid, playSound]);


    const resetGame = useCallback(() => {
        if (isAutoModeActiveRef.current) {
            return;
        }

        setGamePhase(GamePhase.BET);
        setGameResult(null);
        setResultVisible(false);
        setCurrentRow(MAX_ROWS - 1);
        setCurrentMultiplier(1);
        setCurrentGameId(null);
        initializeGrid();
        // Don't reset autoSelectedCells here so user preserves their path
    }, [initializeGrid]);

    // Update grid to show auto selections
    // useEffect(() => {
    //     if (activeTab === "auto" && !isAutoBetting) {
    //         // setGrid(prevGrid => {
    //         //     const newGrid = [...prevGrid];
    //         //     for (let row = 0; row < MAX_ROWS; row++) {
    //         //         for (let col = 0; col < newGrid[row].length; col++) {
    //         //             // Mark as selected if it's in autoSelectedCells
    //         //             const isSelected = autoSelectedCells[row] === col;
    //         //             if (newGrid[row][col].selected !== isSelected) {
    //         //                 newGrid[row][col] = {
    //         //                     ...newGrid[row][col],
    //         //                     selected: isSelected,
    //         //                     revealed: isSelected, // Show as revealed/selected
    //         //                     hasSkull: false // Reset skull state for path planning
    //         //                 };
    //         //             }
    //         //         }
    //         //     }
    //         //     return newGrid;
    //         // });
    //     }
    // }, [activeTab, autoSelectedCells, isAutoBetting]);

    useEffect(() => {
        // Reset game when switching between manual and auto modes
        const resetGameState = () => {
            setGamePhase(GamePhase.BET);
            setGameResult(null);
            setCurrentRow(MAX_ROWS - 1);
            setCurrentMultiplier(1);
            setCurrentGameId(null);
            initializeGrid();
        };

        if (activeTab === "manual") {
            // Switching to manual mode
            if (isAutoModeActiveRef.current) {
                stopAutoBet();
            }
            // Reset game state
            resetGameState();
            // Clear auto selections
            setAutoSelectedCells({});
            setAutoSelectionRow(MAX_ROWS - 1);
        } else if (activeTab === "auto") {
            // Switching to auto mode
            if (!isAutoBetting) {
                // Reset game state
                resetGameState();
                // Reset auto selection row
                setAutoSelectionRow(MAX_ROWS - 1);
            }
        }
    }, [activeTab, stopAutoBet, isAutoBetting, initializeGrid]);

    useEffect(() => {
        return () => {
            if (autoBetTimerRef.current) {
                clearTimeout(autoBetTimerRef.current);
            }
            if (isAutoModeActiveRef.current && socket && currentAutoGameIdRef.current) {
                socket.emit(SOCKET_EVENTS.DRAGON_TOWER_AUTO_GAME_STOPPED, {
                    autoGameId: currentAutoGameIdRef.current,
                });
            }
            isAutoModeActiveRef.current = false;
        };
    }, [socket]);

    const canCashout = currentRow < MAX_ROWS - 1 && gamePhase === GamePhase.PLAYING;

    return (
        <>
            <GameLayout
                betPanel={
                    <TowerBetPanel
                        activeTab={activeTab}
                        onTabChange={(tab) => {
                            setActiveTab(tab);
                            if (tab === "manual" && isAutoModeActiveRef.current) {
                                stopAutoBet();
                            }
                        }}
                        betAmount={betAmount}
                        onBetAmountChange={setBetAmount}
                        difficulty={difficulty}
                        onDifficultyChange={setDifficulty}
                        currentMultiplier={currentMultiplier}
                        onBet={
                            activeTab === "auto"
                                ? isAutoBetting
                                    ? stopAutoBet
                                    : startAutoBet
                                : gamePhase === GamePhase.RESULT
                                    ? resetGame
                                    : handleManualBet
                        }
                        onCashout={handleCashout}
                        canCashout={canCashout}
                        disabled={gamePhase === GamePhase.PLAYING && activeTab === "manual"}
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
                        gamePhase={gamePhase}
                    />
                }
                gameContent={
                    <>
                        <TowerGame
                            grid={grid}
                            currentRow={currentRow}
                            gamePhase={gamePhase}
                            onTileSelect={handleTileSelect}
                            currentMultiplier={currentMultiplier}
                            gameResult={gameResult}
                            difficulty={difficulty}
                            isAutoModeSelection={activeTab === "auto" && !isAutoBetting}
                            autoSelectionRow={autoSelectionRow}
                            autoSelectedCells={autoSelectedCells}
                        />
                        <GameResultModal
                            visible={resultVisible && gameResult?.won}
                            data={{
                                multiplier: gameResult?.multiplier || 0,
                                profit: gameResult?.amount || 0,
                                currency: gameResult?.currency,
                            }}
                        />
                    </>
                }
                fairnessContent={towerFairnessContent}
                gameType={GAME_TYPES.DRAGON_TOWER}
                pageClassName={`${styles.page} ${styles.layout}`}
                wrapperClassName="tower-game"
                betPanelClassName="tower-bet-box"
                gameAreaClassName="tower-gameplay"
            />
            <div className="max-w-[1200px] custom-container w-full relative -z-0">
                <GameStatsAccordion
                    gameName={TOWER_GAME_STATE_CONFIG.gameName}
                    gameSubtitle={TOWER_GAME_STATE_CONFIG.gameSubtitle}
                    maxWin={TOWER_GAME_STATE_CONFIG.maxWin}
                    maxWinUser={TOWER_GAME_STATE_CONFIG.maxWinUser}
                    gameIcon={TOWER_GAME_STATE_CONFIG.gameIcon}
                    data={TOWER_GAME_STATE_CONFIG.data}
                    description={TOWER_GAME_STATE_CONFIG.description}
                />
            </div>
        </>
    );
};

export default Tower;
