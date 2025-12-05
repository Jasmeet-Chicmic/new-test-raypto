import React, { useMemo, memo } from "react";
import PropTypes from "prop-types";
import classNames from "../../../../utils/classNames";
import styles from "./Tower.module.css";
import SkullImage from "./assets/skull.png";
import CheckmarkImage from "./assets/checkmark.png";

const MAX_ROWS = 9;

const DIFFICULTY_COLUMNS = {
    1: 4, // Easy
    2: 3, // Normal
    3: 2, // Hard
};

const DIFFICULTY_NAMES = {
    1: "easy",
    2: "normal",
    3: "hard",
};

// Calculate multiplier for each row based on difficulty
const calculateRowMultiplier = (row, difficulty) => {
    const rowsCompleted = MAX_ROWS - row - 1;
    const columns = DIFFICULTY_COLUMNS[difficulty];
    const winChance = (columns - 1) / columns;

    // Multiplier increases exponentially based on rows completed
    const baseMultiplier = 1 / winChance;
    return Math.pow(baseMultiplier, rowsCompleted + 1);
};

// Memoized Tile component to prevent unnecessary re-renders
const Tile = memo(({ row, col, cell, currentRow, gamePhase, isAutoModeSelection, autoSelectionRow, onTileSelect }) => {
    const isCurrentRow = row === currentRow;
    const isAutoEnabledRow = isAutoModeSelection && row === autoSelectionRow;
    const isClickable = (isCurrentRow && gamePhase === "playing" && !cell.revealed) || isAutoEnabledRow;
    // In auto mode, only disable rows that aren't the enabled row
    // In manual mode, disable rows below current or when not playing
    const isDisabled = isAutoModeSelection ? !isAutoEnabledRow : (row < currentRow || gamePhase !== "playing");

    const handleClick = () => {
        if (isClickable) {
            onTileSelect(row, col);
        }
    };

    return (
        <button
            onClick={handleClick}
            disabled={!isClickable}
            className={`${classNames(
                styles.tile,
                {
                    [styles.tileActive]: (isCurrentRow && gamePhase === "playing") || isAutoEnabledRow,
                    [styles.tileSafe]: (isAutoModeSelection && cell.selected) || (cell.revealed && !cell.hasSkull),
                    [styles.tileSkull]: cell.revealed && cell.hasSkull,
                    [styles.tileDisabled]: isDisabled,
                    [styles.tileClickable]: isClickable,
                }
            )} ${isClickable ? "current-row" : ""}`

            }
        >
            {cell.revealed && (
                <div className={styles.tileContent}>
                    {cell.hasSkull ? (
                        <img src={SkullImage} alt="Skull" className={styles.skullIcon} />
                    ) : (
                        <img src={CheckmarkImage} alt="Safe" className={styles.checkIcon} />
                    )}
                </div>
            )}
        </button>
    );
});

Tile.displayName = 'Tile';

Tile.propTypes = {
    row: PropTypes.number.isRequired,
    col: PropTypes.number.isRequired,
    cell: PropTypes.shape({
        selected: PropTypes.bool,
        hasSkull: PropTypes.bool,
        revealed: PropTypes.bool,
    }).isRequired,
    currentRow: PropTypes.number.isRequired,
    gamePhase: PropTypes.string.isRequired,
    isAutoModeSelection: PropTypes.bool.isRequired,
    autoSelectionRow: PropTypes.number,
    onTileSelect: PropTypes.func.isRequired,
};

const TowerGame = ({
    grid,
    currentRow,
    gamePhase,
    onTileSelect,
    currentMultiplier,
    gameResult,

    difficulty,
    isAutoModeSelection = false,
    autoSelectionRow = null,
}) => {
    const columns = DIFFICULTY_COLUMNS[difficulty];

    const MultiplierDisplay = ({ row }) => {
        const multiplier = calculateRowMultiplier(row, difficulty);
        const isCurrentRow = row === currentRow;
        const isPassed = row > currentRow;

        return (
            <div
                className={classNames(styles.multiplierRow, {
                    [styles.multiplierCurrent]: isCurrentRow && gamePhase === "playing",
                    [styles.multiplierPassed]: isPassed,
                })}
            >
                <span className={styles.multiplierLabel}>Row {MAX_ROWS - row}</span>
                <span className={styles.multiplierValue}>{multiplier.toFixed(2)}×</span>
            </div>
        );
    };

    return (
        <div className={styles.gameContainer}>
            <div className={styles.gameHeader}>
                <h2 className={styles.gameTitle}>Tower</h2>
                <div className={styles.currentMultiplier}>
                    <span className={styles.multiplierText}>Current Multiplier:</span>
                    <span className={styles.multiplierAmount}>{currentMultiplier.toFixed(2)}×</span>
                </div>
            </div>

            <div className={styles.gameBoard}>
                {/* <div className={styles.multiplierPanel}>
                    {Array.from({ length: MAX_ROWS }).map((_, index) => (
                        <MultiplierDisplay key={index} row={index} />
                    ))}
                </div> */}

                <div className={styles.gridContainer}>
                    <div className={styles.grid}>
                        {grid.map((row, rowIndex) => (
                            <div key={rowIndex} className={styles.row}>
                                {row.map((cell, colIndex) => (
                                    <Tile
                                        key={`${rowIndex}-${colIndex}`}
                                        row={rowIndex}
                                        col={colIndex}
                                        cell={cell}
                                        currentRow={currentRow}
                                        gamePhase={gamePhase}
                                        isAutoModeSelection={isAutoModeSelection}
                                        autoSelectionRow={autoSelectionRow}
                                        onTileSelect={onTileSelect}
                                    />
                                ))}
                            </div>
                        ))}
                    </div>

                    {/* {gameResult && (
                        <div className={styles.resultOverlay}>
                            <div className={styles.resultContent}>
                                <h3 className={gameResult.won ? styles.resultWin : styles.resultLoss}>
                                    {gameResult.won ? "You Won!" : "Game Over"}
                                </h3>
                                {gameResult.won && (
                                    <p className={styles.resultAmount}>
                                        +{gameResult.amount?.toFixed(2)} ({gameResult.multiplier?.toFixed(2)}×)
                                    </p>
                                )}
                            </div>
                        </div>
                    )} */}
                </div>
            </div>


        </div>
    );
};

TowerGame.propTypes = {
    grid: PropTypes.arrayOf(
        PropTypes.arrayOf(
            PropTypes.shape({
                selected: PropTypes.bool,
                hasSkull: PropTypes.bool,
                revealed: PropTypes.bool,
            })
        )
    ).isRequired,
    currentRow: PropTypes.number.isRequired,
    gamePhase: PropTypes.oneOf(["bet", "playing", "result"]).isRequired,
    onTileSelect: PropTypes.func.isRequired,
    currentMultiplier: PropTypes.number.isRequired,
    gameResult: PropTypes.shape({
        won: PropTypes.bool,
        amount: PropTypes.number,
        multiplier: PropTypes.number,
    }),
    difficulty: PropTypes.oneOf([1, 2, 3]).isRequired,
    isAutoModeSelection: PropTypes.bool,
    autoSelectionRow: PropTypes.number,
};

// Use default memo without custom comparison to allow proper re-renders
export default memo(TowerGame);
