import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styles from "./KenoGame.module.css";
import { PAYOUT_COLUMNS, PAYOUT_ROWS, PAYTABLE } from "./paytable";
import clickSound from "@/assets/sounds/keno/click.wav";
import dingSound from "@/assets/sounds/keno/ding.wav";
import bellSound from "@/assets/sounds/keno/bell.wav";
import GameHeaderBar from "../Mines/components/GameHeaderBar";
import KenoBetPanel from "./KenoBetPanel";
const ROWS = 8;
const COLS = 10;
const TOTAL_SPOTS = ROWS * COLS;
const MAX_SELECTIONS = 15;
const DRAW_COUNT = 20;
const VIEWBOX_WIDTH = 101;
const VIEWBOX_HEIGHT = 81;
const SPACING = 5;
const ROUNDING = 0.25;
const STROKE_WIDTH = 2.5 / ROWS;
const GRID_X = VIEWBOX_WIDTH / COLS;
const GRID_Y = VIEWBOX_HEIGHT / ROWS;

const createCells = () =>
  Array.from({ length: TOTAL_SPOTS }, (_, index) => {
    const value = index + 1;
    return {
      value,
      row: Math.floor(index / COLS),
      col: index % COLS,
    };
  });

const shuffleNumbers = () => {
  const numbers = Array.from({ length: TOTAL_SPOTS }, (_, index) => index + 1);
  for (let i = numbers.length - 1; i > 0; i -= 1) {
    const randIndex = Math.floor(Math.random() * (i + 1));
    [numbers[i], numbers[randIndex]] = [numbers[randIndex], numbers[i]];
  }
  return numbers;
};

