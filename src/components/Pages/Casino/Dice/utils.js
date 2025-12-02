export const GamePhase = {
  BET: "bet",
  RUNNING: "running",
  RESULT: "result",
};

export const DICE_LIMITS = {
  MIN_THRESHOLD: 2,
  MAX_THRESHOLD: 98,
};

export const DICE = {
  MIN_NUMBER: 2,
  MAX_NUMBER: 98,
  START: 1,
  LIMIT: 100,
  BASE_MULTIPLIER: 0.05
};

export const clamp = (value, min, max) => {
  if (Number.isNaN(value)) return min;
  return Math.min(Math.max(value, min), max);
};

const MAX_MULTIPLIER = {
  greater: 49,
  less: 960,
};

export const calculateMultiplier = (value, predictedRange) => {
  const maxValue = DICE_LIMITS.MAX_THRESHOLD;
  const minValue = DICE_LIMITS.MIN_THRESHOLD;
  const totalPossibleOutcomes = maxValue - minValue + 1;
  const clampedValue = clamp(value, DICE_LIMITS.MIN_THRESHOLD, DICE_LIMITS.MAX_THRESHOLD);

  const probability =
    predictedRange === "greater"
      ? (maxValue - clampedValue) / totalPossibleOutcomes
      : (clampedValue - minValue) / totalPossibleOutcomes;

  const baseMultiplier = 1.01;
  let multiplier = baseMultiplier / Math.max(probability, 0.0001);
  const maxMultiplier = MAX_MULTIPLIER[predictedRange] ?? MAX_MULTIPLIER.less;
  multiplier = clamp(multiplier, 1.01, maxMultiplier);

  return multiplier;
};

export const rollDiceValue = () => {
  const range = DICE_LIMITS.MAX_THRESHOLD - DICE_LIMITS.MIN_THRESHOLD;
  const value = Math.random() * range + DICE_LIMITS.MIN_THRESHOLD;
  return Math.round(value); // Return whole numbers between 2-98
};

/**
 * Calculate win chance percentage based on roll value and direction
 * @param {number} value - The threshold value (2 - 98)
 * @param {string} direction - "over" or "under"
 * @returns {number} Win chance as a percentage
 */
export const calculateWinChance = (value, direction) => {
  const maxValue = DICE_LIMITS.MAX_THRESHOLD;
  const minValue = DICE_LIMITS.MIN_THRESHOLD;
  const clampedValue = clamp(value, minValue, maxValue);
  const totalRange = maxValue - minValue + 1; // Total possible outcomes (97)
  
  // Calculate win chance as percentage
  if (direction === "over") {
    // For "over", win if result > value
    // Range is from (value + 1) to maxValue
    const winningOutcomes = maxValue - clampedValue;
    return (winningOutcomes / totalRange) * 100;
  } else {
    // For "under", win if result < value
    // Range is from minValue to (value - 1)
    const winningOutcomes = clampedValue - minValue;
    return (winningOutcomes / totalRange) * 100;
  }
};

/**
 * Calculates the reward multiplier for the dice game.
 * @param {number} higherThan - The higher than number (2-98).
 * @returns {number} The reward multiplier.
 * 
 * Example usage:
 * - If higherThan = 50, multiplier = (100 - 50 + 1) * 0.05 = 2.55
 * - If betAmount = 10 and higherThan = 50, profit = 10 * 2.55 = 25.5
 */
export const calculateDiceRewardMultiplier = (higherThan) => {
  return (DICE.LIMIT - higherThan + 1) * DICE.BASE_MULTIPLIER;
};

/**
 * Calculates the profit on win based on bet amount and reward multiplier
 * @param {number} betAmount - The bet amount
 * @param {number} higherThan - The higher than number for multiplier calculation
 * @returns {number} The profit amount on win
 */
export const calculateProfitOnWin = (betAmount, higherThan) => {
  const multiplier = calculateDiceRewardMultiplier(higherThan);
  return betAmount * multiplier;
};

/**
 * Calculates the total reward amount (bet + profit) when player wins
 * @param {number} betAmount - The bet amount
 * @param {number} higherThan - The higher than number for multiplier calculation
 * @returns {number} The total reward amount (original bet + profit)
 */
export const calculateTotalReward = (betAmount, higherThan) => {
  const profit = calculateProfitOnWin(betAmount, higherThan);
  return betAmount + profit; // Return original bet + profit
};