const KenoGame = () => {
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

  const drawIntervalRef = useRef(null);
  const awardIntervalRef = useRef(null);
  const pickAudioRef = useRef(null);
  const matchAudioRef = useRef(null);
  const creditAudioRef = useRef(null);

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
    updateMessage("Selections cleared. Pick up to 15 numbers.");
  }, [clearDrawing, isDrawing, updateMessage]);

  const handleRandomPick = useCallback(() => {
    if (isDrawing) return;
    clearDrawing();
    const numToSelect = Math.floor(Math.random() * 6) + 5;
    const shuffled = shuffleNumbers();
    const randomPicks = shuffled.slice(0, numToSelect).sort((a, b) => a - b);
    setSelectedNumbers(randomPicks);
    updateMessage("Randomly selected numbers.");
  }, [clearDrawing, isDrawing, updateMessage]);

  const handleCellClick = useCallback(
    (value) => {
      if (isDrawing) return;

      setSelectedNumbers((prev) => {
        const alreadySelected = prev.includes(value);
        if (!alreadySelected && prev.length >= MAX_SELECTIONS) {
          updateMessage("Too many numbers selected. Select up to 15 numbers.");
          return prev;
        }
        const next = alreadySelected ? prev.filter((num) => num !== value) : [...prev, value];
        return next.sort((a, b) => a - b);
      });
    },
    [isDrawing, updateMessage]
  );

  const useCredit = useCallback(() => {
    setCredits((prev) => Math.max(prev - 1, 0));
  }, []);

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

      const payoutRow = PAYTABLE[selectedCount];
      const payout = payoutRow ? payoutRow[matchCount] : undefined;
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

  const finalizeRound = useCallback(
    (drawn) => {
      setIsDrawing(false);
      updateMessage("Game Over. Push Play to Draw Again.");
      const matchCount = selectedNumbers.filter((value) => drawn.includes(value)).length;
      awardCredit(selectedNumbers.length, matchCount);
    },
    [awardCredit, selectedNumbers, updateMessage]
  );

  const quickPlay = useCallback(() => {
    if (isDrawing) return;
    if (credits < 1) {
      updateMessage("Not enough credits. Restart game to play again.");
      return;
    }

    useCredit();
    clearDrawing();
    const shuffled = shuffleNumbers();
    const drawn = shuffled.slice(0, DRAW_COUNT);
    setDrawnNumbers(drawn);
    finalizeRound(drawn);
  }, [clearDrawing, credits, finalizeRound, isDrawing, updateMessage, useCredit]);

  const slowPlay = useCallback(() => {
    if (isDrawing) return;
    if (credits < 1) {
      updateMessage("Not enough credits. Restart game to play again.");
      return;
    }

    useCredit();
    clearDrawing();
    setIsDrawing(true);
    updateMessage("Drawing Numbers...");

    const shuffled = shuffleNumbers();
    const picks = [];
    let counter = 0;

    drawIntervalRef.current = setInterval(() => {
      const value = shuffled[counter];
      picks.push(value);
      setDrawnNumbers((prev) => [...prev, value]);

      if (selectedNumbers.includes(value)) {
        playSound(matchAudioRef);
      } else {
        playSound(pickAudioRef);
      }

      counter += 1;
      if (counter >= DRAW_COUNT) {
        clearInterval(drawIntervalRef.current);
        drawIntervalRef.current = null;
        finalizeRound(picks);
      }
    }, 750);
  }, [
    clearDrawing,
    credits,
    finalizeRound,
    isDrawing,
    playSound,
    selectedNumbers,
    updateMessage,
    useCredit,
  ]);

  const handlePayoutsToggle = useCallback(() => {
    setShowPayouts((prev) => !prev);
  }, []);

  useEffect(() => {
    return () => {
      if (drawIntervalRef.current) {
        clearInterval(drawIntervalRef.current);
      }
      if (awardIntervalRef.current) {
        clearInterval(awardIntervalRef.current);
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
      <h1 className={styles.title}>Keno Payouts</h1>
      <div className={styles.tableWrapper}>
        <table className={styles.payoutTable}>
          <thead>
            <tr>
              <th colSpan={2 + PAYOUT_COLUMNS.length}># Spots Hit</th>
            </tr>
            <tr>
              <th />
              <th />
              {PAYOUT_COLUMNS.map((column) => (
                <th key={`column-${column}`}>{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PAYOUT_ROWS.map((row, index) => (
              <tr key={`row-${row}`}>
                {index === 0 && (
                  <td rowSpan={PAYOUT_ROWS.length} className={styles.yAxisTitle}>
                    # Spots Selected
                  </td>
                )}
                <td className={styles.stickyColumn}>{row}</td>
                {PAYOUT_COLUMNS.map((column) => (
                  <td key={`row-${row}-column-${column}`}>
                    {PAYTABLE[row]?.hasOwnProperty(column) ? PAYTABLE[row][column] : ""}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className={styles.overlayButton} type="button" onClick={handlePayoutsToggle}>
        Close
      </button>
    </div>
  );

  return (
    <>
      <div className="kemo-game mines-wrapper rounded-[6px] my-8 w-full">
        <section className="max-w-[400px] mx-auto md:max-w-none w-full justify-center game-area mb-8 md:mb-0 md:p-8">
          {renderPayoutTable()}
          <div className="flex gap-6 w-full flex-col-reverse lg:flex-row max-w-[400px] mx-auto md:max-w-none justify-center game-area mb-8 md:mb-0">
            <div className="w-full">
              <div className={styles.gameLayout}>
                <div className="dice-bet-box lg:max-w-[363px] w-full p-6 flex-shrink-0 game-settings">
                  <KenoBetPanel
                    activeTab={activeTab}
                    onTabChange={setActiveTab}
                    betAmount={betAmount}
                    onBetAmountChange={setBetAmount}
                    difficulty={difficulty}
                    onDifficultyChange={setDifficulty}
                    onRandomPick={handleRandomPick}
                    onClearTable={clearSelection}
                    onBet={slowPlay}
                    disabled={isDrawing}
                    maxWin={1000000}
                  />
                </div>

                <div className="dice-gameplay flex flex-col items-start w-full playgame-container relative overflow-hidden gap-8 p-8">
                  <div className="flex flex-row w-full gap-8">
                    <div className="kero-game w-full">
                      <svg
                      className={styles.svgGrid}
                      viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {cells.map((cell) => {
                        const x = cell.col * GRID_X + SPACING * STROKE_WIDTH;
                        const y = cell.row * GRID_Y + SPACING * STROKE_WIDTH;
                        const width = GRID_X - SPACING * STROKE_WIDTH;
                        const height = GRID_Y - SPACING * STROKE_WIDTH;
                        const isSelected = selectedNumbers.includes(cell.value);
                        const isDrawn = drawnNumbers.includes(cell.value);

                        return (
                          <g
                            key={cell.value}
                            className={styles.rectGroup}
                            fontSize={4}
                            onClick={() => handleCellClick(cell.value)}
                          >
                            <rect
                              x={x}
                              y={y}
                              width={width}
                              height={height}
                              rx={ROUNDING}
                              className={`${styles.rect} ${isSelected ? styles.selected : ""} ${isDrawn ? styles.drawn : ""
                                }`}
                            />
                            <text
                              x={x + width / 2}
                              y={y + height / 1.5}
                              textAnchor="middle"
                              className={styles.text}
                            >
                              {cell.value}
                            </text>
                          </g>
                        );
                      })}
                      </svg>
                    </div>
                    <div className="kero-sidebox">
                      {/* Drawn Numbers Display */}
                        <div className={styles.drawnNumbersPanel}>
                          <div className={styles.drawnNumbersTrack}>
                            {drawnNumbers.map((num, index) => {
                              const isLatest = index === drawnNumbers.length - 1;
                              const isSelected = selectedNumbers.includes(num);
                              return (
                                <div
                                  key={`${num}-${index}`}
                                  className={`${styles.drawnNumber} ${isLatest ? styles.latestNumber : ""} ${isSelected ? styles.matchedNumber : ""}`}
                                >
                                  {num}
                                </div>
                              );
                            })}
                          </div>
                        </div> 
                    </div>
                  </div>

                  <div className="kero-cashout w-full p-8">
                      <div className={styles.payoutDisplay}>
                        <div className={styles.payoutRow}>
                          {[0, 1, 2, 3, 4].map((hits) => {
                            const payout = PAYTABLE[selectedNumbers.length]?.[hits] || 0;
                            const multiplier = betAmount > 0 ? (payout / betAmount).toFixed(2) : "0.00";
                            return (
                              <div key={hits} className={styles.payoutCard}>
                                <div className={styles.payoutValue}>{multiplier}x</div>
                              </div>
                            );
                          })}
                        </div>
                        <div className="px-4 py-2 hitbg">
                            {[0, 1, 2, 3, 4].map((hits) => (
                              <div key={hits} className={styles.hitCard}>
                                <span>{hits}x</span>
                              </div>
                            ))}
                        </div>
                      </div>
                  </div>
                  
                </div>
              </div>
            </div>
          </div>
        </section >
        <GameHeaderBar />
      </div>
    </>
  );
};

export default KenoGame;
